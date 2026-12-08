// 聖經人物卡 · 啟示錄 (Revelation) — book info + cards.
// Verse text comes from data/revelation.text.js (和合本 + World English Bible, both public domain) and the 當代譯本 layer in
// data/revelation.ccb.js; `quote.zh` / `quote.en` are excerpts that scripts/validate.js checks against the first two.
// External references (Dan 7, 9; Ezek 1–3, 37–48; Isa 6, 25, 65; Zech 3–4; Joel 2; Gen 3; Exod 7–12; Matt 24; John 1; 1 Cor 15;
// 1 Pet 5:13) appear in prose only.
// Flagged rather than decided: the author (the apostle John or another John) and date (Domitian c. 95 or Nero c. 68), the four main
// ways of reading the book (past-focused, historical sweep, future-focused, symbolic-idealist), who the "angels" of the seven churches
// are, the "synagogue of Satan" (which must never be read as a statement about Jews as a people), "keep from the hour of testing"
// (3:10), the 24 elders, the first horseman, the 144,000, the two witnesses, the woman of ch. 12, 666 (or 616), the beast's mark,
// Babylon, the seven hills and kings, Armageddon, the thousand years and "first resurrection," the fate of the lost, and the
// textual variants at 5:9, 11:17, 22:14.

window.BOOKS.push({
  id: "revelation",
  zh: "啟示錄", en: "Revelation", abbr: { zh: "啟", en: "Rev" },
  order: 66, section: { zh: "啟示", en: "Apocalypse" },
  chapters: 22,
  fan: ["the_lamb_who_was_slain", "the_one_like_a_son_of_man", "new_heaven_and_new_earth"],
  summary: {
    zh: "啟示錄是新約的最後一卷，也是唯一一卷完全屬於「啟示文學」的書。開頭就說明它是「耶穌基督的啟示」（1:1），由約翰在拔摩島上寫給亞細亞的七個教會（1:4、9-11）。全書大致可分為幾部分：人子在燈臺中間，與給七個教會的信（1–3 章）；天上的寶座與被殺的羔羊（4–5 章）；七印、七號、兩個見證人（6–11 章）；婦人、龍與兩個獸（12–14 章）；七碗與巴比倫的傾倒（15–18 章）；羔羊的婚筵、白馬騎士、白色大寶座（19–20 章）；新天新地、新耶路撒冷，與「主耶穌啊，我願你來」（21–22 章）。書中的數字與圖像大多是象徵：七、十二、四十二個月、一千二百六十天、一千年。它的核心訊息是：被殺的羔羊是真正的得勝者；神在歷史中掌權；受苦的信徒要「至死忠心」；而最後，神要與人同住，擦去一切的眼淚。",
    en: "Revelation is the last book of the New Testament and the only one wholly of the “apocalyptic” genre. It opens by calling itself “the Revelation of Jesus Christ” (1:1), written by John on Patmos to the seven churches of Asia (1:4, 9–11). It falls roughly into parts: the Son of Man among the lampstands and the letters to the seven churches (chs. 1–3); the throne in heaven and the slain Lamb (chs. 4–5); the seals, trumpets and two witnesses (chs. 6–11); the woman, the dragon and the two beasts (chs. 12–14); the bowls and the fall of Babylon (chs. 15–18); the marriage supper of the Lamb, the rider on the white horse and the great white throne (chs. 19–20); the new heaven and new earth, the new Jerusalem and “Come, Lord Jesus” (chs. 21–22). Its numbers and images are largely symbolic: seven, twelve, forty-two months, 1,260 days, a thousand years. Its central message: the slain Lamb is the true conqueror; God reigns in history; suffering believers are to be “faithful to death”; and at the end God dwells with people and wipes away every tear."
  },
  outline: [
    { zh: "耶穌基督的啟示；人子在七個燈臺中間", en: "The Revelation of Jesus Christ; the Son of Man among the seven lampstands" },
    { zh: "給以弗所、士每拿、別迦摩、推雅推喇的信", en: "Letters to Ephesus, Smyrna, Pergamum and Thyatira" },
    { zh: "給撒狄、非拉鐵非、老底嘉的信", en: "Letters to Sardis, Philadelphia and Laodicea" },
    { zh: "天上的寶座與敬拜", en: "The throne in heaven and its worship" },
    { zh: "書卷與被殺的羔羊", en: "The scroll and the slain Lamb" },
    { zh: "羔羊揭開前六印", en: "The Lamb opens the first six seals" },
    { zh: "十四萬四千人受印；穿白衣的大羣眾", en: "The 144,000 sealed; the great multitude in white" },
    { zh: "第七印；前四號", en: "The seventh seal; the first four trumpets" },
    { zh: "第五號與第六號", en: "The fifth and sixth trumpets" },
    { zh: "大力的天使與小書卷", en: "The mighty angel and the little scroll" },
    { zh: "兩個見證人；第七號", en: "The two witnesses; the seventh trumpet" },
    { zh: "婦人、龍與天上的爭戰", en: "The woman, the dragon and war in heaven" },
    { zh: "從海中與從地中上來的獸", en: "The beasts from the sea and from the earth" },
    { zh: "羔羊與十四萬四千人；三位天使；地上的收割", en: "The Lamb and the 144,000; three angels; the harvest of the earth" },
    { zh: "摩西的歌與羔羊的歌；七位天使", en: "The song of Moses and of the Lamb; the seven angels" },
    { zh: "七碗之災；哈米吉多頓", en: "The seven bowls; Armageddon" },
    { zh: "大淫婦與獸", en: "The great prostitute and the beast" },
    { zh: "巴比倫的傾倒", en: "The fall of Babylon" },
    { zh: "羔羊的婚筵；騎白馬的", en: "The marriage supper of the Lamb; the rider on the white horse" },
    { zh: "一千年；白色大寶座的審判", en: "The thousand years; the great white throne" },
    { zh: "新天新地；新耶路撒冷", en: "The new heaven and new earth; the new Jerusalem" },
    { zh: "生命水的河；「主耶穌啊，我願你來」", en: "The river of life; “Come, Lord Jesus”" }
  ],
  notes: {
    zh: "小提示：啟示錄的作者自稱「約翰」（1:1、4、9；22:8），傳統認為是使徒約翰，也有人認為是另一位約翰；寫作時間多數認為在圖密善時期（約主後 95 年），也有人主張在尼祿時期（約主後 68 年）之前後。基督徒讀這本書大致有四種方式：過去式（多指向第一世紀的羅馬）、歷史式（貫穿教會歷史）、未來式（多指向末世）、象徵式（描述善惡爭戰的永恆原則）；許多讀者混合使用。書中的圖像和數字，多數取自舊約（以西結書、但以理書、撒迦利亞書、出埃及記）。「七」在書中不斷出現，通常表示完全。22:18-19 的警告是對這一卷書所說的。",
    en: "Good to know: the author calls himself “John” (1:1, 4, 9; 22:8); tradition holds he is the apostle John, though some think another John. Most place the writing under Domitian (c. AD 95), while some argue for around Nero’s time (c. AD 68). Christians read the book in roughly four ways: preterist (mainly about the first-century Roman world), historicist (a sweep through church history), futurist (mainly about the end), and idealist (symbolic of the timeless struggle of good and evil); many readers mix them. Its images and numbers draw largely on the Old Testament (Ezekiel, Daniel, Zechariah, Exodus). “Seven” recurs and usually means completeness. The warning at 22:18–19 is about this book."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "john_on_patmos", book: "revelation", no: 1, kind: "person", type: "vision", rarity: 4,
    zh: "拔摩島上的約翰", en: "John on Patmos",
    tag: { zh: "你所看見的當寫在書上", en: "What You See, Write in a Book" },
    role: { zh: "受啟示、寫下異象的人（1:1-3、9-11；22:8-9）", en: "The one who received and wrote the visions (1:1–3, 9–11; 22:8–9)" },
    ch: [1, 22],
    passages: ["1:1-3", "1:9-11", "22:8-9"],
    moves: [
      { zh: "念的、聽的、遵守的都有福", en: "Blessed Are the Reader, the Hearers, the Keepers", ref: "1:3",
        dzh: "念這書上預言的和那些聽見又遵守其中所記載的，都是有福的，因為日期近了。",
        den: "Blessed is he who reads and those who hear the words of the prophecy, and keep the things that are written in it, for the time is at hand." },
      { zh: "寫給七個教會", en: "Write It to the Seven Assemblies", ref: "1:11",
        dzh: "你所看見的當寫在書上，達與以弗所、士每拿、別迦摩、推雅推喇、撒狄、非拉鐵非、老底嘉那七個教會。",
        den: "What you see, write in a book and send to the seven assemblies: to Ephesus, Smyrna, Pergamum, Thyatira, Sardis, Philadelphia, and to Laodicea." }
    ],
    traits: [
      { k: "strength", zh: "與讀者「在患難、國度、忍耐裡一同有分」（1:9）", en: "A partner with his readers “in the oppression, Kingdom, and perseverance” (1:9)" },
      { k: "weakness", zh: "被放逐在島上；他是哪一位約翰，有不同看法", en: "Exiled on an island; which John he is, is read differently" }
    ],
    lesson: {
      zh: "約翰沒有把自己放在讀者之上：他說自己是「你們的弟兄」，與讀者一同在「耶穌的患難、國度、忍耐」裡有分（1:9）。他是在被放逐的拔摩島上，「當主日，被聖靈感動」，看見異象。這卷書的第一個祝福給的不是解開所有謎題的人，而是「念的、聽的、遵守的」（1:3）。22:8-9 裡，約翰俯伏要拜天使，被攔阻：「你要敬拜神」，這是全書一個重要的提醒。",
      en: "John does not set himself above his readers: he calls himself “your brother,” sharing with them “the oppression, Kingdom, and perseverance in Christ Jesus” (1:9). On exiled Patmos “on the Lord’s day,” he was “in the Spirit” and saw visions. The book’s first blessing goes not to those who solve every riddle but to those who “read,” “hear” and “keep” (1:3). In 22:8–9 John falls to worship the angel and is stopped: “worship God,” an important reminder in the book."
    },
    quote: { ref: "1:9",
      zh: "我─約翰就是你們的弟兄，和你們在耶穌的患難、國度、忍耐裡一同有分",
      en: "I John, your brother and partner with you in the oppression, Kingdom, and perseverance in Christ Jesus" },
    keyVerses: ["1:1", "1:2", "1:3", "1:4", "1:9", "1:10", "1:11", "22:8", "22:9"],
    intro: {
      zh: "「我─約翰就是你們的弟兄，和你們在耶穌的患難、國度、忍耐裡一同有分，為神的道，並為給耶穌作的見證，曾在那名叫拔摩的海島上。」（1:9）傳統認為作者是使徒約翰，也有學者認為是另一位約翰（如「長老約翰」）。寫作時間多數認為在圖密善時期（約主後 95 年）。「主日」多被讀為週日，也有人讀為「主的日子」（末日），各有主張。",
      en: "“I John, your brother and partner with you in the oppression, Kingdom, and perseverance in Christ Jesus, was on the isle that is called Patmos because of God’s Word and the testimony of Jesus Christ” (1:9). Tradition holds the apostle John wrote it; some scholars think another John (such as “John the Elder”). Most date it under Domitian (c. AD 95). “The Lord’s day” is mostly read as Sunday, though some read it as “the day of the Lord”."
    },
    tip: {
      zh: "作者傳統認為是使徒約翰，也有學者認為是另一位約翰；寫作時間多數認為在約主後 95 年，也有人認為在約主後 68 年前後；「主日」多被讀為週日。",
      en: "Tradition holds the apostle John wrote it, though some scholars think another John; most date it c. AD 95, some c. AD 68; “the Lord’s day” is mostly read as Sunday."
    },
    related: ["the_one_like_a_son_of_man", "come_lord_jesus", "the_lamb_who_was_slain", "new_heaven_and_new_earth"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "the_one_like_a_son_of_man", book: "revelation", no: 2, kind: "heavenly", type: "vision", rarity: 5,
    zh: "好像人子的那一位", en: "One Like a Son of Man",
    tag: { zh: "我是首先的，我是末後的，又是那存活的", en: "I Am the First and the Last, and the Living One" },
    role: { zh: "在七個燈臺中間行走的（1:4-8、12-20）", en: "He who walks among the seven lampstands (1:4–8, 12–20)" },
    ch: [1],
    passages: ["1:4-8", "1:12-20"],
    moves: [
      { zh: "我是阿拉法，我是俄梅戛", en: "I Am the Alpha and the Omega", ref: "1:8",
        dzh: "我是阿拉法，我是俄梅戛，是昔在、今在、以後永在的全能者。",
        den: "“I am the Alpha and the Omega,” says the Lord God, “who is and who was and who is to come, the Almighty.”" },
      { zh: "不要懼怕", en: "Don’t Be Afraid", ref: "1:17",
        dzh: "不要懼怕！我是首先的，我是末後的，又是那存活的；",
        den: "Don’t be afraid. I am the first and the last, and the Living one." }
    ],
    traits: [
      { k: "strength", zh: "「拿著死亡和陰間的鑰匙」（1:18）", en: "“I have the keys of Death and of Hades” (1:18)" },
      { k: "identity", zh: "「曾死過，現在又活了」的那一位（1:18）", en: "The one who “was dead” and “is alive forever” (1:18)" }
    ],
    lesson: {
      zh: "約翰第一眼看見的，不是怪獸，而是一位在燈臺中間行走的「人子」：白髮如雪、眼如火焰、聲如眾水、口出利劍、面如烈日（1:13-16）。他倒在他腳前像死了一樣；那位用右手按著他說：「不要懼怕！我是首先的，我是末後的，又是那存活的；我曾死過，現在又活了」（1:17-18）。這是全書的鑰匙：恐怖的異象之前，先是這位曾死、又活的耶穌，「拿著死亡和陰間的鑰匙」。七個燈臺就是七個教會（1:20），他在她們中間行走，不是遠在天邊。",
      en: "John’s first sight is not a monster but a “son of man” walking among the lampstands: hair white as snow, eyes like fire, voice like many waters, a sword from his mouth, face like the sun (1:13–16). John falls at his feet like a dead man; the figure lays his right hand on him: “Don’t be afraid. I am the first and the last, and the Living one. I was dead, and behold, I am alive forever and ever” (1:17–18). This is the book’s key: before the terrifying visions, it is this Jesus who died and lives, “with the keys of Death and of Hades.” The seven lampstands are the seven churches (1:20), and he walks among them, not far away."
    },
    quote: { ref: "1:18",
      zh: "我曾死過，現在又活了，直活到永永遠遠；並且拿著死亡和陰間的鑰匙",
      en: "I was dead, and behold, I am alive forever and ever" },
    keyVerses: ["1:5", "1:7", "1:8", "1:13", "1:14", "1:16", "1:17", "1:18", "1:19", "1:20"],
    intro: {
      zh: "「燈臺中間有一位好像人子，身穿長衣，直垂到腳，胸間束著金帶。」（1:13）「人子」的形象來自但以理書 7:13；眼如火、腳如銅、聲如眾水，也見於以西結書與但以理書 10 章。1:20 的「七星是七個教會的使者」，「使者」（angelos）是指天使、教會的牧者，還是教會的屬靈代表，各傳統有不同讀法。1:19 常被用來分段（「所看見的，現在的，將來的」），各派解法不同。",
      en: "“And among the lampstands was one like a son of man, clothed with a robe reaching down to his feet, and with a golden sash around his chest” (1:13). The “son of man” image comes from Daniel 7:13; eyes like fire, feet like bronze and voice like many waters appear in Ezekiel and Daniel 10. “The seven stars are the angels of the seven assemblies” (1:20), where “angel” (angelos) could mean heavenly beings, the churches’ pastors, or their spiritual representatives, read differently. 1:19 (“things seen, things that are, things to come”) is often used to outline the book, applied in different ways."
    },
    tip: {
      zh: "「人子」的形象來自但以理書 7:13；1:20 的「使者」是指天使、教會的牧者，還是教會的屬靈代表，各傳統有不同讀法；1:19 常被用來為全書分段，各派解法不同。",
      en: "The “son of man” image comes from Daniel 7:13; the “angels” of 1:20 as heavenly beings, pastors or spiritual representatives traditions read differently; 1:19 is often used to outline the book, applied differently by each school."
    },
    related: ["the_lamb_who_was_slain", "john_on_patmos", "rider_on_the_white_horse", "come_lord_jesus"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "ephesus_left_first_love", book: "revelation", no: 3, kind: "other", type: "love", rarity: 3,
    zh: "以弗所：離棄了起初的愛心", en: "Ephesus: You Left Your First Love",
    tag: { zh: "得勝的，我必將生命樹的果子賜給他吃", en: "To Him Who Overcomes I Will Give the Tree of Life" },
    role: { zh: "給以弗所教會的信（2:1-7）", en: "The letter to Ephesus (2:1–7)" },
    ch: [2],
    passages: ["2:1-7"],
    moves: [
      { zh: "離棄了起初的愛心", en: "You Left Your First Love", ref: "2:4",
        dzh: "然而有一件事我要責備你，就是你把起初的愛心離棄了。",
        den: "But I have this against you, that you left your first love." },
      { zh: "生命樹的果子", en: "The Tree of Life", ref: "2:7",
        dzh: "得勝的，我必將神樂園中生命樹的果子賜給他吃。",
        den: "To him who overcomes I will give to eat from the tree of life, which is in the Paradise of my God." }
    ],
    traits: [
      { k: "strength", zh: "勞碌、忍耐，並試驗那些自稱為使徒的人（2:2）", en: "Toil and perseverance, and testing those who call themselves apostles (2:2)" },
      { k: "weakness", zh: "「把起初的愛心離棄了」（2:4）", en: "“You left your first love” (2:4)" }
    ],
    lesson: {
      zh: "以弗所有很多值得讚美的地方：勞碌、忍耐、不容忍惡人、試驗假使徒（2:2-3）。但主說：「有一件事我要責備你，就是你把起初的愛心離棄了」（2:4）。對真理的認真，若失去了愛，仍然是失落。主的處方有三個動作：回想、悔改、行起初所行的事（2:5）。這封信也說明，教會是否是「燈臺」，不是看她的行為如何，而是看她與主的關係。",
      en: "Ephesus had much to praise: toil, perseverance, not tolerating evil, testing false apostles (2:2–3). But the Lord says, “I have this against you, that you left your first love” (2:4). Seriousness about truth, if it loses love, is still a loss. The Lord’s prescription has three moves: remember, repent, do the first works (2:5). The letter also shows a church is a “lampstand” not by how much she does but by her relationship with him."
    },
    quote: { ref: "2:4",
      zh: "你把起初的愛心離棄了",
      en: "I have this against you, that you left your first love" },
    keyVerses: ["2:1", "2:2", "2:3", "2:4", "2:5", "2:6", "2:7"],
    intro: {
      zh: "「然而有一件事我要責備你，就是你把起初的愛心離棄了。」（2:4）「起初的愛心」是對神的愛、對彼此的愛，或兩者，各讀法不同。「尼哥拉一黨人」（2:6、15）是誰，無法確定；有人認為是主張可以參與偶像崇拜的人。「把燈臺挪去」（2:5）是失去教會的身份或見證。",
      en: "“But I have this against you, that you left your first love” (2:4). “First love” as love for God, love for one another, or both is read differently. Who the “Nicolaitans” (2:6, 15) were cannot be determined; some think they permitted taking part in idol worship. “Move your lampstand” (2:5) means losing the church’s standing or witness."
    },
    tip: {
      zh: "「起初的愛心」是對神、對彼此，或兩者，各讀法不同；「尼哥拉一黨人」是誰無法確定，有人認為是主張可以參與偶像崇拜的人。",
      en: "“First love” as love for God, for one another or both is read differently; who the Nicolaitans were cannot be determined, though some think they permitted taking part in idol worship."
    },
    related: ["smyrna_faithful_unto_death", "laodicea_lukewarm", "sardis_wake_up", "the_one_like_a_son_of_man"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "smyrna_faithful_unto_death", book: "revelation", no: 4, kind: "other", type: "faith", rarity: 4,
    zh: "士每拿：務要至死忠心", en: "Smyrna: Be Faithful to Death",
    tag: { zh: "我就賜給你那生命的冠冕", en: "I Will Give You the Crown of Life" },
    role: { zh: "給士每拿教會的信（2:8-11）", en: "The letter to Smyrna (2:8–11)" },
    ch: [2],
    passages: ["2:8-11"],
    moves: [
      { zh: "不用怕", en: "Don’t Be Afraid", ref: "2:10",
        dzh: "你將要受的苦你不用怕。魔鬼要把你們中間幾個人下在監裡，叫你們被試煉。",
        den: "Don’t be afraid of the things which you are about to suffer. Behold, the devil is about to throw some of you into prison, that you may be tested;" },
      { zh: "不受第二次死的害", en: "Not Harmed by the Second Death", ref: "2:11",
        dzh: "得勝的，必不受第二次死的害。",
        den: "He who overcomes won’t be harmed by the second death." }
    ],
    traits: [
      { k: "strength", zh: "「你卻是富足的」（2:9）", en: "“But you are rich” (2:9)" },
      { k: "weakness", zh: "患難、貧窮、將要入監（2:9-10）", en: "Oppression, poverty, coming imprisonment (2:9–10)" }
    ],
    lesson: {
      zh: "這是七封信裡主沒有責備的兩封之一（另一封是非拉鐵非）。士每拿有的是患難與貧窮，但主說：「你卻是富足的」（2:9）。他沒有應許她免去苦，只說：「你將要受的苦你不用怕」，並且要「至死忠心」，主就賜給她「生命的冠冕」（2:10）。主自稱「死過又活的」（2:8），他知道死亡是甚麼；所以那得勝的，「必不受第二次死的害」（2:11）。",
      en: "This is one of two letters in which the Lord offers no rebuke (the other is Philadelphia). Smyrna has oppression and poverty, but the Lord says, “but you are rich” (2:9). He does not promise to spare her suffering; he says, “Don’t be afraid of the things which you are about to suffer,” and “be faithful to death, and I will give you the crown of life” (2:10). The Lord calls himself the one “who was dead, and has come to life” (2:8), so he knows what death is; and the overcomer “won’t be harmed by the second death” (2:11)."
    },
    quote: { ref: "2:10",
      zh: "你務要至死忠心，我就賜給你那生命的冠冕",
      en: "Be faithful to death, and I will give you the crown of life" },
    keyVerses: ["2:8", "2:9", "2:10", "2:11"],
    intro: {
      zh: "「你務要至死忠心，我就賜給你那生命的冠冕。」（2:10）2:9 的「撒但一會的」是指與士每拿的信徒有衝突的某些人；這是第一世紀特定處境中的衝突，不能被讀為對猶太人整體的論斷，這樣的讀法在歷史上曾造成嚴重的傷害。「患難十日」是字面的十天，或象徵一段有限的短期，有不同看法。",
      en: "“Be faithful to death, and I will give you the crown of life” (2:10). The “synagogue of Satan” (2:9) refers to certain people in conflict with the believers of Smyrna; it is a conflict in a specific first-century setting and cannot be read as a judgment on Jews as a people, a reading that has caused grave harm in history. “Oppression for ten days” as literal ten days or a limited short period is read differently."
    },
    tip: {
      zh: "2:9 的「撒但一會的」指第一世紀特定處境中的衝突，不能被讀為對猶太人整體的論斷；「患難十日」是字面的十天，或象徵一段有限的短期，有不同看法。",
      en: "“Synagogue of Satan” (2:9) refers to a conflict in a specific first-century setting and cannot be read as a judgment on Jews as a people; “ten days” as literal or as a limited short period is read differently."
    },
    related: ["philadelphia_open_door", "ephesus_left_first_love", "souls_under_the_altar", "the_one_like_a_son_of_man"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "pergamum_and_thyatira", book: "revelation", no: 5, kind: "other", type: "scheme", rarity: 3,
    zh: "別迦摩與推雅推喇", en: "Pergamum and Thyatira",
    tag: { zh: "你還堅守我的名；你容讓耶洗別", en: "You Hold Firmly to My Name; You Tolerate Jezebel" },
    role: { zh: "兩間在妥協上被責備的教會（2:12-29）", en: "Two churches rebuked for compromise (2:12–29)" },
    ch: [2],
    passages: ["2:12-17", "2:18-29"],
    moves: [
      { zh: "撒但座位之處", en: "Where Satan’s Throne Is", ref: "2:13",
        dzh: "我知道你的居所，就是有撒但座位之處；你還堅守我的名。",
        den: "I know your works and where you dwell, where Satan’s throne is. You hold firmly to my name, and didn’t deny my faith" },
      { zh: "容讓耶洗別", en: "You Tolerate Jezebel", ref: "2:20",
        dzh: "你容讓那自稱是先知的婦人耶洗別教導我的僕人。",
        den: "you tolerate your woman, Jezebel, who calls herself a prophetess." }
    ],
    traits: [
      { k: "strength", zh: "忠心見證人安提帕被殺，教會仍堅守（2:13）；推雅推喇「末後所行的善事，比起初的更多」（2:19）", en: "Antipas the faithful witness was killed, yet the church held fast (2:13); Thyatira’s “last works are more than the first” (2:19)" },
      { k: "weakness", zh: "有人服從巴蘭的教訓與耶洗別的教導（2:14、20）", en: "Some hold Balaam’s teaching and follow Jezebel (2:14, 20)" }
    ],
    lesson: {
      zh: "兩間教會的問題不是不信，而是妥協：別迦摩有人「服從了巴蘭的教訓」，推雅推喇容讓「耶洗別」，兩處的問題都是「吃祭偶像之物，行姦淫的事」（2:14、20）。在城市的社交、商業與帝王崇拜環境中，不參與就會被邊緣化，這是真實的壓力。主的回應有責備，也有安慰：別迦摩要悔改，否則他要用「口中的劍」攻擊他們（2:16）；推雅推喇其餘的人，主說：「我不將別的擔子放在你們身上」，只要「持守，直等到我來」（2:24-25）。得勝的有隱藏的嗎哪、白石新名、晨星（2:17、28）。",
      en: "The problem in both churches is not unbelief but compromise: Pergamum has some who “hold the teaching of Balaam,” Thyatira tolerates “Jezebel,” and in both the issue is “eating things sacrificed to idols and committing sexual immorality” (2:14, 20). In a setting of civic life, trade guilds and emperor worship, not taking part meant being sidelined, a real pressure. The Lord’s response has rebuke and comfort: Pergamum must repent or he will fight with “the sword of my mouth” (2:16); to the rest in Thyatira he says, “I am not putting any other burden on you,” only “hold firmly until I come” (2:24–25). Overcomers receive hidden manna, a white stone with a new name, and the morning star (2:17, 28)."
    },
    quote: { ref: "2:13",
      zh: "你還堅守我的名，沒有棄絕我的道",
      en: "You hold firmly to my name, and didn’t deny my faith" },
    keyVerses: ["2:12", "2:13", "2:14", "2:16", "2:17", "2:19", "2:20", "2:23", "2:24", "2:25", "2:28"],
    intro: {
      zh: "「我知道你的居所，就是有撒但座位之處。」（2:13）「撒但的座位」可能指別迦摩的宙斯祭壇、帝王崇拜的神殿，或這城的總體處境。「耶洗別」（2:20）是象徵性的名字，取自列王紀上，並非那位婦人的真名。「晨星」（2:28）在 22:16 是主自己的名。",
      en: "“I know your works and where you dwell, where Satan’s throne is” (2:13). “Satan’s throne” may refer to Pergamum’s altar of Zeus, its imperial-cult temples, or the city’s overall setting. “Jezebel” (2:20) is a symbolic name from 1 Kings, not the woman’s real name. “The morning star” (2:28) is the Lord’s own name in 22:16."
    },
    tip: {
      zh: "「撒但的座位」可能指別迦摩的宙斯祭壇、帝王崇拜的神殿，或這城的總體處境；「耶洗別」是象徵性的名字，不是那位婦人的真名。",
      en: "“Satan’s throne” may refer to Pergamum’s altar of Zeus, its imperial-cult temples or the city’s general setting; “Jezebel” is a symbolic name, not the woman’s real name."
    },
    related: ["ephesus_left_first_love", "sardis_wake_up", "laodicea_lukewarm", "smyrna_faithful_unto_death"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "sardis_wake_up", book: "revelation", no: 6, kind: "other", type: "vision", rarity: 3,
    zh: "撒狄：你要警醒", en: "Sardis: Wake Up",
    tag: { zh: "按名你是活的，其實是死的", en: "A Reputation of Being Alive, but Dead" },
    role: { zh: "給撒狄教會的信（3:1-6）", en: "The letter to Sardis (3:1–6)" },
    ch: [3],
    passages: ["3:1-6"],
    moves: [
      { zh: "你要警醒", en: "Wake Up", ref: "3:2",
        dzh: "你要警醒，堅固那剩下將要衰微的；因我見你的行為，沒有一樣是完全的。",
        den: "Wake up, and keep the things that remain, which you were about to throw away, for I have found no works of yours perfected before my God." },
      { zh: "穿白衣同行", en: "They Will Walk with Me in White", ref: "3:4",
        dzh: "在撒狄，你還有幾名是未曾污穢自己衣服的，他們要穿白衣與我同行。",
        den: "Nevertheless you have a few names in Sardis that did not defile their garments. They will walk with me in white, for they are worthy." }
    ],
    traits: [
      { k: "strength", zh: "還有「幾名」未曾污穢衣服的人（3:4）", en: "A few “names” who did not defile their garments (3:4)" },
      { k: "weakness", zh: "名聲活著，其實是死的（3:1）", en: "A reputation of being alive, but dead (3:1)" }
    ],
    lesson: {
      zh: "撒狄是七封信裡最嚴厲的一封之一：沒有稱讚，只有「按名你是活的，其實是死的」（3:1）。她的問題不是異端，也不是逼迫，而是外表光鮮、內裡死寂。主的呼召是四個動詞：警醒、堅固、回想、悔改（3:2-3）。仍有「幾名」未曾污穢衣服的人，他們要穿白衣與主同行；得勝者的名字「必不從生命冊上塗抹」，主要在父面前認他的名（3:5）。",
      en: "Sardis is one of the severest letters: no praise, only “you have a reputation of being alive, but you are dead” (3:1). Her problem is not heresy or persecution but a bright exterior and a dead interior. The Lord’s call has four verbs: wake up, strengthen, remember, repent (3:2–3). There are still “a few names” who did not defile their garments, who will walk with him in white; the overcomer’s name will “in no way” be blotted from the book of life, and he will confess it before the Father (3:5)."
    },
    quote: { ref: "3:1",
      zh: "按名你是活的，其實是死的",
      en: "you have a reputation of being alive, but you are dead" },
    keyVerses: ["3:1", "3:2", "3:3", "3:4", "3:5"],
    intro: {
      zh: "「我知道你的行為，按名你是活的，其實是死的。」（3:1）「我臨到你那裡，如同賊一樣」（3:3）常被連到撒狄衛城曾兩次被出其不意攻陷的歷史。3:5「必不從生命冊上塗抹他的名」，是否表示名字可能被塗抹，是各傳統爭論的問題（救恩是否可能失去），經文是以肯定的應許說的。",
      en: "“I know your works, that you have a reputation of being alive, but you are dead” (3:1). “I will come as a thief” (3:3) is often linked to Sardis’s acropolis being twice taken by surprise in history. Whether 3:5 (“I will in no way blot his name out of the book of life”) implies names can be blotted out is a point of debate among traditions (whether salvation can be lost); the text states it as a positive promise."
    },
    tip: {
      zh: "「如同賊一樣」常被連到撒狄衛城曾兩次被出其不意攻陷的歷史；3:5 是否表示名字可能被塗抹，是各傳統爭論的問題，經文是以肯定的應許說的。",
      en: "“As a thief” is often linked to Sardis’s acropolis being taken by surprise twice; whether 3:5 implies names can be blotted out is debated by traditions, and the text states it as a positive promise."
    },
    related: ["ephesus_left_first_love", "laodicea_lukewarm", "pergamum_and_thyatira", "philadelphia_open_door"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "philadelphia_open_door", book: "revelation", no: 7, kind: "other", type: "faith", rarity: 4,
    zh: "非拉鐵非：敞開的門", en: "Philadelphia: The Open Door",
    tag: { zh: "你略有一點力量，也曾遵守我的道", en: "You Have a Little Power, and Kept My Word" },
    role: { zh: "給非拉鐵非教會的信（3:7-13）", en: "The letter to Philadelphia (3:7–13)" },
    ch: [3],
    passages: ["3:7-13"],
    moves: [
      { zh: "敞開的門", en: "An Open Door", ref: "3:8",
        dzh: "我在你面前給你一個敞開的門，是無人能關的。",
        den: "I have set before you an open door, which no one can shut, that you have a little power, and kept my word, and didn’t deny my name." },
      { zh: "保守你免去試煉", en: "I Will Keep You from the Hour of Testing", ref: "3:10",
        dzh: "你既遵守我忍耐的道，我必在普天下人受試煉的時候，保守你免去你的試煉。",
        den: "Because you kept my command to endure, I also will keep you from the hour of testing, which is to come on the whole world" }
    ],
    traits: [
      { k: "strength", zh: "「略有一點力量」，卻沒有棄絕主的名（3:8）", en: "“A little power,” yet didn’t deny his name (3:8)" },
      { k: "weakness", zh: "力量小，環境中有反對的人（3:8-9）", en: "Little strength, and opposition around (3:8–9)" }
    ],
    lesson: {
      zh: "非拉鐵非像士每拿，沒有被責備。她「略有一點力量」，卻「遵守我的道，沒有棄絕我的名」（3:8）。主給她的是一扇「無人能關的敞開的門」，這是一個關於機會與保守的應許。主又自稱「拿著大衛的鑰匙，開了就沒有人能關，關了就沒有人能開」（3:7）：決定的是他，不是她的力量。得勝的要在神殿中作「柱子」，並有神的名、新耶路撒冷的名、與主的新名寫在上面（3:12）。",
      en: "Philadelphia, like Smyrna, is not rebuked. She has “a little power,” yet “kept my word, and didn’t deny my name” (3:8). The Lord sets before her “an open door which no one can shut,” a promise of opportunity and keeping. He calls himself the one “who has the key of David, who opens and no one can shut, and who shuts and no one opens” (3:7): he decides, not her strength. The overcomer will be a “pillar” in God’s temple, written with God’s name, the name of the new Jerusalem and the Lord’s new name (3:12)."
    },
    quote: { ref: "3:8",
      zh: "我在你面前給你一個敞開的門，是無人能關的",
      en: "I have set before you an open door, which no one can shut" },
    keyVerses: ["3:7", "3:8", "3:9", "3:10", "3:11", "3:12"],
    intro: {
      zh: "「看哪，我在你面前給你一個敞開的門，是無人能關的。」（3:8）「敞開的門」可指傳福音的機會，或進入神國度。3:10「保守你免去你的試煉」是各傳統爭論的經文：有人讀為在大災難前被提（免去），有人讀為在其中被保守（經過但不受害）。這是原文介系詞（ek）的解釋之爭。",
      en: "“Behold, I have set before you an open door, which no one can shut” (3:8). The “open door” may refer to an opportunity for the gospel or entrance into God’s kingdom. 3:10 (“I will keep you from the hour of testing”) is a text debated among traditions: some read it as being taken out before the tribulation, others as being kept through it, a dispute over the Greek preposition (ek)."
    },
    tip: {
      zh: "「敞開的門」可指傳福音的機會，或進入神國度；3:10「保守你免去試煉」，是被提在大災難之前，或在其中被保守，是各傳統爭論的經文。",
      en: "The “open door” may be a gospel opportunity or entrance into God’s kingdom; 3:10 (“keep you from the hour of testing”) as being taken out before the tribulation or kept through it is debated among traditions."
    },
    related: ["smyrna_faithful_unto_death", "laodicea_lukewarm", "sardis_wake_up", "souls_under_the_altar"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "laodicea_lukewarm", book: "revelation", no: 8, kind: "other", type: "scheme", rarity: 5,
    zh: "老底嘉：站在門外叩門", en: "Laodicea: I Stand at the Door and Knock",
    tag: { zh: "你也不冷也不熱", en: "Neither Cold nor Hot" },
    role: { zh: "給老底嘉教會的信（3:14-22）", en: "The letter to Laodicea (3:14–22)" },
    ch: [3],
    passages: ["3:14-22"],
    moves: [
      { zh: "如溫水", en: "Lukewarm", ref: "3:16",
        dzh: "你既如溫水，也不冷也不熱，所以我必從我口中把你吐出去。",
        den: "So, because you are lukewarm, and neither hot nor cold, I will vomit you out of my mouth." },
      { zh: "站在門外叩門", en: "I Stand at the Door and Knock", ref: "3:20",
        dzh: "看哪，我站在門外叩門，若有聽見我聲音就開門的，我要進到他那裡去，我與他，他與我一同坐席。",
        den: "Behold, I stand at the door and knock. If anyone hears my voice and opens the door, then I will come in to him, and will dine with him, and he with me." }
    ],
    traits: [
      { k: "strength", zh: "「凡我所疼愛的，我就責備管教他」（3:19）", en: "“As many as I love, I reprove and chasten” (3:19)" },
      { k: "weakness", zh: "「我是富足，已經發了財，一樣都不缺」（3:17）", en: "“I am rich, and have gotten riches, and have need of nothing” (3:17)" }
    ],
    lesson: {
      zh: "老底嘉的自我評價是「富足，一樣都不缺」；主的評價是「困苦、可憐、貧窮、瞎眼、赤身的」（3:17）。他沒有放棄她：「我勸你向我買火煉的金子……白衣……眼藥」（3:18），因為「凡我所疼愛的，我就責備管教他」（3:19）。然後是整封信最溫柔的一句：「看哪，我站在門外叩門，若有聽見我聲音就開門的，我要進到他那裡去，我與他，他與我一同坐席」（3:20）。這是對一間自滿的教會說的，邀請她與他同桌。",
      en: "Laodicea’s self-assessment: “rich, in need of nothing”; the Lord’s: “wretched, miserable, poor, blind, and naked” (3:17). He does not give up on her: “I counsel you to buy from me gold refined by fire … white garments … eye salve” (3:18), because “as many as I love, I reprove and chasten” (3:19). Then comes the letter’s gentlest line: “Behold, I stand at the door and knock. If anyone hears my voice and opens the door, then I will come in to him, and will dine with him, and he with me” (3:20). It is said to a self-satisfied church, inviting her to his table."
    },
    quote: { ref: "3:20",
      zh: "我站在門外叩門，若有聽見我聲音就開門的",
      en: "I stand at the door and knock. If anyone hears my voice and opens the door" },
    keyVerses: ["3:14", "3:15", "3:16", "3:17", "3:18", "3:19", "3:20", "3:21", "3:22"],
    intro: {
      zh: "「我知道你的行為，你也不冷也不熱；我巴不得你或冷或熱。」（3:15）「溫水」常被解釋為老底嘉的水源（希拉波利的熱泉與歌羅西的冷泉，到她那裡成了溫水），學者對這個說法有不同看法。3:20 常被用在向未信者傳福音，但原文是對一間教會說的，兩種用法都有人主張。",
      en: "“I know your works, that you are neither cold nor hot. I wish you were cold or hot” (3:15). “Lukewarm” is often explained by Laodicea’s water supply (hot springs of Hierapolis and cold water of Colossae becoming tepid at Laodicea), a view scholars see differently. 3:20 is often used to invite unbelievers, but in the text it is said to a church; both uses have supporters."
    },
    tip: {
      zh: "「溫水」常被解釋為老底嘉的水源，學者有不同看法；3:20 常被用在向未信者傳福音，但原文是對一間教會說的，兩種用法都有人主張。",
      en: "“Lukewarm” is often explained by Laodicea’s water supply, which scholars see differently; 3:20 is often used for unbelievers, but in the text it is said to a church, and both uses have supporters."
    },
    related: ["ephesus_left_first_love", "sardis_wake_up", "philadelphia_open_door", "marriage_supper_of_the_lamb"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "throne_in_heaven", book: "revelation", no: 9, kind: "heavenly", type: "heaven", rarity: 5,
    zh: "天上的寶座", en: "The Throne in Heaven",
    tag: { zh: "聖哉！聖哉！聖哉！", en: "Holy, Holy, Holy" },
    role: { zh: "寶座、長老與四活物（4:1-11）", en: "The throne, the elders and the four living creatures (4:1–11)" },
    ch: [4],
    passages: ["4:1-11"],
    moves: [
      { zh: "聖哉！聖哉！聖哉！", en: "Holy, Holy, Holy", ref: "4:8",
        dzh: "聖哉！聖哉！聖哉！主神是昔在、今在、以後永在的全能者。",
        den: "“Holy, holy, holy is the Lord God, the Almighty, who was and who is and who is to come!”" },
      { zh: "你創造了萬物", en: "You Created All Things", ref: "4:11",
        dzh: "你創造了萬物，並且萬物是因你的旨意被創造而有的。",
        den: "for you created all things, and because of your desire they existed, and were created!" }
    ],
    traits: [
      { k: "strength", zh: "二十四位長老把自己的冠冕放在寶座前（4:10）", en: "The twenty-four elders cast their crowns before the throne (4:10)" },
      { k: "identity", zh: "「寶座」是這一章的中心：安置在天上，有一位坐在其上（4:2）", en: "The “throne” is the chapter’s center: set in heaven, with one seated on it (4:2)" }
    ],
    lesson: {
      zh: "在七封信和後面的災難之間，約翰被帶到一個地方：「天上有門開了」（4:1），有一個寶座，有一位坐在寶座上。這一章幾乎沒有「行動」，只有敬拜：四活物晝夜不住地說「聖哉」，二十四位長老把冠冕放下，說：「你是配得榮耀、尊貴、權柄的；因為你創造了萬物」（4:11）。對於生活在帝王崇拜下的讀者，這幅圖畫回答了一個問題：真正的寶座在哪裡？不是羅馬，而是天上。",
      en: "Between the seven letters and the coming disasters, John is brought to a place: “a door opened in heaven” (4:1), a throne, and one seated on it. This chapter has almost no “action,” only worship: the four living creatures say “holy” day and night, and the twenty-four elders lay down their crowns and say, “Worthy are you … for you created all things” (4:11). To readers living under emperor worship, the scene answers a question: where is the real throne? Not Rome, but heaven."
    },
    quote: { ref: "4:11",
      zh: "你是配得榮耀、尊貴、權柄的；因為你創造了萬物",
      en: "for you created all things, and because of your desire they existed, and were created" },
    keyVerses: ["4:1", "4:2", "4:3", "4:4", "4:5", "4:6", "4:8", "4:10", "4:11"],
    intro: {
      zh: "「此後，我觀看，見天上有門開了。」（4:1）二十四位長老是誰，有不同看法：天使、代表以色列十二支派與十二使徒、或代表全體得贖的人。四活物的形象（獅子、牛犢、人、飛鷹）來自以西結書 1 章與以賽亞書 6 章。「玻璃海」「七盞火燈」（神的七靈）也與以西結書和撒迦利亞書相連。",
      en: "“After these things I looked, and behold, a door was opened in heaven” (4:1). Who the twenty-four elders are is read differently: angels, representatives of the twelve tribes and the twelve apostles, or representatives of all the redeemed. The four living creatures (lion, ox, man, eagle) come from Ezekiel 1 and Isaiah 6; the “sea of glass” and “seven lamps of fire” (the seven Spirits of God) also connect with Ezekiel and Zechariah."
    },
    tip: {
      zh: "二十四位長老是天使、代表以色列十二支派與十二使徒，或代表全體得贖的人，有不同看法；四活物的形象來自以西結書 1 章與以賽亞書 6 章。",
      en: "The twenty-four elders as angels, representatives of the twelve tribes and the twelve apostles, or of all the redeemed are read differently; the four living creatures come from Ezekiel 1 and Isaiah 6."
    },
    related: ["the_lamb_who_was_slain", "kingdom_of_our_lord", "new_heaven_and_new_earth", "the_one_like_a_son_of_man"]
  },

  // ── 010 ──────────────────────────────────────────────────────────────────
  {
    id: "the_lamb_who_was_slain", book: "revelation", no: 10, kind: "heavenly", type: "love", rarity: 6,
    zh: "被殺的羔羊", en: "The Lamb Who Was Slain",
    tag: { zh: "你配拿書卷，配揭開七印", en: "You Are Worthy to Take the Book and Open Its Seals" },
    role: { zh: "全書的中心（5:1-14）", en: "The center of the book (5:1–14)" },
    ch: [5],
    passages: ["5:1-14"],
    moves: [
      { zh: "獅子，也是羔羊", en: "The Lion, and a Lamb", ref: "5:5-6",
        dzh: "猶大支派中的獅子已得勝；寶座中有羔羊站立，像是被殺過的。",
        den: "the Lion who is of the tribe of Judah, the Root of David, has overcome… a Lamb standing, as though it had been slain" },
      { zh: "用血買了人來", en: "Bought with His Blood", ref: "5:9",
        dzh: "你曾被殺，用自己的血從各族、各方、各民、各國中買了人來，叫他們歸於神。",
        den: "you were killed, and bought us for God with your blood, out of every tribe, language, people, and nation" }
    ],
    traits: [
      { k: "strength", zh: "「已得勝」，能展開書卷（5:5）", en: "He “has overcome” and can open the scroll (5:5)" },
      { k: "identity", zh: "站立的羔羊，「像是被殺過的」（5:6）", en: "A Lamb standing, “as though it had been slain” (5:6)" }
    ],
    lesson: {
      zh: "這一章是全書的轉折點。約翰大哭，因為沒有人配展開那書卷（5:3-4）；長老說：「不要哭！看哪，猶大支派中的獅子，大衛的根，他已得勝」（5:5）。約翰轉過頭，卻看見的不是獅子，而是「羔羊站立，像是被殺過的」（5:6）。聽見的是獅子，看見的是羔羊：得勝的方式，是被殺。從這一刻起，全書的得勝都是這樣：「弟兄勝過牠，是因羔羊的血」（12:11）。天上、地上、地底下、滄海裡一切被造之物都說：「但願頌讚、尊貴、榮耀、權勢都歸給坐寶座的和羔羊」（5:13）。",
      en: "This chapter is the book’s turning point. John weeps because no one is worthy to open the scroll (5:3–4); an elder says, “Don’t weep. Behold, the Lion of the tribe of Judah, the Root of David, has overcome” (5:5). John turns, and what he sees is not a lion but “a Lamb standing, as though it had been slain” (5:6). He hears a Lion and sees a Lamb: the way of victory is being slain. From here all victories in the book are like this: “they overcame him because of the Lamb’s blood” (12:11). Every creature in heaven, on earth, under the earth and in the sea says, “To him who sits on the throne, and to the Lamb, be the blessing, the honor, the glory, and the dominion” (5:13)."
    },
    quote: { ref: "5:12",
      zh: "曾被殺的羔羊是配得權柄、豐富、智慧、能力、尊貴、榮耀、頌讚的",
      en: "Worthy is the Lamb who has been killed to receive the power, wealth, wisdom, strength, honor, glory, and blessing" },
    keyVerses: ["5:1", "5:2", "5:5", "5:6", "5:8", "5:9", "5:10", "5:12", "5:13", "5:14"],
    intro: {
      zh: "「我又看見寶座與四活物，並長老之中有羔羊站立，像是被殺過的，有七角七眼，就是神的七靈，奉差遣往普天下去的。」（5:6）「羔羊」的形象連接出埃及的逾越節羔羊、以賽亞書 53 章的受苦僕人，與約翰福音 1:29 的「神的羔羊」。5:9 和合本作「買了人來」，WEB 作「bought us for God」，古抄本在受詞上有差異。「七角七眼」的七代表完全。",
      en: "“I saw in the middle of the throne and of the four living creatures, and in the middle of the elders, a Lamb standing, as though it had been slain, having seven horns, and seven eyes, which are the seven Spirits of God, sent out into all the earth” (5:6). The “Lamb” connects with the Passover lamb, Isaiah 53’s suffering servant, and “the Lamb of God” in John 1:29. In 5:9 the 和合本 reads “bought people” while the WEB reads “bought us,” a manuscript difference in the object. The “seven horns and seven eyes” express completeness."
    },
    tip: {
      zh: "「羔羊」的形象連接逾越節羔羊、以賽亞書 53 章與約翰福音 1:29；5:9 和合本作「買了人來」，WEB 作「bought us for God」，是抄本受詞的差異。",
      en: "The “Lamb” image connects with the Passover lamb, Isaiah 53 and John 1:29; at 5:9 the 和合本 reads “bought people” and the WEB “bought us for God,” a manuscript difference in the object."
    },
    related: ["throne_in_heaven", "the_one_like_a_son_of_man", "marriage_supper_of_the_lamb", "woman_clothed_with_the_sun"]
  },

  // ── 011 ──────────────────────────────────────────────────────────────────
  {
    id: "four_horsemen", book: "revelation", no: 11, kind: "heavenly", type: "beast", rarity: 4,
    zh: "四匹馬與騎馬的", en: "The Four Horsemen",
    tag: { zh: "名字叫作死，陰府也隨著他", en: "His Name Was Death; Hades Followed with Him" },
    role: { zh: "前四印（6:1-8）", en: "The first four seals (6:1–8)" },
    ch: [6],
    passages: ["6:1-8"],
    moves: [
      { zh: "白馬，勝了又要勝", en: "The White Horse", ref: "6:2",
        dzh: "見有一匹白馬；騎在馬上的，拿著弓，並有冠冕賜給他。他便出來，勝了又要勝。",
        den: "And behold, a white horse, and he who sat on it had a bow. A crown was given to him, and he came out conquering, and to conquer." },
      { zh: "灰色馬，名字叫作死", en: "The Pale Horse: Death", ref: "6:8",
        dzh: "有權柄賜給他們，可以殺害地上四分之一的人。",
        den: "Authority over one fourth of the earth, to kill with the sword, with famine, with death, and by the wild animals of the earth was given to him." }
    ],
    traits: [
      { k: "strength", zh: "每一次都是羔羊「揭開」之後才發生（6:1）", en: "Each happens only after the Lamb “opens” the seal (6:1)" },
      { k: "weakness", zh: "「有權柄賜給他們」，只限地上的四分之一（6:8）", en: "“Authority was given,” limited to a fourth of the earth (6:8)" }
    ],
    lesson: {
      zh: "四匹馬是羔羊揭開前四印時出現：白馬（征服）、紅馬（戰爭）、黑馬（饑荒，「一錢銀子買一升麥子」）、灰色馬（死亡，陰府隨著）（6:2-8）。它們不是自己出來的，每一次都是羔羊「揭開」，並且「有權柄賜給」他們，且被限制在地的四分之一。這提醒讀者：歷史中的暴力、饑荒與死亡，並沒有脫離主的手。這些畫面也與耶穌在馬太福音 24 章所說的「這都是災難的起頭」相呼應。",
      en: "The four horses appear as the Lamb opens the first four seals: white (conquest), red (war), black (famine, “a choenix of wheat for a denarius”), pale (death, Hades following) (6:2–8). They do not come out on their own; each time the Lamb “opens” the seal and “authority was given,” limited to a fourth of the earth. This reminds readers that violence, famine and death in history have not slipped out of his hand. The scenes also echo Jesus’s “these are the beginning of birth pains” in Matthew 24."
    },
    quote: { ref: "6:8",
      zh: "騎在馬上的，名字叫作死，陰府也隨著他",
      en: "he who sat on it, his name was Death. Hades followed with him" },
    keyVerses: ["6:1", "6:2", "6:3", "6:4", "6:5", "6:6", "6:7", "6:8"],
    intro: {
      zh: "「我就觀看，見有一匹灰色馬；騎在馬上的，名字叫作死，陰府也隨著他。」（6:8）四匹馬的形象取自撒迦利亞書 1 與 6 章。第一匹白馬的騎士是誰，有不同讀法：有人讀為基督（福音的得勝）或福音的推進，有人讀為征服者（與後三者同列，是災難之一），後者較常見，因為它與後面三個一起出現，且 19:11 的白馬騎士另有清楚描述。",
      en: "“And behold, a pale horse, and he who sat on it, his name was Death. Hades followed with him” (6:8). The horse imagery draws on Zechariah 1 and 6. Who the first rider on the white horse is is read differently: some read Christ (the gospel’s triumph) or the gospel’s advance, others a conqueror (one of the calamities alongside the other three); the latter is more common since he appears together with the others, while the white-horse rider of 19:11 is described distinctly."
    },
    tip: {
      zh: "四匹馬的形象取自撒迦利亞書 1 與 6 章；第一匹白馬的騎士是基督、福音的推進，或征服者，有不同讀法，後者較常見。",
      en: "The horse imagery draws on Zechariah 1 and 6; the first rider as Christ, the gospel’s advance or a conqueror is read differently, the last being more common."
    },
    related: ["souls_under_the_altar", "silence_and_the_seven_trumpets", "rider_on_the_white_horse", "the_lamb_who_was_slain"]
  },

  // ── 012 ──────────────────────────────────────────────────────────────────
  {
    id: "souls_under_the_altar", book: "revelation", no: 12, kind: "other", type: "vision", rarity: 4,
    zh: "祭壇底下的靈魂", en: "The Souls Under the Altar",
    tag: { zh: "要等到幾時呢？", en: "How Long?" },
    role: { zh: "第五、第六印（6:9-17）", en: "The fifth and sixth seals (6:9–17)" },
    ch: [6],
    passages: ["6:9-17"],
    moves: [
      { zh: "要等到幾時呢", en: "How Long, Master?", ref: "6:10",
        dzh: "你不審判住在地上的人，給我們伸流血的冤，要等到幾時呢？",
        den: "How long, Master, the holy and true, until you judge and avenge our blood on those who dwell on the earth?" },
      { zh: "誰能站得住呢", en: "Who Is Able to Stand?", ref: "6:17",
        dzh: "因為他們忿怒的大日到了，誰能站得住呢？",
        den: "for the great day of his wrath has come; and who is able to stand?" }
    ],
    traits: [
      { k: "strength", zh: "每一個被殺的人，都有白衣賜給（6:11）", en: "A white robe is given to each of the slain (6:11)" },
      { k: "weakness", zh: "還要「安息片時」，等著數目滿足（6:11）", en: "They must “rest a little while longer” until the number is complete (6:11)" }
    ],
    lesson: {
      zh: "第五印不是災難，而是一個問句：祭壇底下，為神的道被殺之人的靈魂，大聲喊著說：「要等到幾時呢？」（6:9-10）這句話在詩篇中有許多人說過（詩篇 13；79；94），神沒有責備這個問題；他給的回答是白衣，和「安息片時」（6:11）。第六印則是宇宙的震動：日頭變黑、月亮如血、星辰墜落；君王與奴隸都躲藏，說：「誰能站得住呢？」（6:12-17）。答案要等到下一章（7 章）。",
      en: "The fifth seal is not a disaster but a question: under the altar, the souls of those slain for God’s word cry out, “How long?” (6:9–10). Many in the Psalms say this (Psalms 13; 79; 94), and God does not rebuke the question; his answer is a white robe and “rest a little while longer” (6:11). The sixth seal is a cosmic shaking: sun black, moon like blood, stars falling; kings and slaves alike hide, saying, “who is able to stand?” (6:12–17). The answer waits for the next chapter (ch. 7)."
    },
    quote: { ref: "6:10",
      zh: "聖潔真實的主啊，你不審判住在地上的人，給我們伸流血的冤，要等到幾時呢",
      en: "How long, Master, the holy and true, until you judge and avenge our blood on those who dwell on the earth?" },
    keyVerses: ["6:9", "6:10", "6:11", "6:12", "6:13", "6:14", "6:15", "6:16", "6:17"],
    intro: {
      zh: "「我看見在祭壇底下，有為神的道、並為作見證被殺之人的靈魂，大聲喊著說：『聖潔真實的主啊，你不審判住在地上的人，給我們伸流血的冤，要等到幾時呢？』」（6:9-10）這些靈魂喊的是「伸冤」，是向神呼求公義，不是個人的報復；這個傳統見於詩篇與以賽亞書。6:12-14 的宇宙圖像（日頭變黑、星辰墜落）取自約珥書 2 章與以賽亞書 34 章，是審判的語言，是否為字面的天文事件，有不同看法。",
      en: "“I saw underneath the altar the souls of those who had been slain for the word of God, and for the testimony which they had. They cried with a loud voice, saying, ‘How long, Master, the holy and true, until you judge and avenge our blood on those who dwell on the earth?’” (6:9–10). These souls cry for justice, appealing to God, not personal revenge, a tradition seen in the Psalms and Isaiah. The cosmic images of 6:12–14 (sun black, stars falling) draw on Joel 2 and Isaiah 34 and are the language of judgment; whether they are literal astronomical events is read differently."
    },
    tip: {
      zh: "這些靈魂喊的是「伸冤」，是向神呼求公義，不是個人的報復；6:12-14 的宇宙圖像取自約珥書與以賽亞書，是審判的語言，是否為字面的天文事件，有不同看法。",
      en: "These souls cry for justice, appealing to God, not personal revenge; the cosmic images of 6:12–14 draw on Joel and Isaiah as the language of judgment, and whether they are literal astronomical events is read differently."
    },
    related: ["four_horsemen", "sealed_and_the_great_multitude", "smyrna_faithful_unto_death", "babylon_is_fallen"]
  },

  // ── 013 ──────────────────────────────────────────────────────────────────
  {
    id: "sealed_and_the_great_multitude", book: "revelation", no: 13, kind: "other", type: "faith", rarity: 4,
    zh: "受印的人與大羣眾", en: "The Sealed and the Great Multitude",
    tag: { zh: "這些人是從大患難中出來的", en: "These Are Those Who Came out of the Great Tribulation" },
    role: { zh: "兩幅圖畫，一個回答（7:1-17）", en: "Two pictures, one answer (7:1–17)" },
    ch: [7],
    passages: ["7:1-17"],
    moves: [
      { zh: "從各國各族來的大羣眾", en: "A Multitude from Every Nation", ref: "7:9",
        dzh: "有許多的人，沒有人能數過來，是從各國、各族、各民、各方來的，站在寶座和羔羊面前。",
        den: "a great multitude, which no man could count, out of every nation and of all tribes, peoples, and languages, standing before the throne and before the Lamb" },
      { zh: "擦去一切的眼淚", en: "Wipe Away Every Tear", ref: "7:17",
        dzh: "神也必擦去他們一切的眼淚。",
        den: "And God will wipe away every tear from their eyes." }
    ],
    traits: [
      { k: "strength", zh: "用羔羊的血「把衣裳洗白淨了」（7:14）", en: "Washed their robes white in the Lamb’s blood (7:14)" },
      { k: "weakness", zh: "「從大患難中出來」，不是避開它（7:14）", en: "They “came out of” the great tribulation, not around it (7:14)" }
    ],
    lesson: {
      zh: "第六印問：「誰能站得住呢？」（6:17）第七章是答案，分成兩幅畫：先是被印的人（7:1-8），後是一大羣「沒有人能數過來」的人，來自各國、各族、各民、各方，站在寶座和羔羊面前，穿白衣、拿棕樹枝，喊著說：「願救恩歸與坐在寶座上我們的神，也歸與羔羊！」（7:9-10）長老問約翰他們是誰；答案是：「這些人是從大患難中出來的，曾用羔羊的血把衣裳洗白淨了」（7:14）。神的帳幕要覆庇他們；他們不再飢渴，「神也必擦去他們一切的眼淚」（7:15-17）。",
      en: "The sixth seal asked, “who is able to stand?” (6:17). Chapter 7 answers with two pictures: first those sealed (7:1–8), then a great multitude “which no man could count,” from every nation, tribe, people and language, standing before the throne and the Lamb in white robes with palm branches, crying, “Salvation be to our God … and to the Lamb!” (7:9–10). An elder asks who they are; the answer: “These are those who came out of the great tribulation. They washed their robes, and made them white in the Lamb’s blood” (7:14). God will spread his tabernacle over them; they will hunger and thirst no more, “and God will wipe away every tear from their eyes” (7:15–17)."
    },
    quote: { ref: "7:14",
      zh: "這些人是從大患難中出來的，曾用羔羊的血把衣裳洗白淨了",
      en: "These are those who came out of the great tribulation. They washed their robes, and made them white in the Lamb’s blood" },
    keyVerses: ["7:1", "7:2", "7:3", "7:4", "7:9", "7:10", "7:13", "7:14", "7:15", "7:16", "7:17"],
    intro: {
      zh: "「我聽見以色列人各支派中受印的數目有十四萬四千。」（7:4）十四萬四千是字面的人數（以色列人或信徒），或象徵（12×12×1000，表示完全的神的子民），各傳統不同；後面的「大羣眾」與他們是同一群還是不同的群，也有不同看法。7 章的支派名單與一般名單不同：沒有但與以法蓮，加上了利未與約瑟（瑪拿西）。「大患難」（7:14）是一個特定的末世時期，或是整個教會時代的苦難，也有不同讀法。",
      en: "“I heard the number of those who were sealed, one hundred forty-four thousand, sealed out of every tribe of the children of Israel” (7:4). The 144,000 as a literal number (Israelites or believers) or symbolic (12×12×1000, complete people of God) traditions see differently; whether the “great multitude” is the same group or a different one is also read differently. The tribe list in ch. 7 differs from usual lists: Dan and Ephraim are absent, while Levi and Joseph (Manasseh) are added. “Great tribulation” (7:14) as a specific end-time period or the suffering of the whole church age is also read differently."
    },
    tip: {
      zh: "十四萬四千是字面的人數，或象徵完全的神的子民，各傳統不同；「大羣眾」與他們是同一群還是不同的群，也有不同看法；7 章的支派名單與一般名單不同。",
      en: "The 144,000 as a literal number or a symbol of the complete people of God traditions see differently; whether the “great multitude” is the same group is also read differently; the tribe list of ch. 7 differs from usual lists."
    },
    related: ["souls_under_the_altar", "firstfruits_and_the_harvest", "new_heaven_and_new_earth", "the_lamb_who_was_slain"]
  },

  // ── 014 ──────────────────────────────────────────────────────────────────
  {
    id: "silence_and_the_seven_trumpets", book: "revelation", no: 14, kind: "heavenly", type: "power", rarity: 3,
    zh: "寂靜與七枝號", en: "Silence and the Seven Trumpets",
    tag: { zh: "眾聖徒的祈禱升到神面前", en: "The Prayers of the Saints Went Up Before God" },
    role: { zh: "第七印與前六號（8:1–9:21）", en: "The seventh seal and the first six trumpets (8:1–9:21)" },
    ch: [8, 9],
    passages: ["8:1-13", "9:1-21"],
    moves: [
      { zh: "天上寂靜", en: "Silence in Heaven", ref: "8:1",
        dzh: "羔羊揭開第七印的時候，天上寂靜約有二刻。",
        den: "When he opened the seventh seal, there was silence in heaven for about half an hour." },
      { zh: "仍舊不悔改", en: "They Didn’t Repent", ref: "9:20",
        dzh: "其餘未曾被這些災所殺的人仍舊不悔改自己手所做的。",
        den: "The rest of mankind, who were not killed with these plagues, didn’t repent of the works of their hands" }
    ],
    traits: [
      { k: "strength", zh: "號聲之前，是眾聖徒的祈禱與香升到神面前（8:3-4）", en: "Before the trumpets, the saints’ prayers rise with incense before God (8:3–4)" },
      { k: "weakness", zh: "災後仍不悔改（9:20-21）", en: "Even after the plagues, no repentance (9:20–21)" }
    ],
    lesson: {
      zh: "第七印打開後，是整卷書最安靜的一刻：「天上寂靜約有二刻」（8:1）。然後一位天使把眾聖徒的祈禱和香一同獻在寶座前，煙從他手中升到神面前（8:3-4），隨後把香爐的火倒在地上，雷轟、閃電、地震，七枝號就開始吹響（8:5-6）。前四號災害自然界（地、海、江河、日月星的三分之一），第五號放出無底坑的蝗蟲，第六號釋放幼發拉底河的四個使者。「三分之一」顯示這些災仍是有限的，是警告而非終結。然而「其餘的人仍舊不悔改」，仍去拜偶像（9:20-21）。",
      en: "After the seventh seal comes the quietest moment of the book: “silence in heaven for about half an hour” (8:1). Then an angel offers the saints’ prayers with incense before the throne, the smoke rising before God (8:3–4); fire from the censer is thrown on the earth, with thunder, lightning and earthquake, and the seven trumpets begin (8:5–6). The first four trumpets strike nature (a third of earth, sea, rivers, sun, moon and stars); the fifth releases locusts from the abyss; the sixth looses four angels at the Euphrates. “A third” shows these are still limited, a warning rather than the end. Yet “the rest of mankind” still did not repent, still worshiping idols (9:20–21)."
    },
    quote: { ref: "8:4",
      zh: "那香的煙和眾聖徒的祈禱從天使的手中一同升到神面前",
      en: "The smoke of the incense, with the prayers of the saints, went up before God out of the angel’s hand" },
    keyVerses: ["8:1", "8:2", "8:3", "8:4", "8:5", "8:13", "9:1", "9:11", "9:20", "9:21"],
    intro: {
      zh: "「羔羊揭開第七印的時候，天上寂靜約有二刻。」（8:1）七號的災難與出埃及記的十災類似（冰雹、血、黑暗、蝗蟲）。第五號的無底坑與蝗蟲，王的名字叫亞巴頓（毀滅者，9:11）。這些災是字面、歷史事件，或象徵，各派讀法不同。9:20-21 說明人為甚麼仍然不悔改，是整段的焦點。",
      en: "“When he opened the seventh seal, there was silence in heaven for about half an hour” (8:1). The trumpet disasters resemble Egypt’s plagues (hail, blood, darkness, locusts). The fifth trumpet’s abyss and locusts have a king named Abaddon (Destroyer, 9:11). Whether these are literal historical events or symbolic is read differently by each school. 9:20–21 explains why people still do not repent, the focus of the section."
    },
    tip: {
      zh: "七號的災難與出埃及記的十災類似；這些災是字面、歷史事件，或象徵，各派讀法不同；9:20-21 說明人為甚麼仍然不悔改，是整段的焦點。",
      en: "The trumpet disasters resemble Egypt’s plagues; whether they are literal historical events or symbolic is read differently by each school; 9:20–21 explains why people still do not repent, the focus of the section."
    },
    related: ["four_horsemen", "little_scroll_sweet_and_bitter", "kingdom_of_our_lord", "seven_bowls_and_the_song_of_moses"]
  },

  // ── 015 ──────────────────────────────────────────────────────────────────
  {
    id: "little_scroll_sweet_and_bitter", book: "revelation", no: 15, kind: "heavenly", type: "wisdom", rarity: 3,
    zh: "小書卷：口甜肚苦", en: "The Little Scroll: Sweet and Bitter",
    tag: { zh: "你必指著多民、多國、多方、多王再說預言", en: "You Must Prophesy Again over Many Peoples and Kings" },
    role: { zh: "大力的天使與小書卷（10:1-11）", en: "The mighty angel and the little scroll (10:1–11)" },
    ch: [10],
    passages: ["10:1-11"],
    moves: [
      { zh: "吃盡了", en: "Take It and Eat It Up", ref: "10:9",
        dzh: "你拿著吃盡了，便叫你肚子發苦，然而在你口中要甜如蜜。",
        den: "It will make your stomach bitter, but in your mouth it will be as sweet as honey." },
      { zh: "再說預言", en: "Prophesy Again", ref: "10:11",
        dzh: "你必指著多民、多國、多方、多王再說預言。",
        den: "You must prophesy again over many peoples, nations, languages, and kings." }
    ],
    traits: [
      { k: "strength", zh: "神的話在口中「甜如蜜」（10:10）", en: "God’s word is “sweet as honey” in the mouth (10:10)" },
      { k: "weakness", zh: "接著「肚子覺得發苦」（10:10）", en: "Then “my stomach was made bitter” (10:10)" }
    ],
    lesson: {
      zh: "第六號與第七號之間，一位大力的天使降下：披著雲彩，頭上有虹，右腳踏海，左腳踏地，手裡有一個展開的小書卷（10:1-2）。七雷發聲，約翰正要寫，聲音說：「七雷所說的，你要封上」（10:4）。這是整卷書裡約翰唯一被禁止寫下的事：連啟示也有保留。約翰被吩咐把小書卷吃盡：「在你口中要甜如蜜，肚子要發苦」（10:9）。神的話既是甘甜的，也是沉重的；接受它的人還要「再說預言」（10:11）。",
      en: "Between the sixth and seventh trumpets, a mighty angel descends: clothed with a cloud, a rainbow on his head, his right foot on the sea, his left on the land, a little scroll open in his hand (10:1–2). Seven thunders speak, and as John is about to write, a voice says, “Seal up the things which the seven thunders said” (10:4), the one thing in the book John is forbidden to write: even revelation holds something back. John is told to eat the little scroll: “in your mouth it will be as sweet as honey, but your stomach will be bitter” (10:9). God’s word is both sweet and heavy; whoever takes it must “prophesy again” (10:11)."
    },
    quote: { ref: "10:10",
      zh: "吃盡了，在我口中果然甜如蜜，吃了以後，肚子覺得發苦了",
      en: "It was as sweet as honey in my mouth. When I had eaten it, my stomach was made bitter" },
    keyVerses: ["10:1", "10:2", "10:3", "10:4", "10:6", "10:7", "10:9", "10:10", "10:11"],
    intro: {
      zh: "「我從天使手中把小書卷接過來，吃盡了，在我口中果然甜如蜜，吃了以後，肚子覺得發苦了。」（10:10）這個情節與以西結書 2:8–3:3 相似。大力的天使是誰（天使、基督的顯現），有不同看法。10:6 的「不再有時日了」（或譯：不再耽延了），指時間終止，或不再拖延，兩種譯法都有人主張。小書卷與 5 章的書卷是否相同，也有不同看法。",
      en: "“I took the little book out of the angel’s hand, and ate it up. It was as sweet as honey in my mouth. When I had eaten it, my stomach was made bitter” (10:10). The scene resembles Ezekiel 2:8–3:3. Who the mighty angel is (an angel or a manifestation of Christ) is read differently. “There will be no more delay” (10:6; or “no more time”) as the end of time or no further delay both have supporters. Whether the little scroll is the same as the scroll of ch. 5 is also read differently."
    },
    tip: {
      zh: "這個情節與以西結書 2:8–3:3 相似；10:6 的「不再有時日了」（或譯：不再耽延了），兩種譯法都有人主張；小書卷與 5 章的書卷是否相同，有不同看法。",
      en: "The scene resembles Ezekiel 2:8–3:3; “no more time” or “no more delay” (10:6) both have supporters; whether the little scroll is the same as the scroll of ch. 5 is read differently."
    },
    related: ["silence_and_the_seven_trumpets", "the_two_witnesses", "john_on_patmos", "kingdom_of_our_lord"]
  }

);

window.CARDS.push(

  // ── 016 ──────────────────────────────────────────────────────────────────
  {
    id: "the_two_witnesses", book: "revelation", no: 16, kind: "person", type: "faith", rarity: 4,
    zh: "兩個見證人", en: "The Two Witnesses",
    tag: { zh: "兩棵橄欖樹，兩個燈臺", en: "The Two Olive Trees and the Two Lampstands" },
    role: { zh: "作見證、被殺、復活（11:1-14）", en: "They witness, are killed and rise (11:1–14)" },
    ch: [11],
    passages: ["11:1-14"],
    moves: [
      { zh: "傳道一千二百六十天", en: "Prophesy 1,260 Days", ref: "11:3",
        dzh: "我要使我那兩個見證人，穿著毛衣，傳道一千二百六十天。",
        den: "I will give power to my two witnesses, and they will prophesy one thousand two hundred sixty days, clothed in sackcloth." },
      { zh: "作完見證，被獸殺了", en: "After Their Testimony, the Beast Kills Them", ref: "11:7",
        dzh: "他們作完見證的時候，那從無底坑裡上來的獸必與他們交戰，並且得勝，把他們殺了。",
        den: "When they have finished their testimony, the beast that comes up out of the abyss will make war with them, and overcome them, and kill them." }
    ],
    traits: [
      { k: "strength", zh: "有生氣從神那裡進入他們裡面，他們就站起來（11:11）", en: "Breath of life from God enters them and they stand up (11:11)" },
      { k: "weakness", zh: "作完見證後被殺，屍首倒在街上（11:7-8）", en: "After their testimony they are killed and their bodies lie in the street (11:7–8)" }
    ],
    lesson: {
      zh: "兩個見證人傳道，穿著毛衣，期間是一千二百六十天（11:3），他們與先知的傳統相連：兩棵橄欖樹、兩個燈臺（11:4；撒迦利亞書 4）、閉塞天、使水變血（11:6，如以利亞與摩西）。這個故事的重點是「作完見證的時候」：他們被獸殺死，屍首被世人觀看、互相餽送禮物慶祝（11:7-10）。然而三天半後，「有生氣從神那裡進入他們裡面」，他們站起來，聽見大聲音說「上到這裡來」，駕雲升天（11:11-12）。見證的結局不是失敗，而是被神所證實。",
      en: "The two witnesses prophesy in sackcloth for 1,260 days (11:3), connected to the prophetic tradition: two olive trees and two lampstands (11:4; Zechariah 4), shutting the sky and turning water to blood (11:6, like Elijah and Moses). The story’s emphasis is “when they have finished their testimony”: the beast kills them, the world gazes at their bodies and exchanges gifts in celebration (11:7–10). But after three and a half days, “the breath of life from God” enters them, they stand up, hear a loud voice saying “Come up here,” and ascend in a cloud (11:11–12). The end of faithful witness is not failure but vindication by God."
    },
    quote: { ref: "11:4",
      zh: "他們就是那兩棵橄欖樹，兩個燈臺，立在世界之主面前的",
      en: "These are the two olive trees and the two lamp stands, standing before the Lord of the earth" },
    keyVerses: ["11:1", "11:2", "11:3", "11:4", "11:5", "11:6", "11:7", "11:8", "11:11", "11:12", "11:13"],
    intro: {
      zh: "「這二人有權柄，在他們傳道的日子叫天閉塞不下雨；又有權柄叫水變為血。」（11:6）兩個見證人是誰，有許多不同看法：摩西與以利亞、以諾與以利亞、彼得與保羅、兩個教會，或象徵整個教會的見證（兩是法律所需的最低見證人數）。「大城」（11:8，「按著靈意叫所多瑪，又叫埃及，就是他們的主釘十字架之處」）可指耶路撒冷，或象徵一切敵對神的城市。1260 天、四十二個月、「一載二載半載」（12:14）是同一段時間的不同說法。",
      en: "“These have the power to shut the sky, that it might not rain during the days of their prophecy. They have power over the waters, to turn them into blood” (11:6). Who the two witnesses are is read many ways: Moses and Elijah, Enoch and Elijah, Peter and Paul, two churches, or the witness of the whole church (two being the legal minimum for testimony). “The great city” (11:8, “spiritually called Sodom and Egypt, where also their Lord was crucified”) may be Jerusalem or any city hostile to God. 1,260 days, forty-two months and “a time, times and half a time” (12:14) are different ways to name the same period."
    },
    tip: {
      zh: "兩個見證人是摩西與以利亞、以諾與以利亞、兩個教會，或整個教會的見證，有許多不同看法；「大城」可指耶路撒冷，或象徵一切敵對神的城市。",
      en: "The two witnesses as Moses and Elijah, Enoch and Elijah, two churches or the whole church’s witness are read many ways; “the great city” may be Jerusalem or any city hostile to God."
    },
    related: ["kingdom_of_our_lord", "little_scroll_sweet_and_bitter", "beasts_from_sea_and_earth", "souls_under_the_altar"]
  },

  // ── 017 ──────────────────────────────────────────────────────────────────
  {
    id: "kingdom_of_our_lord", book: "revelation", no: 17, kind: "heavenly", type: "heaven", rarity: 4,
    zh: "世上的國成了主的國", en: "The Kingdom of Our Lord",
    tag: { zh: "他要作王，直到永永遠遠", en: "He Will Reign Forever and Ever" },
    role: { zh: "第七號（11:15-19）", en: "The seventh trumpet (11:15–19)" },
    ch: [11],
    passages: ["11:15-19"],
    moves: [
      { zh: "成了我主和主基督的國", en: "The Kingdom of Our Lord and His Christ", ref: "11:15",
        dzh: "世上的國成了我主和主基督的國；他要作王，直到永永遠遠。",
        den: "The kingdom of the world has become the Kingdom of our Lord, and of his Christ. He will reign forever and ever!" },
      { zh: "你執掌大權作王了", en: "You Have Taken Your Great Power", ref: "11:17",
        dzh: "昔在、今在的主神─全能者啊，我們感謝你！因你執掌大權作王了。",
        den: "We give you thanks, Lord God, the Almighty, the one who is and who was; because you have taken your great power, and reigned." }
    ],
    traits: [
      { k: "strength", zh: "第七號不是災難，而是宣告（11:15）", en: "The seventh trumpet is not a plague but a proclamation (11:15)" },
      { k: "weakness", zh: "「外邦發怒」，審判的時候到了（11:18）", en: "“The nations were angry,” and the time for judgment has come (11:18)" }
    ],
    lesson: {
      zh: "前六號都有災難，第七號卻是天上的大聲音：「世上的國成了我主和主基督的國；他要作王，直到永永遠遠」（11:15）。二十四位長老敬拜，稱主神是「昔在、今在」，而不是「以後永在」（11:17），因為他已經來到。外邦發怒，神的忿怒也到了；審判死人、賞賜僕人與聖徒的時候到了（11:18）。然後天上的殿開了，約櫃顯現（11:19），這是神對立約的信實。這一節也是後面各章的預告：以下是這個宣告如何實現的細節。",
      en: "The first six trumpets each bring disaster, but the seventh is a great voice in heaven: “The kingdom of the world has become the Kingdom of our Lord, and of his Christ. He will reign forever and ever!” (11:15). The twenty-four elders worship, calling the Lord God the one “who is and who was,” no longer “who is to come” (11:17), because he has come. The nations were angry, and God’s wrath has come; the time for judging the dead and rewarding servants and saints has come (11:18). Then the temple in heaven opens and the ark appears (11:19), God’s covenant faithfulness. The verse also previews the chapters to come: what follows is the detail of how this announcement is fulfilled."
    },
    quote: { ref: "11:15",
      zh: "世上的國成了我主和主基督的國；他要作王，直到永永遠遠",
      en: "The kingdom of the world has become the Kingdom of our Lord, and of his Christ. He will reign forever and ever" },
    keyVerses: ["11:15", "11:16", "11:17", "11:18", "11:19"],
    intro: {
      zh: "「第七位天使吹號，天上就有大聲音說：世上的國成了我主和主基督的國；他要作王，直到永永遠遠。」（11:15）這段是歌劇式的高潮，也是韓德爾《彌賽亞》的《哈利路亞》歌詞的來源之一。「國成了」是已經發生，還是預先宣告將要發生，有不同看法。11:17 沒有「以後永在」，原文版本如此（也見於 16:5），一般解釋為神已經來到。",
      en: "“The seventh angel sounded, and great voices in heaven followed, saying, ‘The kingdom of the world has become the Kingdom of our Lord, and of his Christ. He will reign forever and ever!’” (11:15). This is the opera-like climax and one source of the words of Handel’s “Hallelujah” chorus in Messiah. Whether “has become” is already done or an announcement in advance is read differently. 11:17 lacks “who is to come” (as does 16:5), generally explained as God having already come."
    },
    tip: {
      zh: "這段是韓德爾《彌賽亞》《哈利路亞》歌詞的來源之一；「國成了」是已經發生，還是預先宣告，有不同看法；11:17 沒有「以後永在」，一般解釋為神已經來到。",
      en: "This is one source for the words of Handel’s “Hallelujah” chorus; whether “has become” is already done or announced in advance is read differently; 11:17 lacks “who is to come,” generally explained as God having already come."
    },
    related: ["throne_in_heaven", "the_two_witnesses", "silence_and_the_seven_trumpets", "new_heaven_and_new_earth"]
  },

  // ── 018 ──────────────────────────────────────────────────────────────────
  {
    id: "woman_clothed_with_the_sun", book: "revelation", no: 18, kind: "other", type: "vision", rarity: 5,
    zh: "婦人、龍與天上的爭戰", en: "The Woman, the Dragon and War in Heaven",
    tag: { zh: "弟兄勝過牠，是因羔羊的血", en: "They Overcame Him Because of the Lamb’s Blood" },
    role: { zh: "身披日頭的婦人與大紅龍（12:1-17）", en: "The woman clothed with the sun and the great red dragon (12:1–17)" },
    ch: [12],
    passages: ["12:1-17"],
    moves: [
      { zh: "米迦勒與龍爭戰", en: "Michael Fights the Dragon", ref: "12:7-9",
        dzh: "米迦勒同他的使者與龍爭戰……大龍就是那古蛇，名叫魔鬼，又叫撒但。",
        den: "Michael and his angels made war on the dragon… The great dragon was thrown down, the old serpent, he who is called the devil and Satan" },
      { zh: "守神誡命、為耶穌作見證的", en: "Who Keep God’s Commandments and Hold Jesus’ Testimony", ref: "12:17",
        dzh: "龍向婦人發怒，去與她其餘的兒女爭戰，這兒女就是那守神誡命、為耶穌作見證的。",
        den: "The dragon grew angry with the woman, and went away to make war with the rest of her offspring, who keep God’s commandments and hold Jesus’ testimony." }
    ],
    traits: [
      { k: "strength", zh: "「他們雖至於死，也不愛惜性命」（12:11）", en: "“They didn’t love their life, even to death” (12:11)" },
      { k: "weakness", zh: "龍知道自己的時候不多，就氣忿忿地逼迫（12:12）", en: "The dragon knows his time is short and persecutes in fury (12:12)" }
    ],
    lesson: {
      zh: "這一章把整卷書的爭戰說清楚：一個身披日頭的婦人要生產，一條七頭十角的大紅龍站在她面前，要吞吃她的孩子；孩子被提到神那裡，婦人逃到曠野，在那裡被養活一千二百六十天（12:1-6）。天上有爭戰，米迦勒把龍摔在地上（12:7-9）。天上有聲音：「弟兄勝過牠，是因羔羊的血和自己所見證的道。他們雖至於死，也不愛惜性命」（12:11）。失敗的龍把怒氣發在地上，逼迫婦人其餘的兒女（12:13-17）。得勝的方式，不是比龍更強，而是羔羊的血、見證，以及不愛惜性命。",
      en: "This chapter clarifies the book’s conflict: a woman clothed with the sun is about to give birth, a seven-headed ten-horned red dragon stands before her to devour her child; the child is caught up to God, the woman flees to the wilderness where she is nourished 1,260 days (12:1–6). There is war in heaven; Michael throws the dragon down to earth (12:7–9). A voice in heaven: “They overcame him because of the Lamb’s blood, and because of the word of their testimony. They didn’t love their life, even to death” (12:11). The defeated dragon turns his anger on earth, persecuting the rest of the woman’s children (12:13–17). Victory is not by being stronger than the dragon but by the Lamb’s blood, testimony and not loving one’s life."
    },
    quote: { ref: "12:11",
      zh: "弟兄勝過牠，是因羔羊的血和自己所見證的道",
      en: "They overcame him because of the Lamb’s blood, and because of the word of their testimony" },
    keyVerses: ["12:1", "12:3", "12:5", "12:7", "12:9", "12:10", "12:11", "12:12", "12:14", "12:17"],
    intro: {
      zh: "「天上現出大異象來：有一個婦人身披日頭，腳踏月亮，頭戴十二星的冠冕。」（12:1）婦人是誰，有不同讀法：以色列、教會、馬利亞，或三者的結合；男孩是基督（12:5 與詩篇 2 篇相連）；龍是撒但（12:9）。這場天上的爭戰何時發生（基督升天之時、末世、或象徵整個歷史），也有不同看法。米迦勒也見於但以理書 10、12 章與猶大書 9 節。",
      en: "“A great sign was seen in heaven: a woman clothed with the sun, and the moon under her feet, and on her head a crown of twelve stars” (12:1). Who the woman is is read differently: Israel, the church, Mary, or a combination; the male child is Christ (12:5, linked with Psalm 2); the dragon is Satan (12:9). When the war in heaven takes place (at Christ’s ascension, at the end, or symbolically across history) is also read differently. Michael also appears in Daniel 10 and 12 and Jude 9."
    },
    tip: {
      zh: "婦人是以色列、教會、馬利亞，或三者的結合，有不同讀法；男孩是基督，龍是撒但；這場天上的爭戰何時發生，也有不同看法。",
      en: "The woman as Israel, the church, Mary or a combination is read differently; the male child is Christ and the dragon Satan; when the war in heaven takes place is also read differently."
    },
    related: ["the_lamb_who_was_slain", "beasts_from_sea_and_earth", "souls_under_the_altar", "thousand_years"]
  },

  // ── 019 ──────────────────────────────────────────────────────────────────
  {
    id: "beasts_from_sea_and_earth", book: "revelation", no: 19, kind: "other", type: "beast", rarity: 4,
    zh: "從海中與從地中上來的獸", en: "The Beasts from the Sea and the Earth",
    tag: { zh: "聖徒的忍耐和信心就是在此", en: "Here Is the Endurance and the Faith of the Saints" },
    role: { zh: "龍的兩個同夥（13:1-18）", en: "The dragon’s two allies (13:1–18)" },
    ch: [13],
    passages: ["13:1-10", "13:11-18"],
    moves: [
      { zh: "凡住在地上的都要拜牠", en: "All Who Dwell on the Earth Will Worship It", ref: "13:8",
        dzh: "凡住在地上、名字從創世以來沒有記在被殺之羔羊生命冊上的人，都要拜牠。",
        den: "All who dwell on the earth will worship him, everyone whose name has not been written from the foundation of the world in the book of life of the Lamb" },
      { zh: "獸的數目", en: "The Number of the Beast", ref: "13:18",
        dzh: "在這裡有智慧：凡有聰明的，可以算計獸的數目；因為這是人的數目，它的數目是六百六十六。",
        den: "Here is wisdom. He who has understanding, let him calculate the number of the beast, for it is the number of a man. His number is six hundred sixty-six." }
    ],
    traits: [
      { k: "strength", zh: "牠的權柄是「賜給」的，只有四十二個月（13:5）", en: "Its authority is “given” and lasts only forty-two months (13:5)" },
      { k: "weakness", zh: "牠與聖徒爭戰，並且得勝（13:7）", en: "It makes war with the saints and overcomes them (13:7)" }
    ],
    lesson: {
      zh: "龍把自己的能力、座位與大權柄給了從海中上來的獸：十角七頭，像豹、熊、獅子，並有褻瀆的名號（13:1-2）；人人都希奇跟從牠，說：「誰能比這獸？」（13:4）牠任意而行四十二個月，向神說褻瀆的話，與聖徒爭戰。第二個獸從地中上來，像羊羔，說話卻像龍，叫人拜第一個獸、作獸像、受印記，沒有印記就不得做買賣（13:11-17）。這一章一再說「賜給牠」，牠的權柄是被限制的；對信徒的呼籲不是反擊，而是「聖徒的忍耐和信心就是在此」（13:10）。",
      en: "The dragon gives his power, throne and great authority to the beast from the sea: ten horns and seven heads, like a leopard, bear and lion, with blasphemous names (13:1–2); everyone marvels and follows, saying, “Who is like the beast?” (13:4). It acts for forty-two months, blasphemes God and makes war with the saints. A second beast rises from the earth, like a lamb but speaking like a dragon, making people worship the first beast, make an image, and receive a mark, without which no one may buy or sell (13:11–17). The chapter keeps saying “was given to it”: its authority is limited; the call to believers is not retaliation but “here is the endurance and the faith of the saints” (13:10)."
    },
    quote: { ref: "13:10",
      zh: "聖徒的忍耐和信心就是在此",
      en: "Here is the endurance and the faith of the saints" },
    keyVerses: ["13:1", "13:2", "13:4", "13:5", "13:7", "13:8", "13:10", "13:11", "13:15", "13:16", "13:17", "13:18"],
    intro: {
      zh: "「在這裡有智慧：凡有聰明的，可以算計獸的數目；因為這是人的數目，它的數目是六百六十六。」（13:18）六百六十六有一個常見的解法：用希伯來字母算，「凱撒尼祿」的數值是 666（有些抄本作 616，與他的另一種拼法相合）；也有人認為它象徵不完全（比七差一）。第一個獸被讀為羅馬帝國、皇帝，或末世的敵基督；第二個獸被讀為帝王崇拜的祭司、假先知，或某種末世勢力。獸的「印記」是字面的記號，或象徵屬於獸的歸順，也有不同看法。",
      en: "“Here is wisdom. He who has understanding, let him calculate the number of the beast, for it is the number of a man. His number is six hundred sixty-six” (13:18). A common solution: counted in Hebrew letters, “Nero Caesar” totals 666 (some manuscripts read 616, which fits another spelling of his name); others think it symbolizes incompleteness (one short of seven). The first beast is read as the Roman empire, an emperor, or the end-time Antichrist; the second as the priesthood of emperor worship, a false prophet, or some end-time power. The “mark” as a literal sign or symbolic allegiance to the beast is also read differently."
    },
    tip: {
      zh: "666 的常見解法是「凱撒尼祿」（有些抄本作 616），也有人讀為象徵；兩個獸是羅馬帝國與帝王崇拜的祭司，或末世的敵基督與假先知；獸的「印記」是字面的記號，或象徵歸順，有不同看法。",
      en: "666 is commonly solved as “Nero Caesar” (some manuscripts read 616), though some read it symbolically; the two beasts as Rome and its imperial priesthood or the end-time Antichrist and false prophet; the “mark” as a literal sign or symbolic allegiance is read differently."
    },
    related: ["woman_clothed_with_the_sun", "woman_on_the_beast", "firstfruits_and_the_harvest", "the_two_witnesses"]
  },

  // ── 020 ──────────────────────────────────────────────────────────────────
  {
    id: "firstfruits_and_the_harvest", book: "revelation", no: 20, kind: "other", type: "harvest", rarity: 3,
    zh: "初熟的果子與地上的收割", en: "Firstfruits and the Harvest of the Earth",
    tag: { zh: "在主裡面而死的人有福了", en: "Blessed Are the Dead Who Die in the Lord" },
    role: { zh: "羔羊與十四萬四千人；三位天使；收割（14:1-20）", en: "The Lamb and the 144,000; three angels; the harvest (14:1–20)" },
    ch: [14],
    passages: ["14:1-5", "14:6-20"],
    moves: [
      { zh: "羔羊站在錫安山", en: "The Lamb on Mount Zion", ref: "14:1",
        dzh: "羔羊站在錫安山，同他又有十四萬四千人，都有他的名和他父的名寫在額上。",
        den: "the Lamb standing on Mount Zion, and with him a number, one hundred forty-four thousand, having his name, and the name of his Father, written on their foreheads." },
      { zh: "在主裡面而死的人有福了", en: "Blessed Are the Dead in the Lord", ref: "14:13",
        dzh: "你要寫下：從今以後，在主裡面而死的人有福了！",
        den: "Write, ‘Blessed are the dead who die in the Lord from now on.’" }
    ],
    traits: [
      { k: "strength", zh: "「他們的行為隨著他們」（14:13）", en: "“Their works follow with them” (14:13)" },
      { k: "weakness", zh: "收割的圖像包含審判（14:17-20）", en: "The harvest imagery includes judgment (14:17–20)" }
    ],
    lesson: {
      zh: "第 13 章獸的印記之後，第 14 章是另一個印記：羔羊的名和父的名，寫在十四萬四千人的額上（14:1）。他們唱「新歌」，是「初熟的果子歸與神和羔羊」（14:3-4）。三位天使接連宣告：永遠的福音傳給各國各族（14:6-7）、巴比倫傾倒了（14:8）、拜獸的要受神忿怒的酒（14:9-11）。中間有一句安慰：「聖徒的忍耐就在此」（14:12），與「從今以後，在主裡面而死的人有福了！……他們息了自己的勞苦，做工的果效也隨著他們」（14:13）。最後是地上的收割：莊稼與葡萄（14:14-20）。",
      en: "After the beast’s mark in ch. 13, ch. 14 gives a different mark: the Lamb’s name and the Father’s name on the foreheads of the 144,000 (14:1). They sing a “new song” and are “firstfruits to God and to the Lamb” (14:3–4). Three angels announce in turn: the eternal gospel to every nation (14:6–7), Babylon is fallen (14:8), and those who worship the beast will drink God’s wine of wrath (14:9–11). In the middle is a comfort: “here is the perseverance of the saints” (14:12) and “Blessed are the dead who die in the Lord from now on … they may rest from their labors; for their works follow with them” (14:13). The chapter ends with the harvest of the earth: grain and grapes (14:14–20)."
    },
    quote: { ref: "14:13",
      zh: "從今以後，在主裡面而死的人有福了",
      en: "Blessed are the dead who die in the Lord from now on" },
    keyVerses: ["14:1", "14:3", "14:4", "14:6", "14:7", "14:8", "14:12", "14:13", "14:14", "14:15", "14:19"],
    intro: {
      zh: "「這些人未曾沾染婦女，他們原是童身。羔羊無論往哪裡去，他們都跟隨他。」（14:4）「未曾沾染婦女」是字面（獨身的男子），還是象徵（沒有與偶像拜、與巴比倫行淫），後者在先知傳統中更為常見。14:14-20 的兩次收割，是一個（對信徒與罪人的審判）或兩個（先是對義人的收割，後是對惡人的審判），有不同讀法。「酒醡踹在城外，血高到馬的嚼環」是審判的象徵，不是字面的描述。",
      en: "“These are those who were not defiled with women, for they are virgins. These are those who follow the Lamb wherever he goes” (14:4). “Not defiled with women” as literal (celibate men) or symbolic (not committing idolatry and adultery with Babylon), the latter more common in prophetic tradition. The two harvests of 14:14–20 as one (judgment of believers and sinners) or two (first of the righteous, then judgment of the wicked) are read differently. “The winepress was trodden outside the city, blood to the horses’ bridles” is a symbol of judgment, not a literal description."
    },
    tip: {
      zh: "「未曾沾染婦女」是字面（獨身的男子），還是象徵（沒有與偶像拜、與巴比倫行淫），後者在先知傳統中更為常見；14:14-20 的兩次收割，是一個或兩個，有不同讀法。",
      en: "“Not defiled with women” as literal (celibate men) or symbolic (no idolatry and adultery with Babylon) the latter being more common in prophetic tradition; the two harvests of 14:14–20 as one or two are read differently."
    },
    related: ["sealed_and_the_great_multitude", "beasts_from_sea_and_earth", "babylon_is_fallen", "souls_under_the_altar"]
  },

  // ── 021 ──────────────────────────────────────────────────────────────────
  {
    id: "seven_bowls_and_the_song_of_moses", book: "revelation", no: 21, kind: "other", type: "power", rarity: 3,
    zh: "摩西的歌與七碗之災", en: "The Song of Moses and the Seven Bowls",
    tag: { zh: "主啊，誰敢不敬畏你？", en: "Who Wouldn’t Fear You, Lord?" },
    role: { zh: "七位天使與七個金碗（15:1–16:21）", en: "Seven angels with seven golden bowls (15:1–16:21)" },
    ch: [15, 16],
    passages: ["15:1-8", "16:1-21"],
    moves: [
      { zh: "摩西的歌和羔羊的歌", en: "The Song of Moses and of the Lamb", ref: "15:3",
        dzh: "你的作為大哉！奇哉！萬世之王啊，你的道途義哉！誠哉！",
        den: "Great and marvelous are your works, Lord God, the Almighty! Righteous and true are your ways, you King of the nations." },
      { zh: "我來像賊一樣", en: "I Come Like a Thief", ref: "16:15",
        dzh: "看哪，我來像賊一樣。那警醒、看守衣服、免得赤身而行、叫人見他羞恥的有福了！",
        den: "Behold, I come like a thief. Blessed is he who watches, and keeps his clothes, so that he doesn’t walk naked, and they see his shame." }
    ],
    traits: [
      { k: "strength", zh: "勝了獸的人，站在玻璃海上唱歌（15:2-3）", en: "Those who overcame the beast stand by the sea of glass and sing (15:2–3)" },
      { k: "weakness", zh: "三次記載人受災後仍不悔改（16:9、11、21）", en: "Three times people, struck by plagues, still do not repent (16:9, 11, 21)" }
    ],
    lesson: {
      zh: "七碗之災之前，先是一首歌：勝了獸的人站在玻璃海上，拿著神的琴，唱「摩西的歌和羔羊的歌」（15:2-3），出埃及的救贖，與羔羊的救贖，連在一起。然後七位天使把「盛神大怒的七碗」倒下：瘡、海變血、水變血、日頭烤人、黑暗、幼發拉底河乾了、空中的地震與大雹（16:1-21）。這些與出埃及記的十災相似。其中夾著一句警醒：「看哪，我來像賊一樣」（16:15）；第六碗聚集眾王在「哈米吉多頓」（16:16）；第七碗倒下，聲音說：「成了！」（16:17）。",
      en: "Before the bowls comes a song: those who overcame the beast stand by the sea of glass with harps of God, singing “the song of Moses … and the song of the Lamb” (15:2–3), joining the exodus rescue and the Lamb’s rescue. Then seven angels pour out “the seven bowls of the wrath of God”: sores, sea turned to blood, rivers to blood, the sun scorching, darkness, the Euphrates dried up, and an earthquake and great hail (16:1–21), resembling Egypt’s plagues. In the middle is a call to be alert: “Behold, I come like a thief” (16:15); the sixth bowl gathers kings at “Megiddo” (16:16); at the seventh a voice says, “It is done!” (16:17)."
    },
    quote: { ref: "15:4",
      zh: "主啊，誰敢不敬畏你，不將榮耀歸與你的名呢？因為獨有你是聖的",
      en: "Who wouldn’t fear you, Lord, and glorify your name? For you only are holy" },
    keyVerses: ["15:1", "15:2", "15:3", "15:4", "16:1", "16:5", "16:9", "16:12", "16:15", "16:16", "16:17", "16:21"],
    intro: {
      zh: "「他們唱神僕人摩西的歌和羔羊的歌。」（15:3）「哈米吉多頓」（16:16）是「米吉多山」（Har Megiddo），米吉多是古代以色列北方的戰場；經文只說眾王聚集在那裡，並沒有描寫戰爭（19:19 才提到爭戰），它是字面的戰場或象徵一切反抗神的最終對抗，有不同看法。七碗與七號的相似（地、海、水、日月星），是同一事件的重述、或接續，也有不同讀法。",
      en: "“They sang the song of Moses, the servant of God, and the song of the Lamb” (15:3). “Armageddon” (16:16) is “Mount Megiddo” (Har Megiddo), an ancient battlefield in northern Israel; the text only says the kings gather there and describes no battle (fighting is mentioned in 19:19), and whether it is a literal battlefield or a symbol of the final confrontation of all resistance to God is read differently. The similarity between bowls and trumpets (earth, sea, waters, heavenly lights) as a retelling or a sequel is also read differently."
    },
    tip: {
      zh: "「哈米吉多頓」是「米吉多山」，經文只說眾王聚集在那裡，沒有描寫戰爭；它是字面的戰場或象徵最終的對抗，有不同看法；七碗與七號的相似是重述或接續，也有不同讀法。",
      en: "“Armageddon” is “Mount Megiddo”; the text only says the kings gather there and describes no battle, and whether it is a literal battlefield or a symbol of the final confrontation is read differently; the bowls’ likeness to the trumpets as retelling or sequel is also read differently."
    },
    related: ["silence_and_the_seven_trumpets", "woman_on_the_beast", "firstfruits_and_the_harvest", "rider_on_the_white_horse"]
  },

  // ── 022 ──────────────────────────────────────────────────────────────────
  {
    id: "woman_on_the_beast", book: "revelation", no: 22, kind: "other", type: "scheme", rarity: 3,
    zh: "騎在獸上的女人", en: "The Woman on the Beast",
    tag: { zh: "羔羊是萬主之主、萬王之王", en: "He Is Lord of Lords and King of Kings" },
    role: { zh: "大巴比倫（17:1-18）", en: "Babylon the Great (17:1–18)" },
    ch: [17],
    passages: ["17:1-18"],
    moves: [
      { zh: "奧祕哉！大巴比倫", en: "Mystery, Babylon the Great", ref: "17:5",
        dzh: "奧祕哉！大巴比倫，作世上的淫婦和一切可憎之物的母。",
        den: "MYSTERY, BABYLON THE GREAT, THE MOTHER OF THE PROSTITUTES AND OF THE ABOMINATIONS OF THE EARTH." },
      { zh: "羔羊必勝過他們", en: "The Lamb Will Overcome Them", ref: "17:14",
        dzh: "羔羊是萬主之主、萬王之王；同著羔羊的，就是蒙召、被選、有忠心的。",
        den: "he is Lord of lords, and King of kings, and those who are with him are called chosen and faithful." }
    ],
    traits: [
      { k: "strength", zh: "穿紫色和朱紅色，用金子、寶石、珍珠為妝飾（17:4）", en: "Dressed in purple and scarlet, adorned with gold, jewels and pearls (17:4)" },
      { k: "weakness", zh: "「喝醉了聖徒的血」（17:6）", en: "“Drunken with the blood of the saints” (17:6)" }
    ],
    lesson: {
      zh: "天使帶約翰到曠野，看見一個女人騎在朱紅色的獸上，穿紫色朱紅色的衣服，手拿金杯，杯中盛滿了可憎之物（17:3-4）。她的名字寫在額上：「奧祕哉！大巴比倫」（17:5）。她喝醉了聖徒的血（17:6）。天使解釋：七頭是七座山，也是七位王；十角是十王，他們與羔羊爭戰，「羔羊必勝過他們，因為羔羊是萬主之主、萬王之王」（17:9-14）。最後，這些王恨這淫婦，要毀滅她（17:16）。她是「管轄地上眾王的大城」（17:18）。這幅圖畫有意讓第一世紀的讀者想到羅馬，但也不限於一個城市。",
      en: "The angel takes John to a wilderness where he sees a woman sitting on a scarlet beast, dressed in purple and scarlet, holding a golden cup full of abominations (17:3–4). On her forehead is written: “MYSTERY, BABYLON THE GREAT” (17:5). She is drunk with the blood of the saints (17:6). The angel explains: the seven heads are seven mountains and also seven kings; the ten horns are ten kings who make war with the Lamb, and “the Lamb will overcome them, for he is Lord of lords, and King of kings” (17:9–14). In the end, these kings hate the prostitute and destroy her (17:16). She is “the great city, which reigns over the kings of the earth” (17:18). The picture is meant to evoke Rome for first-century readers, but is not limited to one city."
    },
    quote: { ref: "17:14",
      zh: "羔羊必勝過他們，因為羔羊是萬主之主、萬王之王",
      en: "the Lamb will overcome them, for he is Lord of lords, and King of kings" },
    keyVerses: ["17:1", "17:3", "17:4", "17:5", "17:6", "17:8", "17:9", "17:10", "17:12", "17:14", "17:15", "17:16", "17:18"],
    intro: {
      zh: "「在她額上有名寫著說：『奧祕哉！大巴比倫，作世上的淫婦和一切可憎之物的母。』」（17:5）「七座山」（17:9）通常被連到羅馬的七座山丘；「七位王」（17:10）是羅馬的皇帝，還是象徵，皇帝的名單怎麼算，各說不一。「巴比倫」在彼得前書 5:13 也是羅馬的別名。把這個女人與某個現代的城市、國家或組織等同，是經文沒有給出的。",
      en: "“And on her forehead a name was written, ‘MYSTERY, BABYLON THE GREAT, THE MOTHER OF THE PROSTITUTES AND OF THE ABOMINATIONS OF THE EARTH’” (17:5). The “seven mountains” (17:9) are usually linked with Rome’s seven hills; whether the “seven kings” (17:10) are Roman emperors or symbolic, and how to count the emperors, are read differently. “Babylon” is also a nickname for Rome in 1 Peter 5:13. Identifying the woman with a particular modern city, nation or organization is something the text does not give."
    },
    tip: {
      zh: "「七座山」通常被連到羅馬的七座山丘；「七位王」是羅馬的皇帝或象徵，各說不一；「巴比倫」在彼得前書 5:13 也是羅馬的別名；經文沒有把她與某個現代的城市或組織等同。",
      en: "The “seven mountains” are usually linked with Rome’s seven hills; the “seven kings” as Roman emperors or symbolic are read differently; “Babylon” is also a name for Rome in 1 Peter 5:13; the text does not identify her with a modern city or organization."
    },
    related: ["babylon_is_fallen", "beasts_from_sea_and_earth", "seven_bowls_and_the_song_of_moses", "rider_on_the_white_horse"]
  },

  // ── 023 ──────────────────────────────────────────────────────────────────
  {
    id: "babylon_is_fallen", book: "revelation", no: 23, kind: "other", type: "scheme", rarity: 4,
    zh: "巴比倫傾倒了", en: "Babylon Is Fallen",
    tag: { zh: "我的民哪，你們要從那城出來", en: "Come Out of Her, My People" },
    role: { zh: "哀歌與歡呼（18:1-24）", en: "Laments and rejoicing (18:1–24)" },
    ch: [18],
    passages: ["18:1-24"],
    moves: [
      { zh: "傾倒了！傾倒了！", en: "Fallen, Fallen Is Babylon", ref: "18:2",
        dzh: "巴比倫大城傾倒了！傾倒了！成了鬼魔的住處。",
        den: "Fallen, fallen is Babylon the great, and she has become a habitation of demons" },
      { zh: "天哪，你們要因她歡喜", en: "Rejoice over Her, O Heaven", ref: "18:20",
        dzh: "天哪，眾聖徒、眾使徒、眾先知啊，你們都要因她歡喜，因為神已經在她身上伸了你們的冤。",
        den: "Rejoice over her, O heaven, you saints, apostles, and prophets; for God has judged your judgment on her." }
    ],
    traits: [
      { k: "strength", zh: "神的民被呼召「出來」，免得同受災殃（18:4）", en: "God’s people are called to “come out” and not share her plagues (18:4)" },
      { k: "weakness", zh: "她的貨物單上，也有「奴僕、人口」（18:13）", en: "Her cargo list includes “slaves and human lives” (18:13)" }
    ],
    lesson: {
      zh: "第 18 章是一首哀歌，也是一個控告。天使喊：「巴比倫大城傾倒了！傾倒了！」（18:2）。天上有聲音：「我的民哪，你們要從那城出來，免得與她一同有罪，受她所受的災殃」（18:4）。控告的內容包括奢華、傲慢（「我坐了皇后的位」，18:7）、與列國行淫。地上的君王、客商、船主為她哭泣，因為生意沒有了；而她的貨物清單從金、銀、香料到「奴僕、人口」（18:12-13），商業與人口買賣也被放進了審判。同一個場景裡，天上卻說：「天哪……你們都要因她歡喜」（18:20）。一塊大磨石被扔進海裡，音樂、手藝、燈光、婚禮的聲音都不再有（18:21-23）。",
      en: "Chapter 18 is a lament and an indictment. The angel cries, “Fallen, fallen is Babylon the great!” (18:2). A voice from heaven: “Come out of her, my people, that you have no participation in her sins, and that you don’t receive of her plagues” (18:4). The accusations include luxury, arrogance (“I sit a queen,” 18:7) and committing adultery with the nations. Kings, merchants and shipmasters weep for her because the trade is gone; her cargo list runs from gold, silver and spices to “slaves and human lives” (18:12–13), so commerce and the trade in human beings are brought into judgment. In the same scene heaven says, “Rejoice over her, O heaven” (18:20). A great millstone is thrown into the sea; the sounds of music, craftsmen, lamplight and wedding are heard no more (18:21–23)."
    },
    quote: { ref: "18:4",
      zh: "我的民哪，你們要從那城出來，免得與她一同有罪，受她所受的災殃",
      en: "Come out of her, my people, that you have no participation in her sins" },
    keyVerses: ["18:1", "18:2", "18:3", "18:4", "18:5", "18:7", "18:8", "18:11", "18:13", "18:20", "18:21", "18:23", "18:24"],
    intro: {
      zh: "「我又聽見從天上有聲音說：我的民哪，你們要從那城出來，免得與她一同有罪，受她所受的災殃。」（18:4）這一章大量取自先知對巴比倫、推羅的審判（以賽亞書 13；以西結書 26-27）。「出來」是地理上的離開，還是倫理上不參與，各傳統不同讀法。18:24 說「地上一切被殺之人的血，都在這城裡看見了」，是對這個權勢整體的控告。",
      en: "“I heard another voice from heaven, saying, ‘Come out of her, my people, that you have no participation in her sins, and that you don’t receive of her plagues’” (18:4). The chapter draws heavily on the prophets’ judgments of Babylon and Tyre (Isaiah 13; Ezekiel 26–27). “Come out” as physically leaving or ethically not participating traditions read differently. 18:24 (“in her was found the blood of prophets and of saints, and of all who have been slain on the earth”) is an indictment of the whole power."
    },
    tip: {
      zh: "這一章大量取自先知對巴比倫、推羅的審判；「出來」是地理上的離開，還是倫理上不參與，各傳統不同讀法。",
      en: "The chapter draws heavily on the prophets’ judgments of Babylon and Tyre; “come out” as physically leaving or ethically not participating traditions read differently."
    },
    related: ["woman_on_the_beast", "marriage_supper_of_the_lamb", "firstfruits_and_the_harvest", "great_white_throne"]
  },

  // ── 024 ──────────────────────────────────────────────────────────────────
  {
    id: "marriage_supper_of_the_lamb", book: "revelation", no: 24, kind: "other", type: "love", rarity: 5,
    zh: "羔羊的婚筵", en: "The Marriage Supper of the Lamb",
    tag: { zh: "哈利路亞！主我們的神、全能者作王了", en: "Hallelujah! The Lord Our God, the Almighty, Reigns" },
    role: { zh: "天上的讚美與婚筵（19:1-10）", en: "Heaven’s praise and the wedding feast (19:1–10)" },
    ch: [19],
    passages: ["19:1-10"],
    moves: [
      { zh: "羔羊婚娶的時候到了", en: "The Marriage of the Lamb Has Come", ref: "19:7",
        dzh: "我們要歡喜快樂，將榮耀歸給他。因為，羔羊婚娶的時候到了；新婦也自己預備好了。",
        den: "Let us rejoice and be exceedingly glad, and let us give the glory to him. For the marriage of the Lamb has come, and his wife has made herself ready." },
      { zh: "聖徒所行的義", en: "The Righteous Acts of the Saints", ref: "19:8",
        dzh: "蒙恩得穿光明潔白的細麻衣。（這細麻衣就是聖徒所行的義。）",
        den: "It was given to her that she would array herself in bright, pure, fine linen: for the fine linen is the righteous acts of the saints." }
    ],
    traits: [
      { k: "strength", zh: "細麻衣是「蒙恩得穿」，是賜給她的（19:8）", en: "The fine linen is “given to her,” by grace (19:8)" },
      { k: "weakness", zh: "約翰俯伏要拜天使，被攔阻（19:10）", en: "John falls to worship the angel and is stopped (19:10)" }
    ],
    lesson: {
      zh: "巴比倫倒下之後，天上的群眾四次喊「哈利路亞」（19:1-6）：「主─我們的神、全能者作王了！」然後是一個轉折，從哀歌變成喜樂：「羔羊婚娶的時候到了；新婦也自己預備好了」（19:7）。新婦的衣服是細麻衣，「蒙恩得穿」，是賜給她的，也是「聖徒所行的義」（19:8）：恩典與行為在這幅圖畫裡沒有衝突。天使說：「你要寫上：凡被請赴羔羊之婚筵的有福了！」（19:9）與 17-18 章的盛宴（淫婦的酒杯）形成對比：一邊是被邀請的福氣，一邊是毀滅的城。",
      en: "After Babylon’s fall, the multitude in heaven cries “Hallelujah!” four times (19:1–6): “the Lord our God, the Almighty, reigns!” Then the mood turns from lament to joy: “the marriage of the Lamb has come, and his wife has made herself ready” (19:7). The bride’s garment is fine linen, “given to her,” and also “the righteous acts of the saints” (19:8): in this picture grace and deeds are not in conflict. The angel says, “Write, ‘Blessed are those who are invited to the marriage supper of the Lamb’” (19:9). It contrasts with the feast of the prostitute’s cup (chs. 17–18): on one side the blessing of invitation, on the other a city destroyed."
    },
    quote: { ref: "19:9",
      zh: "凡被請赴羔羊之婚筵的有福了",
      en: "Blessed are those who are invited to the marriage supper of the Lamb" },
    keyVerses: ["19:1", "19:2", "19:5", "19:6", "19:7", "19:8", "19:9", "19:10"],
    intro: {
      zh: "「我們要歡喜快樂，將榮耀歸給他。因為，羔羊婚娶的時候到了；新婦也自己預備好了。」（19:7）新婦是教會（以弗所書 5:25-32）；「羔羊的婚筵」是等著完成的盛宴。「哈利路亞」（Hallelujah）在新約只出現在這一章，是「讚美耶和華」的意思。19:10 約翰要拜天使，天使攔阻說「你要敬拜神」，「為耶穌作見證，就是預言的靈」，這句話幫助讀者理解全書的預言。",
      en: "“Let us rejoice and be exceedingly glad, and let us give the glory to him. For the marriage of the Lamb has come, and his wife has made herself ready” (19:7). The bride is the church (Ephesians 5:25–32); “the marriage supper of the Lamb” is the feast awaiting completion. “Hallelujah” (praise the LORD) appears in the New Testament only in this chapter. At 19:10 John falls to worship the angel and is told “worship God,” and “the testimony of Jesus is the Spirit of prophecy,” a line that helps readers understand the book’s prophecy."
    },
    tip: {
      zh: "新婦是教會（以弗所書 5:25-32）；「哈利路亞」在新約只出現在這一章；19:10「為耶穌作見證，就是預言的靈」，幫助讀者理解全書的預言。",
      en: "The bride is the church (Ephesians 5:25–32); “Hallelujah” appears in the New Testament only in this chapter; “the testimony of Jesus is the Spirit of prophecy” (19:10) helps readers understand the book’s prophecy."
    },
    related: ["the_lamb_who_was_slain", "babylon_is_fallen", "new_jerusalem_and_the_river_of_life", "come_lord_jesus"]
  },

  // ── 025 ──────────────────────────────────────────────────────────────────
  {
    id: "rider_on_the_white_horse", book: "revelation", no: 25, kind: "heavenly", type: "power", rarity: 5,
    zh: "騎白馬的", en: "The Rider on the White Horse",
    tag: { zh: "萬王之王，萬主之主", en: "King of Kings and Lord of Lords" },
    role: { zh: "誠信真實的審判者（19:11-21）", en: "The Faithful and True judge (19:11–21)" },
    ch: [19],
    passages: ["19:11-21"],
    moves: [
      { zh: "稱為誠信真實", en: "Faithful and True", ref: "19:11",
        dzh: "見天開了。有一匹白馬，騎在馬上的稱為誠信真實，他審判，爭戰，都按著公義。",
        den: "I saw the heaven opened, and behold, a white horse, and he who sat on it is called Faithful and True. In righteousness he judges and makes war." },
      { zh: "他的名稱為神之道", en: "His Name Is The Word of God", ref: "19:13",
        dzh: "他穿著濺了血的衣服；他的名稱為神之道。",
        den: "He is clothed in a garment sprinkled with blood. His name is called “The Word of God.”" }
    ],
    traits: [
      { k: "strength", zh: "武器是「口中出來的利劍」，不是手中的刀（19:15）", en: "His weapon is the sword “out of his mouth,” not one in his hand (19:15)" },
      { k: "identity", zh: "名稱為「誠信真實」「神之道」「萬王之王，萬主之主」（19:11、13、16）", en: "Named “Faithful and True,” “The Word of God,” “King of kings, and Lord of lords” (19:11, 13, 16)" }
    ],
    lesson: {
      zh: "天開了，一匹白馬，騎在馬上的稱為「誠信真實」，他「審判，爭戰，都按著公義」（19:11）。他的眼睛如火焰，頭上戴著許多冠冕，穿著濺了血的衣服；他的名稱為「神之道」，天上的眾軍騎著白馬，穿著潔白的細麻衣跟隨他（19:12-14）。有利劍從他口中出來，擊殺列國，他必用鐵杖轄管（19:15）。衣服與大腿上有名寫著：「萬王之王，萬主之主」（19:16）。經文寫到獸與假先知被擒拿、其餘的被劍殺了（19:19-21）。注意：武器是口中的劍，也就是「道」；他的衣服在戰爭之前已經濺了血。",
      en: "The heaven opens: a white horse, and the rider is called “Faithful and True,” who “in righteousness … judges and makes war” (19:11). His eyes are a flame of fire, on his head are many crowns, and he wears a robe sprinkled with blood; his name is “The Word of God,” and the armies of heaven follow on white horses in pure white linen (19:12–14). A sharp sword comes out of his mouth to strike the nations, and he will rule them with an iron rod (19:15). On his robe and thigh is written “KING OF KINGS, AND LORD OF LORDS” (19:16). The text records the beast and false prophet seized and the rest killed by the sword (19:19–21). Note: the weapon is the sword from his mouth, the “word”; and his robe is already stained with blood before the battle."
    },
    quote: { ref: "19:16",
      zh: "萬王之王，萬主之主",
      en: "KING OF KINGS, AND LORD OF LORDS" },
    keyVerses: ["19:11", "19:12", "19:13", "19:14", "19:15", "19:16", "19:19", "19:20", "19:21"],
    intro: {
      zh: "「我觀看，見天開了。有一匹白馬，騎在馬上的稱為誠信真實，他審判，爭戰，都按著公義。」（19:11）濺血的衣服是他自己的血（十字架）、或他仇敵的血（以賽亞書 63），有不同讀法。這場爭戰在經文中非常簡短（19:19-21），沒有描寫戰鬥，只描寫結果；與 16:16、20:8-9 的爭戰是同一場或不同的，也有不同看法。這位騎白馬的與 6:2 的騎士不同。",
      en: "“I saw the heaven opened, and behold, a white horse, and he who sat on it is called Faithful and True. In righteousness he judges and makes war” (19:11). The blood-sprinkled robe as his own blood (the cross) or his enemies’ blood (Isaiah 63) is read differently. The battle in the text is very brief (19:19–21), describing no fighting but only the result; whether it is the same as or different from the battles of 16:16 and 20:8–9 is also read differently. This rider is distinct from the rider of 6:2."
    },
    tip: {
      zh: "濺血的衣服是他自己的血或他仇敵的血，有不同讀法；這場爭戰在經文中非常簡短，沒有描寫戰鬥；這位騎白馬的與 6:2 的騎士不同。",
      en: "The blood-sprinkled robe as his own blood or his enemies’ is read differently; the battle is very brief in the text and describes no fighting; this rider is distinct from the rider of 6:2."
    },
    related: ["the_one_like_a_son_of_man", "the_lamb_who_was_slain", "thousand_years", "four_horsemen"]
  },

  // ── 026 ──────────────────────────────────────────────────────────────────
  {
    id: "thousand_years", book: "revelation", no: 26, kind: "other", type: "vision", rarity: 4,
    zh: "一千年", en: "The Thousand Years",
    tag: { zh: "與基督一同作王一千年", en: "They Will Reign with Him One Thousand Years" },
    role: { zh: "撒但被捆綁、頭一次復活（20:1-10）", en: "Satan bound; the first resurrection (20:1–10)" },
    ch: [20],
    passages: ["20:1-10"],
    moves: [
      { zh: "捆綁一千年", en: "Bound for a Thousand Years", ref: "20:2",
        dzh: "他捉住那龍，就是古蛇，又叫魔鬼，也叫撒但，把牠捆綁一千年。",
        den: "He seized the dragon, the old serpent, which is the devil and Satan, who deceives the whole inhabited earth, and bound him for a thousand years," },
      { zh: "審判的權柄賜給他們", en: "Thrones and Judgment Given to Them", ref: "20:4",
        dzh: "我又看見幾個寶座，也有坐在上面的，並有審判的權柄賜給他們。",
        den: "I saw thrones, and they sat on them, and judgment was given to them." }
    ],
    traits: [
      { k: "strength", zh: "「第二次的死在他們身上沒有權柄」（20:6）", en: "“The second death has no power” over them (20:6)" },
      { k: "weakness", zh: "撒但釋放後，仍迷惑列國（20:7-8）", en: "When released, Satan still deceives the nations (20:7–8)" }
    ],
    lesson: {
      zh: "一位天使捉住龍，把他捆綁一千年，扔在無底坑裡，使他不得再迷惑列國（20:1-3）。有寶座，坐在上面的有審判的權柄；那些為耶穌作見證、不拜獸的人「復活，與基督一同作王一千年」，這是「頭一次的復活」（20:4-6）。一千年完了，撒但被釋放，再迷惑列國，聚集歌革和瑪各爭戰，但有火從天降下，燒滅他們；魔鬼被扔在火湖裡（20:7-10）。這幾節是整卷書最有爭議的段落，因為「一千年」與「頭一次的復活」到底是甚麼，基督徒的讀法並不一致。",
      en: "An angel seizes the dragon, binds him for a thousand years and casts him into the abyss so he can deceive the nations no more (20:1–3). There are thrones, and those who sit on them are given authority to judge; those who testified for Jesus and did not worship the beast “lived and reigned with Christ one thousand years,” the “first resurrection” (20:4–6). When the thousand years end, Satan is released, deceives the nations again and gathers Gog and Magog for battle, but fire comes down from heaven and consumes them; the devil is thrown into the lake of fire (20:7–10). These verses are the most debated in the book, because what the “thousand years” and the “first resurrection” are is not read the same way by Christians."
    },
    quote: { ref: "20:6",
      zh: "在頭一次復活有分的有福了，聖潔了！第二次的死在他們身上沒有權柄",
      en: "Blessed and holy is he who has part in the first resurrection. Over these, the second death has no power" },
    keyVerses: ["20:1", "20:2", "20:3", "20:4", "20:5", "20:6", "20:7", "20:8", "20:9", "20:10"],
    intro: {
      zh: "「那一千年完了，撒但必從監牢裡被釋放。」（20:7）基督徒對「一千年」大致有三種讀法：前千禧年（基督再來後，字面的一千年和平國度）、後千禧年（教會的福音使世界漸漸改善，之後基督再來）、無千禧年（一千年是現今的教會時代，象徵性的）。「頭一次的復活」是身體的復活或屬靈的重生，也有不同讀法。這個問題上，認真的基督徒有不同結論，他們對基督再來與得勝的盼望則是共同的。",
      en: "“When the thousand years are finished, Satan will be freed from his prison” (20:7). Christians read the “thousand years” in roughly three ways: premillennial (a literal thousand-year kingdom after Christ’s return), postmillennial (the gospel gradually improves the world, after which Christ returns), and amillennial (the thousand years are the present church age, symbolically). The “first resurrection” as bodily resurrection or spiritual new birth is also read differently. Serious Christians reach different conclusions here, yet share the hope of Christ’s return and victory."
    },
    tip: {
      zh: "對「一千年」有前千禧年、後千禧年、無千禧年三種主要讀法；「頭一次的復活」是身體的復活或屬靈的重生，有不同讀法；認真的基督徒有不同結論，但對基督再來與得勝的盼望是共同的。",
      en: "The “thousand years” has three main readings: premillennial, postmillennial and amillennial; the “first resurrection” as bodily resurrection or spiritual new birth is read differently; serious Christians reach different conclusions yet share the hope of Christ’s return and victory."
    },
    related: ["rider_on_the_white_horse", "great_white_throne", "woman_clothed_with_the_sun", "souls_under_the_altar"]
  },

  // ── 027 ──────────────────────────────────────────────────────────────────
  {
    id: "great_white_throne", book: "revelation", no: 27, kind: "other", type: "vision", rarity: 4,
    zh: "白色大寶座", en: "The Great White Throne",
    tag: { zh: "名字沒記在生命冊上的", en: "Not Found Written in the Book of Life" },
    role: { zh: "最後的審判（20:11-15）", en: "The final judgment (20:11–15)" },
    ch: [20],
    passages: ["20:11-15"],
    moves: [
      { zh: "天地都逃避", en: "Earth and Heaven Fled", ref: "20:11",
        dzh: "我又看見一個白色的大寶座與坐在上面的；從他面前天地都逃避，再無可見之處了。",
        den: "I saw a great white throne, and him who sat on it, from whose face the earth and the heaven fled away." },
      { zh: "死亡與陰間被扔在火湖裡", en: "Death and Hades Thrown into the Lake of Fire", ref: "20:14",
        dzh: "死亡和陰間也被扔在火湖裡；這火湖就是第二次的死。",
        den: "Death and Hades were thrown into the lake of fire. This is the second death, the lake of fire." }
    ],
    traits: [
      { k: "strength", zh: "死亡本身也被扔在火湖裡（20:14）", en: "Death itself is thrown into the lake of fire (20:14)" },
      { k: "weakness", zh: "判決「憑著這些案卷所記載的」，照各人所行（20:12）", en: "Judged “out of the things which were written in the books, according to their works” (20:12)" }
    ],
    lesson: {
      zh: "最後的審判的圖像很簡單：一個白色的大寶座，坐在上面的，連天地都在他面前逃避（20:11）。死了的人無論大小都站在寶座前，案卷展開了，另有一卷展開，就是生命冊（20:12）。海交出其中的死人，死亡與陰間也交出死人；他們都照各人所行的受審判（20:13）。然後「死亡和陰間也被扔在火湖裡」（20:14）：死亡本身被審判了。若有人名字沒有記在生命冊上，就被扔在火湖裡（20:15）。書卷與生命冊並列，提醒讀者：行為被認真看待，但最終決定的是羔羊的生命冊。",
      en: "The picture of the final judgment is simple: a great white throne, and the one who sits on it, from whose face earth and heaven flee (20:11). The dead, great and small, stand before the throne; books are opened, and another book, the book of life (20:12). The sea gives up its dead, Death and Hades give up theirs; all are judged according to their works (20:13). Then “Death and Hades were thrown into the lake of fire” (20:14): death itself is judged. If anyone is not found written in the book of life, he is cast into the lake of fire (20:15). The books and the book of life stand side by side: deeds are taken seriously, but what finally decides is the Lamb’s book of life."
    },
    quote: { ref: "20:12",
      zh: "死了的人，無論大小，都站在寶座前",
      en: "I saw the dead, the great and the small, standing before the throne" },
    keyVerses: ["20:11", "20:12", "20:13", "20:14", "20:15"],
    intro: {
      zh: "「若有人名字沒記在生命冊上，他就被扔在火湖裡。」（20:15）這段經文引出的問題，基督徒的看法不一：火湖是永遠的有意識的刑罰（傳統看法）、毀滅（有條件永生論），或是淨化與最終的和好（普救論，少數看法）。「生命冊」（13:8；17:8；21:27）是羔羊的冊。這段話應當被嚴肅地讀，也應當帶著對受苦者的同情與謙卑去讀。",
      en: "“If anyone was not found written in the book of life, he was cast into the lake of fire” (20:15). Christians see the questions this passage raises differently: the lake of fire as everlasting conscious punishment (traditional view), destruction (conditional immortality), or purifying and final reconciliation (universalism, a minority view). The “book of life” (13:8; 17:8; 21:27) is the Lamb’s book. This passage should be read soberly, and with compassion and humility toward the suffering."
    },
    tip: {
      zh: "火湖是永遠的有意識的刑罰、毀滅（有條件永生論），或最終的和好（普救論，少數看法），基督徒的看法不一；「生命冊」是羔羊的冊；這段話應當帶著嚴肅與謙卑去讀。",
      en: "The lake of fire as everlasting conscious punishment, destruction (conditional immortality) or final reconciliation (universalism, a minority view) Christians see differently; the “book of life” is the Lamb’s book; this passage should be read soberly and humbly."
    },
    related: ["thousand_years", "new_heaven_and_new_earth", "babylon_is_fallen", "souls_under_the_altar"]
  },

  // ── 028 ──────────────────────────────────────────────────────────────────
  {
    id: "new_heaven_and_new_earth", book: "revelation", no: 28, kind: "other", type: "heaven", rarity: 5,
    zh: "新天新地", en: "A New Heaven and a New Earth",
    tag: { zh: "神要擦去他們一切的眼淚", en: "God Will Wipe Away Every Tear" },
    role: { zh: "神與人同住（21:1-8）", en: "God dwells with people (21:1–8)" },
    ch: [21],
    passages: ["21:1-8"],
    moves: [
      { zh: "神的帳幕在人間", en: "God’s Dwelling Is with People", ref: "21:3",
        dzh: "看哪，神的帳幕在人間。他要與人同住，他們要作他的子民。神要親自與他們同在，作他們的神。",
        den: "Behold, God’s dwelling is with people, and he will dwell with them, and they will be his people, and God himself will be with them as their God." },
      { zh: "我將一切都更新了", en: "I Am Making All Things New", ref: "21:5",
        dzh: "坐寶座的說：「看哪，我將一切都更新了！」",
        den: "Behold, I am making all things new." }
    ],
    traits: [
      { k: "strength", zh: "「不再有死亡，也不再有悲哀、哭號、疼痛」（21:4）", en: "“Death will be no more; neither will there be mourning, nor crying, nor pain” (21:4)" },
      { k: "weakness", zh: "21:8 對膽怯的、不信的等有嚴厲的警告", en: "21:8 gives a severe warning to the cowardly, unbelieving and others" }
    ],
    lesson: {
      zh: "全書的終點不是人上天，而是神降下來：「我又看見聖城新耶路撒冷由神那裡從天而降，預備好了，就如新婦妝飾整齊，等候丈夫」（21:2）。大聲音說：「看哪，神的帳幕在人間。他要與人同住」（21:3）。這是整本聖經一直盼望的應許（利未記 26:11-12；以西結書 37:27）。神要擦去眼淚；不再有死亡、悲哀、哭號、疼痛；「先前的事都過去了」（21:4）。坐寶座的說：「我將一切都更新了！」（21:5）；不是「造新的一切」，而是「更新一切」。口渴的人，可以白白喝生命泉的水（21:6）。",
      en: "The book’s destination is not people going up to heaven but God coming down: “I saw the holy city, New Jerusalem, coming down out of heaven from God, prepared like a bride adorned for her husband” (21:2). A loud voice says, “Behold, God’s dwelling is with people, and he will dwell with them” (21:3), the promise the whole Bible has waited for (Leviticus 26:11–12; Ezekiel 37:27). God will wipe away every tear; no more death, mourning, crying or pain; “the first things have passed away” (21:4). The one on the throne says, “Behold, I am making all things new” (21:5): not “making new things” but “making all things new.” The thirsty may drink freely from the spring of the water of life (21:6)."
    },
    quote: { ref: "21:4",
      zh: "神要擦去他們一切的眼淚；不再有死亡",
      en: "He will wipe away every tear from their eyes. Death will be no more" },
    keyVerses: ["21:1", "21:2", "21:3", "21:4", "21:5", "21:6", "21:7", "21:8"],
    intro: {
      zh: "「我又看見一個新天新地；因為先前的天地已經過去了，海也不再有了。」（21:1）「新天新地」是現有創造被更新，或被另一個取代，各傳統不同讀法（參彼得後書 3:10-13）。「海也不再有了」，聖經中的「海」常象徵混亂與邪惡的勢力。21:8 的名單（膽怯的、不信的……）是對讀者的警告，也包括「膽怯的」，是忍受不住壓力而放棄信仰的人。",
      en: "“I saw a new heaven and a new earth: for the first heaven and the first earth have passed away, and the sea is no more” (21:1). The “new heaven and new earth” as the present creation renewed or replaced by another traditions read differently (compare 2 Peter 3:10–13). “The sea is no more”: the sea in the Bible often symbolizes chaos and the powers of evil. The list of 21:8 (the cowardly, unbelieving …) is a warning to readers, including “the cowardly,” those who give up faith under pressure."
    },
    tip: {
      zh: "「新天新地」是現有創造被更新，或被另一個取代，各傳統不同讀法；「海」常象徵混亂與邪惡的勢力；21:8 的名單是對讀者的警告，也包括「膽怯的」。",
      en: "The “new heaven and new earth” as the present creation renewed or replaced traditions read differently; the “sea” often symbolizes chaos and the powers of evil; the list of 21:8 is a warning to readers, including “the cowardly.”"
    },
    related: ["new_jerusalem_and_the_river_of_life", "kingdom_of_our_lord", "come_lord_jesus", "great_white_throne"]
  },

  // ── 029 ──────────────────────────────────────────────────────────────────
  {
    id: "new_jerusalem_and_the_river_of_life", book: "revelation", no: 29, kind: "other", type: "harvest", rarity: 5,
    zh: "新耶路撒冷與生命水的河", en: "The New Jerusalem and the River of Life",
    tag: { zh: "有神的榮耀光照，又有羔羊為城的燈", en: "The Glory of God Illuminates It, and Its Lamp Is the Lamb" },
    role: { zh: "羔羊的妻（21:9-27；22:1-5）", en: "The bride, the Lamb’s wife (21:9–27; 22:1–5)" },
    ch: [21, 22],
    passages: ["21:9-27", "22:1-5"],
    moves: [
      { zh: "不用殿，因神和羔羊為殿", en: "No Temple; the Lord and the Lamb Are Its Temple", ref: "21:22",
        dzh: "我未見城內有殿，因主神─全能者和羔羊為城的殿。",
        den: "I saw no temple in it, for the Lord God, the Almighty, and the Lamb, are its temple." },
      { zh: "樹上的葉子醫治萬民", en: "The Leaves for the Healing of the Nations", ref: "22:2",
        dzh: "樹上的葉子乃為醫治萬民。",
        den: "The leaves of the tree were for the healing of the nations." }
    ],
    traits: [
      { k: "strength", zh: "城門白晝總不關閉，在那裡原沒有黑夜（21:25）", en: "Its gates are never shut by day, and there is no night (21:25)" },
      { k: "identity", zh: "「新婦，就是羔羊的妻」（21:9）", en: "“The bride, the wife of the Lamb” (21:9)" }
    ],
    lesson: {
      zh: "天使指給約翰看「新婦，就是羔羊的妻」，卻是一座城：新耶路撒冷，有神的榮耀，如碧玉、水晶；十二個門，上面寫著以色列十二支派的名字；十二根基，上面寫著十二使徒的名字（21:9-14）。城是四方的，長寬高一樣（21:16）：像至聖所的形狀（列王紀上 6:20）。城中沒有殿，因為「主神─全能者和羔羊為城的殿」；沒有日月，因有神的榮耀光照，羔羊為城的燈（21:22-23）。萬國的榮耀歸與那城。然後是一道生命水的河，兩邊有生命樹，葉子醫治萬民，「以後再沒有咒詛」（22:1-3）。這是伊甸園回來了，並且是城。",
      en: "The angel shows John “the bride, the wife of the Lamb,” and what he sees is a city: the New Jerusalem, with the glory of God, like jasper and crystal; twelve gates inscribed with the names of Israel’s twelve tribes; twelve foundations with the names of the twelve apostles (21:9–14). The city is square, its length, width and height equal (21:16), the shape of the Most Holy Place (1 Kings 6:20). There is no temple in it, for “the Lord God, the Almighty, and the Lamb, are its temple”; no sun or moon, for the glory of God illuminates it and its lamp is the Lamb (21:22–23). The glory of the nations is brought in. Then a river of the water of life, the tree of life on either side, leaves for the healing of the nations, and “there will be no curse any more” (22:1–3). Eden has returned, and as a city."
    },
    quote: { ref: "21:23",
      zh: "因有神的榮耀光照，又有羔羊為城的燈",
      en: "the very glory of God illuminated it, and its lamp is the Lamb" },
    keyVerses: ["21:9", "21:10", "21:11", "21:12", "21:14", "21:16", "21:21", "21:22", "21:23", "21:24", "21:25", "21:27", "22:1", "22:2", "22:3", "22:4", "22:5"],
    intro: {
      zh: "「他又對我說：你到這裡來，我要將新婦，就是羔羊的妻，指給你看。」（21:9）城的尺寸（四千里、一百四十四肘）和材料（碧玉、精金、十二寶石、十二珍珠）有象徵意義，十二與四千的倍數表示完全。這座城是一個實際的地方，或是教會的象徵，或兩者，各讀法不同。21:24-26「列國要在城的光裡行走；地上的君王必將自己的榮耀歸與那城」說的是萬國被包括在內。",
      en: "“Come here. I will show you the bride, the wife of the Lamb” (21:9). The city’s dimensions (12,000 stadia, 144 cubits) and materials (jasper, pure gold, twelve gems, twelve pearls) are symbolic, twelve and its multiples expressing completeness. Whether the city is a real place, a symbol of the church, or both is read differently. 21:24–26 (“the nations will walk in its light; and the kings of the earth bring the glory of the nations into it”) says the nations are included."
    },
    tip: {
      zh: "城的尺寸與材料有象徵意義；這座城是實際的地方或教會的象徵，各讀法不同；21:24-26 說的是萬國被包括在內；22:2 的「十二樣（或譯：回）果子」是十二種或十二次。",
      en: "The city’s dimensions and materials are symbolic; whether it is a real place or a symbol of the church is read differently; 21:24–26 says the nations are included; “twelve kinds of fruits” (22:2) can also be “twelve times” (twelve harvests)."
    },
    related: ["new_heaven_and_new_earth", "marriage_supper_of_the_lamb", "come_lord_jesus", "throne_in_heaven"]
  },

  // ── 030 ──────────────────────────────────────────────────────────────────
  {
    id: "come_lord_jesus", book: "revelation", no: 30, kind: "other", type: "love", rarity: 5,
    zh: "主耶穌啊，我願你來", en: "Come, Lord Jesus",
    tag: { zh: "聖靈和新婦都說：來！", en: "The Spirit and the Bride Say, “Come!”" },
    role: { zh: "結尾（22:6-21）", en: "The ending (22:6–21)" },
    ch: [22],
    passages: ["22:6-21"],
    moves: [
      { zh: "我是大衛的根，又是晨星", en: "The Root of David, the Morning Star", ref: "22:16",
        dzh: "我是大衛的根，又是他的後裔。我是明亮的晨星。",
        den: "I am the root and the offspring of David; the Bright and Morning Star." },
      { zh: "我必快來", en: "Yes, I Come Quickly", ref: "22:20",
        dzh: "是了，我必快來！阿們！主耶穌啊，我願你來！",
        den: "“Yes, I come quickly.” Amen! Yes, come, Lord Jesus." }
    ],
    traits: [
      { k: "strength", zh: "邀請：「口渴的人也當來；願意的，都可以白白取生命的水喝」（22:17）", en: "The invitation: “He who is thirsty, let him come… let him take the water of life freely” (22:17)" },
      { k: "weakness", zh: "「不可封了這書上的預言，因為日期近了」（22:10）", en: "“Don’t seal up the words of the prophecy of this book, for the time is at hand” (22:10)" }
    ],
    lesson: {
      zh: "全書的結尾是對話：天使說「這些話是真實可信的」（22:6）；耶穌三次說「我必快來」（22:7、12、20）；「我是阿拉法，我是俄梅戛；我是首先的，我是末後的」（22:13）。然後是整本聖經最後的邀請：「聖靈和新婦都說：『來！』聽見的人也該說：『來！』口渴的人也當來；願意的，都可以白白取生命的水喝」（22:17）。約翰以一句祈禱結束：「主耶穌啊，我願你來」，與一句祝福：「願主耶穌的恩惠常與眾聖徒同在」（22:20-21）。這是整本聖經的結尾：不是一個謎，而是一個邀請與一個祈求。",
      en: "The book ends in dialogue: the angel says, “These words are faithful and true” (22:6); Jesus says three times “I come quickly” (22:7, 12, 20); “I am the Alpha and the Omega, the First and the Last” (22:13). Then comes the final invitation of the whole Bible: “The Spirit and the bride say, ‘Come!’ He who hears, let him say, ‘Come!’ He who is thirsty, let him come. He who desires, let him take the water of life freely” (22:17). John ends with a prayer, “Yes, come, Lord Jesus,” and a blessing: “The grace of the Lord Jesus Christ be with all the saints” (22:20–21). The Bible’s ending is not a riddle but an invitation and a petition."
    },
    quote: { ref: "22:17",
      zh: "願意的，都可以白白取生命的水喝",
      en: "He who desires, let him take the water of life freely" },
    keyVerses: ["22:6", "22:7", "22:12", "22:13", "22:14", "22:16", "22:17", "22:18", "22:19", "22:20", "22:21"],
    intro: {
      zh: "「聖靈和新婦都說：『來！』聽見的人也該說：『來！』」（22:17）22:14 和合本作「洗淨自己衣服的有福了」，WEB 作「遵守他的誡命的有福了」（Blessed are those who do his commandments），是古抄本的差異。22:18-19 的警告是對「這書上的預言」說的，不是對整本聖經（當時聖經還沒有結集）。「我必快來」的「快」，是時間的短，或是突然（可以隨時發生），有不同讀法。「主耶穌啊，我願你來」（Marana tha）呼應哥林多前書 16:22 的亞蘭文禱告。",
      en: "“The Spirit and the bride say, ‘Come!’ He who hears, let him say, ‘Come!’” (22:17). At 22:14 the 和合本 reads “Blessed are those who wash their robes” while the WEB reads “Blessed are those who do his commandments,” a manuscript difference. The warning of 22:18–19 is about “the words of the prophecy of this book,” not the whole Bible (not yet collected then). “Quickly” in “I come quickly” as soon in time or suddenly (at any time) is read differently. “Come, Lord Jesus” echoes the Aramaic prayer (Maranatha) of 1 Corinthians 16:22."
    },
    tip: {
      zh: "22:14 和合本作「洗淨自己衣服的」，WEB 作「遵守他的誡命的」，是古抄本的差異；22:18-19 的警告是對這書的預言說的；「我必快來」的「快」是時間的短或突然，有不同讀法。",
      en: "At 22:14 the 和合本 reads “wash their robes” while the WEB reads “do his commandments,” a manuscript difference; the warning of 22:18–19 is about this book’s prophecy; “quickly” as soon or suddenly is read differently."
    },
    related: ["new_heaven_and_new_earth", "john_on_patmos", "the_one_like_a_son_of_man", "marriage_supper_of_the_lamb"]
  }

);
