// 聖經人物卡 · 彼得前書 (1 Peter) — book info + cards.
// Verse text comes from data/1peter.text.js (和合本 + World English Bible, both public domain) and the 當代譯本 layer in
// data/1peter.ccb.js; `quote.zh` / `quote.en` are excerpts that scripts/validate.js checks against the first two.
// External references (Lev 11:44; Exod 19:6; Isa 8, 28, 53; Ps 34, 118; Prov 3:34, 10:12; Hos 1-2; Gen 18; Rom 13; Rev 13; Acts 11:26,
// 26:28) appear in prose only.
// Flagged rather than decided: authorship and the role of Silvanus, "Babylon" (5:13), "chosen/appointed to stumble" (2:8), submission
// to rulers (2:13-17), household slaves (2:18-25), wives and the "weaker vessel" (3:1-7), the "spirits in prison" (3:19) and baptism (3:21),
// "the gospel preached to the dead" (4:6), the name "Christian" (4:16), and "the younger" (5:5).

window.BOOKS.push({
  id: "1peter",
  zh: "彼得前書", en: "1 Peter", abbr: { zh: "彼前", en: "1 Pet" },
  order: 60, section: { zh: "書信", en: "Epistles" },
  chapters: 5,
  fan: ["living_hope", "living_stones", "cast_your_anxiety"],
  summary: {
    zh: "彼得前書是寫給分散在小亞細亞北部各省、「寄居的」信徒的信。他們在周圍的人眼中是外人，因為不再與他們同奔放蕩的路，所以受到誤會、毀謗，甚至受逼迫。彼得的勸勉是：你們有「活潑的盼望」（1:3），是「活石」，被建造成靈宮（2:5），是被揀選的族類、有君尊的祭司（2:9）；要在外邦人中品行端正（2:12）；基督為我們受過苦，給我們留下榜樣（2:21）；要常作準備，回答人心中盼望的緣由（3:15）；火煉的試驗，不要以為奇怪（4:12）；長老要牧養群羊（5:2）；「要將一切的憂慮卸給神，因為他顧念你們」（5:7）。",
    en: "1 Peter is a letter to believers scattered across the northern provinces of Asia Minor, “foreigners.” In the eyes of their neighbors they were outsiders; because they no longer ran with them into the same excess, they were misunderstood, slandered and even persecuted. Peter’s exhortation: you have a “living hope” (1:3), you are “living stones” built into a spiritual house (2:5), a chosen race and royal priesthood (2:9); keep good conduct among the nations (2:12); Christ suffered for us leaving an example (2:21); always be ready to give an answer for the hope in you (3:15); don’t be astonished at the fiery trial (4:12); elders shepherd the flock (5:2); “casting all your worries on him, because he cares for you” (5:7)."
  },
  outline: [
    { zh: "活潑的盼望；蒙重生；你們要聖潔；神活潑常存的道", en: "A living hope; born again; be holy; the living and enduring word of God" },
    { zh: "活石；選民；客旅與寄居的；基督的榜樣", en: "Living stones; a chosen people; foreigners and pilgrims; Christ’s example" },
    { zh: "妻子與丈夫；不以惡報惡；回答盼望的緣由；基督一次受苦；洗禮", en: "Wives and husbands; no retaliation; the answer for hope; Christ suffered once; baptism" },
    { zh: "與基督同受苦；彼此切實相愛；各盡所得的恩賜；火煉的試驗", en: "Sharing Christ’s sufferings; fervent love; gifts for service; the fiery trial" },
    { zh: "牧養群羊；以謙卑束腰；吼叫的獅子；問安", en: "Shepherding the flock; clothed in humility; the roaring lion; greetings" }
  ],
  notes: {
    zh: "小提示：彼得前書的作者，傳統認為是使徒彼得，由西拉（5:12）代筆或協助，在「巴比倫」（5:13，多數讀為羅馬的暗號）寫成。也有學者因為希臘文流暢、寫作的處境（可能是圖密善或更後的逼迫），質疑作者是彼得本人。信中最難讀的兩處是 3:19-20（「監獄裡的靈」）和 4:6（「死人也有福音傳給他們」），有許多種解釋。",
    en: "Good to know: tradition holds the apostle Peter wrote 1 Peter, with Silvanus (5:12) as scribe or helper, from “Babylon” (5:13, mostly read as a code name for Rome). Some scholars question that Peter himself wrote it because of the fluent Greek and the possible setting of persecution (perhaps under Domitian or later). The two hardest passages are 3:19–20 (“spirits in prison”) and 4:6 (“the Good News was preached even to the dead”), with many explanations."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "peter_to_the_scattered", book: "1peter", no: 1, kind: "person", type: "faith", rarity: 6,
    zh: "寫信給寄居之人的彼得", en: "Peter Writing to the Scattered",
    tag: { zh: "我略略地寫了這信，勸勉你們", en: "Written Briefly, Exhorting You" },
    role: { zh: "耶穌基督的使徒", en: "An apostle of Jesus Christ" },
    ch: [1, 5],
    passages: ["1:1-2", "5:12-14"],
    moves: [
      { zh: "分散在各處寄居的", en: "Foreigners in the Dispersion", ref: "1:1",
        dzh: "耶穌基督的使徒彼得寫信給那分散在本都、加拉太、加帕多家、亞細亞、庇推尼寄居的，",
        den: "Peter, an apostle of Jesus Christ, to the chosen ones who are living as foreigners in the Dispersion in Pontus, Galatia, Cappadocia, Asia, and Bithynia," },
      { zh: "託西拉轉交", en: "Through Silvanus", ref: "5:12",
        dzh: "我略略地寫了這信，託我所看為忠心的兄弟西拉轉交你們，勸勉你們，又證明這恩是神的真恩。",
        den: "Through Silvanus, our faithful brother, I have written to you briefly, exhorting, and testifying that this is the true grace of God in which you stand." }
    ],
    traits: [
      { k: "strength", zh: "稱讀者為「被揀選」又「寄居」的人（1:1-2）", en: "Calls his readers both “chosen” and “foreigners” (1:1–2)" },
      { k: "identity", zh: "由「巴比倫」寫成，與馬可同在（5:13）", en: "Written from “Babylon,” with Mark (5:13)" }
    ],
    lesson: {
      zh: "彼得開頭的兩個詞很特別：「被揀選的」和「寄居的」（1:1-2）。在周圍的人眼中，信徒是外人；在神眼中，他們是被揀選的。這就是整封信的處境和安慰。信是寫給一群在壓力下的小群體，由彼得用他的使徒身份，加上西拉的協助，簡短地寫成，為了勸勉他們，並見證「這恩是神的真恩」，要在這恩上站立得住（5:12）。",
      en: "Peter’s two opening words are striking: “chosen” and “foreigners” (1:1–2). In the eyes of their neighbors, believers are outsiders; in God’s eyes, chosen. That is the setting and comfort of the whole letter. It is written to small groups under pressure, by Peter with his apostolic standing and Silvanus’s help, briefly, to exhort them and testify that “this is the true grace of God,” in which to stand (5:12)."
    },
    quote: { ref: "1:1",
      zh: "那分散在本都、加拉太、加帕多家、亞細亞、庇推尼寄居的",
      en: "to the chosen ones who are living as foreigners in the Dispersion in Pontus, Galatia, Cappadocia, Asia, and Bithynia" },
    keyVerses: ["1:1", "1:2", "5:12", "5:13", "5:14"],
    intro: {
      zh: "「耶穌基督的使徒彼得寫信給那分散在本都、加拉太、加帕多家、亞細亞、庇推尼寄居的。」（1:1）五個地區在今天土耳其的北部和中部。5:13 的「巴比倫」，多數讀為羅馬的暗號（與啟示錄的用法相近），也有人讀為字面的巴比倫。「我兒子馬可」是否就是福音書的馬可，傳統這樣認為。",
      en: "“Peter, an apostle of Jesus Christ, to the chosen ones who are living as foreigners in the Dispersion in Pontus, Galatia, Cappadocia, Asia, and Bithynia” (1:1). The five regions lie in northern and central modern Turkey. “Babylon” in 5:13 is mostly read as a code name for Rome (like its use in Revelation), though some read a literal Babylon. “Mark, my son” is traditionally taken as the Mark of the Gospel."
    },
    tip: {
      zh: "作者是否使徒彼得本人（有學者因希臘文流暢與寫作處境而質疑，傳統則認為由西拉代筆）有不同看法；5:13 的「巴比倫」多數讀為羅馬的暗號。",
      en: "Whether the apostle Peter wrote it himself (some scholars doubt it because of the fluent Greek and the setting; tradition says Silvanus helped) is debated; “Babylon” (5:13) is mostly read as code for Rome."
    },
    related: ["living_hope", "living_stones", "fiery_trial", "cast_your_anxiety"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "living_hope", book: "1peter", no: 2, kind: "other", type: "heaven", rarity: 5,
    zh: "活潑的盼望", en: "A Living Hope",
    tag: { zh: "重生了我們，叫我們有活潑的盼望", en: "Born Again to a Living Hope" },
    role: { zh: "頌讚與試煉（1:3-12）", en: "Praise and trial (1:3–12)" },
    ch: [1],
    passages: ["1:3-12"],
    moves: [
      { zh: "重生，有活潑的盼望", en: "Born Again to a Living Hope", ref: "1:3",
        dzh: "他曾照自己的大憐憫，藉耶穌基督從死裡復活，重生了我們，叫我們有活潑的盼望，",
        den: "Who according to his great mercy caused us to be born again to a living hope through the resurrection of Jesus Christ from the dead," },
      { zh: "比火煉的金子更寶貴", en: "More Precious Than Gold", ref: "1:7",
        dzh: "叫你們的信心既被試驗，就比那被火試驗仍然能壞的金子更顯寶貴，",
        den: "That the proof of your faith, more precious than gold that perishes though tested by fire, may result in praise, glory, and honor" }
    ],
    traits: [
      { k: "strength", zh: "基業「不能朽壞、不能玷污、不能衰殘」，存留在天上（1:4）", en: "An inheritance “incorruptible… undefiled… that doesn’t fade away,” reserved in heaven (1:4)" },
      { k: "weakness", zh: "「在百般的試煉中暫時憂愁」（1:6）", en: "“Put to grief in various trials” for a little while (1:6)" }
    ],
    lesson: {
      zh: "彼得從頌讚開始：因為神的大憐憫，使我們藉著耶穌從死裡復活而「重生」，有活潑的盼望（1:3）。盼望的內容是不朽壞的基業，存留在天上；而我們「因信蒙神能力保守」（1:4-5）。現在有試煉，但那是暫時的，目的是讓信心像被火試驗的金子，更顯寶貴（1:6-7）。他們沒有見過耶穌，卻愛他、信他，有「說不出來、滿有榮光的大喜樂」（1:8）。",
      en: "Peter begins with praise: by God’s great mercy we have been “born again” through Jesus’s resurrection to a living hope (1:3). The hope is an incorruptible inheritance reserved in heaven, and we are “guarded by the power of God through faith” (1:4–5). Now trials come, but they are temporary, and their purpose is to prove faith more precious than gold tested by fire (1:6–7). They have not seen Jesus yet love and believe him, with “joy unspeakable and full of glory” (1:8)."
    },
    quote: { ref: "1:3",
      zh: "重生了我們，叫我們有活潑的盼望",
      en: "caused us to be born again to a living hope" },
    keyVerses: ["1:3", "1:4", "1:5", "1:6", "1:7", "1:8", "1:9", "1:10", "1:11", "1:12"],
    intro: {
      zh: "「願頌讚歸與我們主耶穌基督的父神！」（1:3）「重生」（anagennao）在新約只出現在這裡和 1:23。1:10-12 說先知「早已詳細地尋求考察」基督的靈預先證明基督受苦難、後來得榮耀是指甚麼時候，並且連天使也願意詳細察看，是新約對舊約預言的一個重要說明。",
      en: "“Blessed be the God and Father of our Lord Jesus Christ” (1:3). “Born again” (anagennao) appears in the New Testament only here and 1:23. 1:10–12 says the prophets “sought and searched diligently” what time the Spirit of Christ pointed to when predicting Christ’s sufferings and subsequent glories, and even angels long to look into these things, an important account of Old Testament prophecy in the New."
    },
    tip: {
      zh: "「重生」（anagennao）在新約只出現在 1:3 與 1:23；1:10-12 說先知考察基督的靈所指的是何時，連天使也願意察看，是新約對舊約預言的重要說明。",
      en: "“Born again” (anagennao) appears in the New Testament only in 1:3 and 1:23; 1:10–12 (the prophets searching what time the Spirit of Christ pointed to, with angels longing to look) is an important New Testament account of Old Testament prophecy."
    },
    related: ["peter_to_the_scattered", "called_to_be_holy", "fiery_trial", "cast_your_anxiety"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "called_to_be_holy", book: "1peter", no: 3, kind: "other", type: "faith", rarity: 4,
    zh: "你們要聖潔，因為我是聖潔的", en: "Be Holy, for I Am Holy",
    tag: { zh: "憑著基督的寶血，如同無瑕疵的羔羊之血", en: "With the Precious Blood of a Lamb Without Blemish" },
    role: { zh: "得贖與聖潔（1:13-25）", en: "Redeemed and holy (1:13–25)" },
    ch: [1],
    passages: ["1:13-25"],
    moves: [
      { zh: "你們要聖潔", en: "Be Holy", ref: "1:15-16",
        dzh: "那召你們的既是聖潔，你們在一切所行的事上也要聖潔。因為經上記著說：「你們要聖潔，因為我是聖潔的。」",
        den: "But just as he who called you is holy, you yourselves also be holy in all of your behavior; because it is written, “You shall be holy; for I am holy.”" },
      { zh: "基督的寶血", en: "The Precious Blood of Christ", ref: "1:18-19",
        dzh: "知道你們得贖，脫去你們祖宗所傳流虛妄的行為，不是憑著能壞的金銀等物，乃是憑著基督的寶血，如同無瑕疵、無玷污的羔羊之血。",
        den: "Knowing that you were redeemed, not with corruptible things, with silver or gold, but with precious blood, as of a lamb without blemish or spot, the blood of Christ;" }
    ],
    traits: [
      { k: "strength", zh: "「你們蒙了重生，……藉著神活潑常存的道」（1:23）", en: "“Born again… through the word of God, which lives and remains forever” (1:23)" },
      { k: "weakness", zh: "「凡有血氣的，盡都如草」（1:24）", en: "“All flesh is like grass” (1:24)" }
    ],
    lesson: {
      zh: "「所以」帶出命令：約束你們的心，謹慎自守，專心盼望（1:13）；不要效法從前蒙昧時放縱私慾的樣子（1:14）；那召你們的既是聖潔，你們也要聖潔（1:15-16，引自利未記）。動力是得贖：不是憑著金銀，乃是憑著基督的寶血，如同無瑕疵的羔羊（1:18-19）。他們的生命來自不能壞的種子，就是神活潑常存的道（1:23）；所以要從心裡彼此切實相愛（1:22）。",
      en: "“Therefore” brings commands: prepare your minds, be sober, set your hope fully (1:13); do not conform to former lusts of ignorance (1:14); as he who called you is holy, be holy yourselves (1:15–16, from Leviticus). The motive is redemption: not with silver and gold but with the precious blood of Christ, a lamb without blemish (1:18–19). Their life comes from incorruptible seed, the living and enduring word of God (1:23); so love one another from the heart fervently (1:22)."
    },
    quote: { ref: "1:19",
      zh: "乃是憑著基督的寶血，如同無瑕疵、無玷污的羔羊之血",
      en: "but with precious blood, as of a lamb without blemish or spot, the blood of Christ" },
    keyVerses: ["1:13", "1:14", "1:15", "1:16", "1:17", "1:18", "1:19", "1:20", "1:22", "1:23", "1:24", "1:25"],
    intro: {
      zh: "「所以要約束你們的心，謹慎自守，專心盼望耶穌基督顯現的時候所帶來給你們的恩。」（1:13）1:16 引用利未記 11:44-45；1:24-25 引用以賽亞書 40:6-8。1:17 的「寄居的日子」呼應全信的客旅主題；1:22「從心裡」，有古卷作「從清潔的心」。",
      en: "“Therefore prepare your minds for action, be sober, and set your hope fully on the grace that will be brought to you at the revelation of Jesus Christ” (1:13). 1:16 quotes Leviticus 11:44–45; 1:24–25 quotes Isaiah 40:6–8. “The time of your living as foreigners” (1:17) echoes the letter’s pilgrim theme; “from the heart” (1:22) some manuscripts read “from a pure heart.”"
    },
    tip: {
      zh: "1:16 引用利未記 11:44-45，1:24-25 引用以賽亞書 40:6-8；1:22「從心裡」，有古卷作「從清潔的心」。",
      en: "1:16 quotes Leviticus 11:44–45 and 1:24–25 Isaiah 40:6–8; “from the heart” (1:22) is “from a pure heart” in some manuscripts."
    },
    related: ["living_hope", "living_stones", "foreigners_and_pilgrims", "peter_to_the_scattered"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "living_stones", book: "1peter", no: 4, kind: "other", type: "harvest", rarity: 5,
    zh: "活石，被建造成為靈宮", en: "Living Stones",
    tag: { zh: "被揀選的族類，有君尊的祭司，聖潔的國度", en: "A Chosen Race, a Royal Priesthood, a Holy Nation" },
    role: { zh: "神的子民（2:1-10）", en: "The people of God (2:1–10)" },
    ch: [2],
    passages: ["2:1-10"],
    moves: [
      { zh: "活石，被建造成為靈宮", en: "Built Up as a Spiritual House", ref: "2:5",
        dzh: "你們來到主面前，也就像活石，被建造成為靈宮，作聖潔的祭司，藉著耶穌基督奉獻神所悅納的靈祭。",
        den: "You also, as living stones, are built up as a spiritual house, to be a holy priesthood, to offer up spiritual sacrifices, acceptable to God through Jesus Christ." },
      { zh: "被揀選的族類", en: "A Chosen Race", ref: "2:9",
        dzh: "惟有你們是被揀選的族類，是有君尊的祭司，是聖潔的國度，是屬神的子民，要叫你們宣揚那召你們出黑暗入奇妙光明者的美德。",
        den: "You are a chosen race, a royal priesthood, a holy nation, a people for God’s own possession, to proclaim the excellence of him who called you from darkness;" }
    ],
    traits: [
      { k: "strength", zh: "「你們從前算不得子民，現在卻作了神的子民」（2:10）", en: "“Who in time past were no people, but now are God’s people” (2:10)" },
      { k: "weakness", zh: "那石頭「作了絆腳的石頭，跌人的磐石」（2:8）", en: "The stone became “a stone of stumbling, and a rock of offense” (2:8)" }
    ],
    lesson: {
      zh: "彼得用石頭的圖像：主是「活石」，被人所棄，卻是神所揀選、所寶貴的（2:4）；信他的人也成了「活石」，被建造成靈宮，作聖潔的祭司（2:5）。引用以賽亞書 28:16、詩篇 118:22 和以賽亞書 8:14，說明同一塊石頭，對信的人是房角石，對不信的人是絆腳石（2:6-8）。然後把舊約對以色列的稱呼，用在這些寄居的外邦人身上：被揀選的族類、有君尊的祭司、聖潔的國度、屬神的子民，目的是「宣揚召你們出黑暗入奇妙光明者的美德」（2:9）。",
      en: "Peter uses the stone image: the Lord is the “living stone,” rejected by men yet chosen by God and precious (2:4); those who believe become “living stones,” built up as a spiritual house, a holy priesthood (2:5). Quoting Isaiah 28:16, Psalm 118:22 and Isaiah 8:14, he shows the same stone is a cornerstone for believers and a stone of stumbling for unbelievers (2:6–8). Then he applies Israel’s Old Testament titles to these foreign pilgrims: a chosen race, royal priesthood, holy nation, God’s own people, to “proclaim the excellence of him who called you out of darkness into his marvelous light” (2:9)."
    },
    quote: { ref: "2:9",
      zh: "惟有你們是被揀選的族類，是有君尊的祭司，是聖潔的國度，是屬神的子民",
      en: "you are a chosen race, a royal priesthood, a holy nation, a people for God’s own possession" },
    keyVerses: ["2:1", "2:2", "2:3", "2:4", "2:5", "2:6", "2:7", "2:8", "2:9", "2:10"],
    intro: {
      zh: "「你們若嘗過主恩的滋味，就必愛慕那純淨的靈奶，像才生的嬰孩愛慕奶一樣。」（2:2-3）2:9 引用出埃及記 19:5-6：以色列的稱號；2:10 引用何西阿書 1–2 章。2:8 說「他們既不順從，就在道理上絆跌；他們這樣絆跌也是預定的」，「預定」指絆跌的結局，還是不信者的命運，各傳統有不同解釋。",
      en: "“If indeed you have tasted that the Lord is gracious, as newborn babies, long for the pure milk of the Word” (2:2–3). 2:9 quotes Exodus 19:5–6, Israel’s titles; 2:10 echoes Hosea 1–2. 2:8, “they stumble at the word, being disobedient, to which also they were appointed,” has what “appointed” refers to (the stumbling itself or the fate of unbelievers) explained differently across traditions."
    },
    tip: {
      zh: "2:8「他們這樣絆跌也是預定的」，「預定」指絆跌的結局，還是指不信者的命運，各傳統（加爾文宗與阿民念宗）有不同解釋；2:9 的稱號出自出埃及記 19:5-6，原來是對以色列說的，與教會的關係各傳統有不同強調。",
      en: "“To which also they were appointed” (2:8) as the stumbling’s result or unbelievers’ fate traditions (Calvinist and Arminian) explain differently; the titles of 2:9 come from Exodus 19:5–6, originally to Israel, and their relation to the church is stressed differently."
    },
    related: ["called_to_be_holy", "foreigners_and_pilgrims", "peter_to_the_scattered", "shepherd_the_flock"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "foreigners_and_pilgrims", book: "1peter", no: 5, kind: "other", type: "wisdom", rarity: 3,
    zh: "客旅，是寄居的", en: "Foreigners and Pilgrims",
    tag: { zh: "你們在外邦人中，應當品行端正", en: "Keep Good Behavior Among the Nations" },
    role: { zh: "在外邦人中的見證（2:11-17）", en: "Witness among the nations (2:11–17)" },
    ch: [2],
    passages: ["2:11-17"],
    moves: [
      { zh: "你們是客旅，是寄居的", en: "Foreigners and Pilgrims", ref: "2:11",
        dzh: "親愛的弟兄啊，你們是客旅，是寄居的。我勸你們要禁戒肉體的私慾；這私慾是與靈魂爭戰的。",
        den: "Beloved, I beg you as foreigners and pilgrims, to abstain from fleshly lusts, which war against the soul;" },
      { zh: "尊敬眾人", en: "Honor All Men", ref: "2:17",
        dzh: "務要尊敬眾人，親愛教中的弟兄，敬畏神，尊敬君王。",
        den: "Honor all men. Love the brotherhood. Fear God. Honor the king." }
    ],
    traits: [
      { k: "strength", zh: "「你們雖是自由的，卻不可藉著自由遮蓋惡毒，總要作神的僕人」（2:16）", en: "“As free, and not using your freedom for a cloak of wickedness, but as bondservants of God” (2:16)" },
      { k: "weakness", zh: "他們被誣為「作惡的」（2:12）", en: "They are spoken against “as evildoers” (2:12)" }
    ],
    lesson: {
      zh: "信徒在城裡是「客旅，是寄居的」。他們的見證，不是辯論，而是品行：「你們在外邦人中，應當品行端正，叫那些毀謗你們是作惡的，因看見你們的好行為，便……歸榮耀給神」（2:12）。對制度，要「為主的緣故」順服（2:13）；對人，是四個短句：尊敬眾人、親愛弟兄、敬畏神、尊敬君王（2:17）。他們自由，卻是神的僕人（2:16）。",
      en: "Believers in the cities are “foreigners and pilgrims.” Their witness is not argument but conduct: “having good behavior among the nations, so in that of which they speak against you as evildoers, they may by your good works, which they see, glorify God” (2:12). Toward institutions, submit “for the Lord’s sake” (2:13); toward people, four short lines: honor all, love the brotherhood, fear God, honor the king (2:17). They are free, yet God’s servants (2:16)."
    },
    quote: { ref: "2:12",
      zh: "你們在外邦人中，應當品行端正",
      en: "having good behavior among the nations" },
    keyVerses: ["2:11", "2:12", "2:13", "2:14", "2:15", "2:16", "2:17"],
    intro: {
      zh: "「親愛的弟兄啊，你們是客旅，是寄居的。」（2:11）2:13「順服人的一切制度」寫在基督徒被懷疑、後來受逼迫的羅馬帝國，與羅馬書 13:1-7 相近；它不是說無條件的順從（參使徒行傳 5:29），也要與啟示錄 13 章對帝國的另一種描寫一起讀。",
      en: "“Beloved, I beg you as foreigners and pilgrims” (2:11). “Subject yourselves to every ordinance of man” (2:13) was written in a Roman empire that suspected and later persecuted Christians, close to Romans 13:1–7; it does not mean unconditional obedience (compare Acts 5:29), and should be read with Revelation 13’s other picture of the empire."
    },
    tip: {
      zh: "2:13「順服人的一切制度」與羅馬書 13:1-7 相近，寫在基督徒受懷疑與逼迫的處境；它不是無條件的順從（參使徒行傳 5:29），也要與啟示錄 13 章對帝國的另一種描寫一起讀。",
      en: "“Subject yourselves to every ordinance of man” (2:13) is close to Romans 13:1–7, written in a setting of suspicion and persecution; it is not unconditional obedience (compare Acts 5:29) and should be read with Revelation 13’s other picture of the empire."
    },
    related: ["living_stones", "christ_the_example", "bless_instead", "ready_to_answer"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "christ_the_example", book: "1peter", no: 6, kind: "other", type: "love", rarity: 5,
    zh: "基督給你們留下榜樣", en: "Christ Left You an Example",
    tag: { zh: "他被罵不還口", en: "When He Was Cursed, He Didn’t Curse Back" },
    role: { zh: "僕人與受苦的基督（2:18-25）", en: "Servants and the suffering Christ (2:18–25)" },
    ch: [2],
    passages: ["2:18-25"],
    moves: [
      { zh: "給你們留下榜樣", en: "Leaving You an Example", ref: "2:21",
        dzh: "你們蒙召原是為此；因基督也為你們受過苦，給你們留下榜樣，叫你們跟隨他的腳蹤行。",
        den: "For to this you were called, because Christ also suffered for us, leaving you an example, that you should follow his steps," },
      { zh: "親身擔當了我們的罪", en: "He Himself Bore Our Sins", ref: "2:24",
        dzh: "他被掛在木頭上，親身擔當了我們的罪，使我們既然在罪上死，就得以在義上活。因他受的鞭傷，你們便得了醫治。",
        den: "He himself bore our sins in his body on the tree, that we, having died to sins, might live to righteousness; by whose stripes you were healed." }
    ],
    traits: [
      { k: "strength", zh: "「只將自己交託那按公義審判人的主」（2:23）", en: "“Committed himself to him who judges righteously” (2:23)" },
      { k: "weakness", zh: "「你們從前好像迷路的羊」（2:25）", en: "“You were going astray like sheep” (2:25)" }
    ],
    lesson: {
      zh: "這段先對「僕人」（家中的奴隸）說話：因良心對得住神而忍受冤屈的苦楚，是可喜愛的（2:18-20）。他們被呼召的理由是基督：他為我們受過苦，給我們留下榜樣（2:21）；他沒有犯罪，口裡沒有詭詐；被罵不還口，受害不說威嚇的話，只將自己交託那按公義審判人的主（2:22-23）。然後從榜樣轉到贖罪：他親身擔當了我們的罪，使我們在義上活（2:24）；我們從前像迷路的羊，如今歸到「靈魂的牧人監督」了（2:25）。",
      en: "This passage first addresses “servants” (household slaves): to endure unjust suffering for conscience toward God is commendable (2:18–20). The ground for their calling is Christ: he suffered for us, leaving an example (2:21); he did not sin, no deceit in his mouth; when cursed, he did not curse back; when he suffered, he did not threaten but committed himself to him who judges righteously (2:22–23). Then from example to atonement: he himself bore our sins that we might live to righteousness (2:24); we were straying like sheep, now returned to “the Shepherd and Overseer of your souls” (2:25)."
    },
    quote: { ref: "2:24",
      zh: "他被掛在木頭上，親身擔當了我們的罪，使我們既然在罪上死，就得以在義上活",
      en: "He himself bore our sins in his body on the tree, that we, having died to sins, might live to righteousness" },
    keyVerses: ["2:18", "2:19", "2:20", "2:21", "2:22", "2:23", "2:24", "2:25"],
    intro: {
      zh: "「你們作僕人的，凡事要存敬畏的心順服主人。」（2:18）2:22-25 引用並改寫以賽亞書 53 章：「他並沒有犯罪，口裡也沒有詭詐」「因他受的鞭傷，你們便得了醫治」。「僕人」原文是家中的奴隸（oiketes）。「木頭」指十字架。「靈魂的牧人監督」（2:25）是對基督的稱號。",
      en: "“Servants, be in subjection to your masters with all fear” (2:18). 2:22–25 quotes and adapts Isaiah 53: “neither was deceit found in his mouth,” “by whose stripes you were healed.” “Servants” are household slaves (oiketes). “The tree” is the cross. “Shepherd and Overseer of your souls” (2:25) is a title for Christ."
    },
    tip: {
      zh: "2:18「僕人」原文是家中的奴隸；這些話對奴隸制度本身沒有直接評論，後世的讀法（包括曾被用來要求受虐的奴隸忍受）是需要誠實面對的歷史；2:22-25 引用並改寫以賽亞書 53 章。",
      en: "“Servants” (2:18) are household slaves; the text makes no direct comment on slavery itself, and how it was later read (including to demand that abused slaves endure) is a history to face honestly; 2:22–25 quotes and adapts Isaiah 53."
    },
    related: ["foreigners_and_pilgrims", "wives_and_husbands", "ready_to_answer", "shepherd_the_flock"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "wives_and_husbands", book: "1peter", no: 7, kind: "other", type: "love", rarity: 3,
    zh: "妻子與丈夫", en: "Wives and Husbands",
    tag: { zh: "裡面存著長久溫柔、安靜的心為妝飾", en: "The Incorruptible Adornment of a Gentle and Quiet Spirit" },
    role: { zh: "家中的見證（3:1-7）", en: "Witness within the home (3:1–7)" },
    ch: [3],
    passages: ["3:1-7"],
    moves: [
      { zh: "溫柔、安靜的心", en: "A Gentle and Quiet Spirit", ref: "3:4",
        dzh: "只要以裡面存著長久溫柔、安靜的心為妝飾；這在神面前是極寶貴的。",
        den: "But in the hidden person of the heart, in the incorruptible adornment of a gentle and quiet spirit, which is in the sight of God very precious." },
      { zh: "按情理和妻子同住", en: "Live with Your Wives According to Knowledge", ref: "3:7",
        dzh: "你們作丈夫的也要按情理和妻子同住",
        den: "You husbands, live with your wives according to knowledge, giving honor to the woman, as to the weaker vessel, as joint heirs of the grace of life;" }
    ],
    traits: [
      { k: "strength", zh: "夫妻是「一同承受生命之恩的」（3:7）", en: "Husband and wife are “joint heirs of the grace of life” (3:7)" },
      { k: "identity", zh: "對象是信主的妻子與不信的丈夫（3:1）", en: "Addressed to believing wives of unbelieving husbands (3:1)" }
    ],
    lesson: {
      zh: "在當時，妻子照例要隨丈夫的宗教；信了主的妻子，嫁給沒有信的丈夫，面對很大的壓力。彼得的勸勉：不用話語，用品行（3:1-2）；真正的妝飾是裡面長久溫柔、安靜的心，這在神面前極寶貴（3:3-4）。對丈夫，他只有一節，卻很重：要按情理（原文是「知識」）同住，尊重她，因為你們是一同承受生命之恩的（3:7）。",
      en: "In that world a wife normally followed her husband’s religion; a believing wife with an unbelieving husband faced great pressure. Peter’s counsel: not with words but with conduct (3:1–2); true adornment is the inward gentle and quiet spirit, very precious to God (3:3–4). To husbands he has one verse, but a weighty one: live with them according to knowledge, honor them, since you are joint heirs of the grace of life (3:7)."
    },
    quote: { ref: "3:4",
      zh: "裡面存著長久溫柔、安靜的心為妝飾",
      en: "the incorruptible adornment of a gentle and quiet spirit" },
    keyVerses: ["3:1", "3:2", "3:3", "3:4", "3:5", "3:6", "3:7"],
    intro: {
      zh: "「你們作妻子的要順服自己的丈夫；這樣，若有不信從道理的丈夫，他們雖然不聽道，也可以因妻子的品行被感化過來。」（3:1）3:6 引用撒拉稱亞伯拉罕為主（創世記 18:12）。3:7 的「軟弱的器皿」指體力、社會地位，或其他方面，有不同讀法。這段話是對有不信丈夫的信主妻子說的，與以弗所書 5 章對一般夫妻的教導，處境不同。",
      en: "“In the same way, wives, be in subjection to your own husbands; so that, even if any don’t obey the Word, they may be won by the behavior of their wives without a word” (3:1). 3:6 cites Sarah calling Abraham lord (Genesis 18:12). “Weaker vessel” (3:7) as physical strength, social position or another sense is read differently. This is addressed to believing wives of unbelieving husbands, a different setting from Ephesians 5’s teaching to married couples generally."
    },
    tip: {
      zh: "3:7「比你軟弱的器皿」指體力、社會地位，或其他方面，有不同讀法；這段話是對有不信丈夫的信主妻子說的，與以弗所書 5 章對一般夫妻的教導，處境不同；3:6 的「稱他為主」引自創世記 18:12。",
      en: "“The weaker vessel” (3:7) as physical strength, social position or another sense is read differently; this is addressed to believing wives of unbelieving husbands, a different setting from Ephesians 5; “calling him lord” (3:6) is from Genesis 18:12."
    },
    related: ["christ_the_example", "bless_instead", "foreigners_and_pilgrims", "ready_to_answer"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "bless_instead", book: "1peter", no: 8, kind: "other", type: "love", rarity: 3,
    zh: "倒要祝福", en: "Bless Instead",
    tag: { zh: "不以惡報惡，以辱罵還辱罵", en: "Not Rendering Evil for Evil, or Insult for Insult" },
    role: { zh: "同心與和睦（3:8-12）", en: "Unity and peace (3:8–12)" },
    ch: [3],
    passages: ["3:8-12"],
    moves: [
      { zh: "倒要祝福", en: "Blessing Instead", ref: "3:9",
        dzh: "不以惡報惡，以辱罵還辱罵，倒要祝福；因你們是為此蒙召，好叫你們承受福氣。",
        den: "Not rendering evil for evil, or insult for insult; but instead blessing; knowing that to this were you called, that you may inherit a blessing." },
      { zh: "尋求和睦，一心追趕", en: "Seek Peace and Pursue It", ref: "3:11",
        dzh: "也要離惡行善，尋求和睦，一心追趕。",
        den: "Let him turn away from evil, and do good. Let him seek peace, and pursue it." }
    ],
    traits: [
      { k: "strength", zh: "「主的眼看顧義人；主的耳聽他們的祈禱」（3:12）", en: "“The eyes of the Lord are on the righteous, and his ears open to their prayer” (3:12)" },
      { k: "weakness", zh: "「禁止舌頭不出惡言」（3:10）", en: "“Keep his tongue from evil” (3:10)" }
    ],
    lesson: {
      zh: "從家中，彼得轉到全體：同心、彼此體恤、相愛如弟兄、存慈憐謙卑的心（3:8）。一個極具體的標準：不以惡報惡，以辱罵還辱罵，倒要祝福，因為「你們是為此蒙召，好叫你們承受福氣」（3:9）。他引用詩篇 34:12-16，說明這樣的生活不是軟弱：禁止舌頭，離惡行善，尋求和睦，一心追趕；因為主的眼看顧義人，主的耳聽他們的祈禱（3:10-12）。",
      en: "From the home Peter turns to all: like-minded, compassionate, loving as brothers, tender-hearted, courteous (3:8). A very concrete standard: not rendering evil for evil or insult for insult, but blessing, “knowing that to this were you called, that you may inherit a blessing” (3:9). Quoting Psalm 34:12–16, he shows such a life is not weakness: keep the tongue from evil, turn from evil and do good, seek peace and pursue it; the eyes of the Lord are on the righteous and his ears open to their prayer (3:10–12)."
    },
    quote: { ref: "3:9",
      zh: "不以惡報惡，以辱罵還辱罵，倒要祝福",
      en: "not rendering evil for evil, or insult for insult; but instead blessing" },
    keyVerses: ["3:8", "3:9", "3:10", "3:11", "3:12"],
    intro: {
      zh: "「總而言之，你們都要同心，彼此體恤，相愛如弟兄，存慈憐謙卑的心。」（3:8）3:10-12 引用詩篇 34:12-16。「福氣」（3:9）指將來的基業，也指現在的生活，各有強調。這段與耶穌在山上寶訓中的話（馬太福音 5:44）相近。",
      en: "“Finally, be all like-minded, compassionate, loving as brothers, tender hearted, courteous” (3:8). 3:10–12 quotes Psalm 34:12–16. “Blessing” (3:9) as future inheritance or present life is stressed differently. This is close to Jesus’s words in the Sermon on the Mount (Matthew 5:44)."
    },
    tip: {
      zh: "3:10-12 引用詩篇 34:12-16；「福氣」（3:9）指將來的基業，也指現在的生活，各有強調。",
      en: "3:10–12 quotes Psalm 34:12–16; “blessing” (3:9) as future inheritance or present life is stressed differently."
    },
    related: ["wives_and_husbands", "ready_to_answer", "christ_the_example", "foreigners_and_pilgrims"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "ready_to_answer", book: "1peter", no: 9, kind: "other", type: "vision", rarity: 4,
    zh: "常作準備，回答各人", en: "Always Ready to Give an Answer",
    tag: { zh: "有人問你們心中盼望的緣由", en: "A Reason for the Hope That Is in You" },
    role: { zh: "為義受苦與基督的得勝（3:13-22）", en: "Suffering for righteousness and Christ’s victory (3:13–22)" },
    ch: [3],
    passages: ["3:13-22"],
    moves: [
      { zh: "心裡尊主基督為聖", en: "Sanctify the Lord in Your Hearts", ref: "3:15",
        dzh: "只要心裡尊主基督為聖。有人問你們心中盼望的緣由，就要常作準備，以溫柔、敬畏的心回答各人；",
        den: "Sanctify the Lord God in your hearts; always be ready to give an answer to everyone who asks you a reason for the hope that is in you, with humility and fear;" },
      { zh: "義的代替不義的", en: "The Righteous for the Unrighteous", ref: "3:18",
        dzh: "因基督也曾一次為罪受苦，就是義的代替不義的，為要引我們到神面前。",
        den: "Because Christ also suffered for sins once, the righteous for the unrighteous, that he might bring you to God;" }
    ],
    traits: [
      { k: "strength", zh: "「你們就是為義受苦，也是有福的」（3:14）", en: "“Even if you should suffer for righteousness’ sake, you are blessed” (3:14)" },
      { k: "weakness", zh: "3:19-21 是新約最難解的段落之一", en: "3:19–21 is among the hardest New Testament passages" }
    ],
    lesson: {
      zh: "為義受苦也是有福的，不要怕人的威嚇（3:14）。實際的方法有兩個：心裡尊主基督為聖；有人問起，就以「溫柔、敬畏」的心，回答盼望的緣由（3:15）。見證的方式不是辯贏，而是良心無虧，使誣賴你們的人自覺羞愧（3:16）。支持的根據是基督：他曾一次為罪受苦，義的代替不義的，為要引我們到神面前，已經在神的右邊，天使和有權柄的都服從了他（3:18、22）。",
      en: "Suffering for righteousness is blessed, so do not fear their threats (3:14). Two practical means: sanctify Christ as Lord in your hearts, and when asked, answer for the hope in you “with humility and fear” (3:15). The way of witness is not winning arguments but a clear conscience so that slanderers are shamed (3:16). The ground is Christ: he suffered once for sins, the righteous for the unrighteous, to bring us to God, and is at God’s right hand with angels, authorities and powers subject to him (3:18, 22)."
    },
    quote: { ref: "3:15",
      zh: "有人問你們心中盼望的緣由，就要常作準備，以溫柔、敬畏的心回答各人",
      en: "always be ready to give an answer to everyone who asks you a reason concerning the hope that is in you" },
    keyVerses: ["3:13", "3:14", "3:15", "3:16", "3:17", "3:18", "3:19", "3:20", "3:21", "3:22"],
    intro: {
      zh: "「你們若是熱心行善，有誰害你們呢？」（3:13）3:19「他藉這靈曾去傳道給那些在監獄裡的靈聽」是新約最難解的經文之一，主要有三類讀法：基督死後下到陰間；基督藉聖靈在挪亞時代透過挪亞傳道；或基督升天時向墮落的天使宣告得勝。3:21 的「洗禮」與得救的關係，各傳統有不同看法。",
      en: "“Now who is he who will harm you, if you become imitators of that which is good?” (3:13). 3:19, “he also went and preached to the spirits in prison,” is among the hardest New Testament texts, with three main readings: Christ descending to the dead after death; Christ preaching through Noah by the Spirit in Noah’s day; or Christ proclaiming victory to fallen angels at his ascension. How baptism relates to salvation (3:21) traditions see differently."
    },
    tip: {
      zh: "3:19「去傳道給那些在監獄裡的靈聽」有三類主要讀法：基督死後下到陰間、基督藉聖靈在挪亞時代透過挪亞傳道、基督升天時向墮落的天使宣告得勝；3:21「洗禮」與得救的關係，各傳統有不同看法。",
      en: "“Preached to the spirits in prison” (3:19) has three main readings: Christ descending to the dead, preaching through Noah by the Spirit, or proclaiming victory to fallen angels; how baptism relates to salvation (3:21) traditions see differently."
    },
    related: ["bless_instead", "christ_the_example", "fiery_trial", "foreigners_and_pilgrims"]
  },

  // ── 010 ──────────────────────────────────────────────────────────────────
  {
    id: "fiery_trial", book: "1peter", no: 10, kind: "other", type: "power", rarity: 4,
    zh: "火煉的試驗", en: "The Fiery Trial",
    tag: { zh: "若為作基督徒受苦，卻不要羞恥", en: "If One Suffers as a Christian, Let Him Not Be Ashamed" },
    role: { zh: "與基督一同受苦（4:1-19）", en: "Sharing Christ’s sufferings (4:1–19)" },
    ch: [4],
    passages: ["4:1-19"],
    moves: [
      { zh: "不要以為奇怪", en: "Don’t Be Astonished", ref: "4:12-13",
        dzh: "親愛的弟兄啊，有火煉的試驗臨到你們，不要以為奇怪，倒要歡喜；因為你們是與基督一同受苦",
        den: "Beloved, don’t be astonished at the fiery trial, as though a strange thing happened to you. But because you partake of Christ’s sufferings, rejoice;" },
      { zh: "愛能遮掩許多的罪", en: "Love Covers a Multitude of Sins", ref: "4:8",
        dzh: "最要緊的是彼此切實相愛，因為愛能遮掩許多的罪。",
        den: "And above all things be earnest in your love among yourselves, for love covers a multitude of sins." }
    ],
    traits: [
      { k: "strength", zh: "「各人要照所得的恩賜彼此服事」（4:10）", en: "“As each has received a gift, employ it in serving one another” (4:10)" },
      { k: "identity", zh: "「審判要從神的家起首」（4:17）", en: "“Judgment [is] to begin with the household of God” (4:17)" }
    ],
    lesson: {
      zh: "彼得先說基督的心志：基督既在肉身受苦，你們也當以這樣的心志作兵器（4:1）；從前隨從外邦人行放蕩的事，已經夠了，所以他們見你們不同奔，就以為怪，毀謗你們（4:3-4）。然後是教會生活：謹慎警醒、切實相愛、互相款待、各人用恩賜服事（4:7-11）。苦難來了，「不要以為奇怪」，因為這是與基督一同受苦（4:12-13）；若為作基督徒受苦，不要羞恥，倒要歸榮耀給神（4:16）；一心為善，把自己的靈魂交給那信實的造化之主（4:19）。",
      en: "Peter first gives Christ’s mind: since Christ suffered in the flesh, arm yourselves with the same mind (4:1); you have spent enough time in the Gentiles’ way, so they think it strange you don’t join them and slander you (4:3–4). Then church life: be sober and watchful, love earnestly, show hospitality, serve with gifts (4:7–11). When suffering comes, “don’t be astonished,” because you are partaking in Christ’s sufferings (4:12–13); if you suffer as a Christian, don’t be ashamed but glorify God (4:16); keep doing good and entrust your souls to a faithful Creator (4:19)."
    },
    quote: { ref: "4:16",
      zh: "若為作基督徒受苦，卻不要羞恥，倒要因這名歸榮耀給神",
      en: "if one of you suffers for being a Christian, let him not be ashamed; but let him glorify God in this matter" },
    keyVerses: ["4:1", "4:2", "4:3", "4:4", "4:7", "4:8", "4:9", "4:10", "4:12", "4:13", "4:16", "4:17", "4:19"],
    intro: {
      zh: "「基督既在肉身受苦，你們也當將這樣的心志作為兵器。」（4:1）4:16 的「基督徒」這個名稱，新約只出現三次（使徒行傳 11:26；26:28；彼前 4:16），原本可能是外人的稱呼。4:6「死人也曾有福音傳給他們」與 3:19 一樣是難解的經文，有不同讀法。4:8 引用箴言 10:12。",
      en: "“Therefore, since Christ suffered for us in the flesh, arm yourselves also with the same mind” (4:1). The name “Christian” (4:16) appears only three times in the New Testament (Acts 11:26; 26:28; 1 Peter 4:16), perhaps originally an outsiders’ label. 4:6, “the Good News was preached even to the dead,” is, like 3:19, a hard text with different readings. 4:8 quotes Proverbs 10:12."
    },
    tip: {
      zh: "「基督徒」（4:16）一詞在新約只出現三次，原本可能是外人的稱呼；4:6「死人也曾有福音傳給他們」是難解的經文，有不同讀法（已經死去的信徒，或屬靈上死的人）；4:8 引用箴言 10:12。",
      en: "“Christian” (4:16) appears only three times in the New Testament, perhaps first an outsiders’ label; “the Good News was preached even to the dead” (4:6) is a hard text with different readings (believers who had died, or the spiritually dead); 4:8 quotes Proverbs 10:12."
    },
    related: ["ready_to_answer", "living_hope", "shepherd_the_flock", "cast_your_anxiety"]
  },

  // ── 011 ──────────────────────────────────────────────────────────────────
  {
    id: "shepherd_the_flock", book: "1peter", no: 11, kind: "other", type: "harvest", rarity: 4,
    zh: "務要牧養神的群羊", en: "Shepherd the Flock of God",
    tag: { zh: "到了牧長顯現的時候，你們必得永不衰殘的榮耀冠冕", en: "When the Chief Shepherd Is Revealed, You Will Receive the Crown of Glory" },
    role: { zh: "給長老的勸勉（5:1-5）", en: "Exhortation to the elders (5:1–5)" },
    ch: [5],
    passages: ["5:1-5"],
    moves: [
      { zh: "出於甘心，不是勉強", en: "Willingly, Not Under Compulsion", ref: "5:2",
        dzh: "務要牧養在你們中間神的群羊，按著神旨意照管他們；不是出於勉強，乃是出於甘心；也不是因為貪財，乃是出於樂意；",
        den: "Shepherd the flock of God which is among you, exercising the oversight, not under compulsion, but voluntarily, not for dishonest gain, but willingly;" },
      { zh: "永不衰殘的冠冕", en: "The Crown of Glory", ref: "5:4",
        dzh: "到了牧長顯現的時候，你們必得那永不衰殘的榮耀冠冕。",
        den: "When the chief Shepherd is revealed, you will receive the crown of glory that doesn’t fade away." }
    ],
    traits: [
      { k: "strength", zh: "稱自己為「同作長老的」，又是「基督受苦的見證」（5:1）", en: "Calls himself “a fellow elder” and “a witness of the sufferings of Christ” (5:1)" },
      { k: "weakness", zh: "「不是轄制所託付你們的」（5:3）", en: "“Neither as lording it over those entrusted to you” (5:3)" }
    ],
    lesson: {
      zh: "彼得對長老說話時，沒有以使徒的高位自居，而是說：「我這作長老、作基督受苦的見證」，與你們「同作長老的」（5:1）。他要長老牧養神的群羊，三個「不是……乃是……」：不是勉強，乃是甘心；不是貪財，乃是樂意；不是轄制，乃是作群羊的榜樣（5:2-3）。最終的牧者是基督：到了牧長顯現的時候，必得永不衰殘的冠冕（5:4）。眾人都要以謙卑束腰（5:5）。",
      en: "Peter does not speak to elders from an apostle’s height but as “a fellow elder, and a witness of the sufferings of Christ” (5:1). He asks elders to shepherd God’s flock with three “not… but”: not under compulsion but willingly; not for gain but eagerly; not lording it over them but being examples (5:2–3). The ultimate shepherd is Christ: when the chief Shepherd is revealed they will receive an unfading crown (5:4). All are to clothe themselves with humility (5:5)."
    },
    quote: { ref: "5:3",
      zh: "也不是轄制所託付你們的，乃是作群羊的榜樣",
      en: "neither as lording it over those entrusted to you, but making yourselves examples to the flock" },
    keyVerses: ["5:1", "5:2", "5:3", "5:4", "5:5"],
    intro: {
      zh: "「我這作長老、作基督受苦的見證、同享後來所要顯現之榮耀的，勸你們中間與我同作長老的人。」（5:1）「牧養」（poimaino）、「照管」（episkopeo，監督之意）與「長老」（presbyteros）在這裡是同一個職分的幾個面向。5:5「年幼的」指年輕人，還是教會中的一般會眾（相對於長老），有不同讀法。5:5 引用箴言 3:34。",
      en: "“Therefore I exhort the elders among you, as a fellow elder, and a witness of the sufferings of Christ, and who will also share in the glory that will be revealed” (5:1). “Shepherd” (poimaino), “exercising oversight” (episkopeo) and “elder” (presbyteros) are here aspects of the same office. “The younger” (5:5) as young people or the congregation in general (as against elders) is read differently. 5:5 quotes Proverbs 3:34."
    },
    tip: {
      zh: "5:1「同作長老的」是彼得不以使徒的高位自居；「牧養」「照管」（監督）與「長老」在這裡是同一個職分的幾個面向；5:5「年幼的」指年輕人，或指一般會眾，有不同讀法。",
      en: "“A fellow elder” (5:1) shows Peter not exalting his apostleship; “shepherd,” “oversight” and “elder” are aspects of one office here; “the younger” (5:5) as young people or the congregation generally is read differently."
    },
    related: ["fiery_trial", "cast_your_anxiety", "living_stones", "christ_the_example"]
  },

  // ── 012 ──────────────────────────────────────────────────────────────────
  {
    id: "cast_your_anxiety", book: "1peter", no: 12, kind: "other", type: "heaven", rarity: 5,
    zh: "將一切的憂慮卸給神", en: "Casting All Your Worries on Him",
    tag: { zh: "那賜諸般恩典的神，必要親自成全你們", en: "The God of All Grace Will Himself Perfect You" },
    role: { zh: "謙卑與警醒（5:6-11）", en: "Humility and watchfulness (5:6–11)" },
    ch: [5],
    passages: ["5:6-11"],
    moves: [
      { zh: "憂慮卸給神", en: "Cast Your Worries on Him", ref: "5:7",
        dzh: "你們要將一切的憂慮卸給神，因為他顧念你們。",
        den: "Casting all your worries on him, because he cares for you." },
      { zh: "吼叫的獅子", en: "A Roaring Lion", ref: "5:8",
        dzh: "務要謹守，警醒。因為你們的仇敵魔鬼，如同吼叫的獅子，遍地遊行，尋找可吞吃的人。",
        den: "Be sober and self-controlled. Be watchful. Your adversary, the devil, walks around like a roaring lion, seeking whom he may devour." }
    ],
    traits: [
      { k: "strength", zh: "「那賜諸般恩典的神……必要親自成全你們，堅固你們」（5:10）", en: "“The God of all grace… will himself perfect, establish, strengthen you” (5:10)" },
      { k: "weakness", zh: "「你們的仇敵魔鬼，如同吼叫的獅子」（5:8）", en: "“Your adversary, the devil, walks around like a roaring lion” (5:8)" }
    ],
    lesson: {
      zh: "謙卑與信靠連在一起：「要自卑，服在神大能的手下」（5:6），然後「將一切的憂慮卸給神，因為他顧念你們」（5:7）。同時又要警醒：仇敵如同吼叫的獅子，要用堅固的信心抵擋，並且記得「你們在世上的眾弟兄也是經歷這樣的苦難」（5:8-9）。最後的保證：「那賜諸般恩典的神……等你們暫受苦難之後，必要親自成全你們，堅固你們，賜力量給你們」（5:10）。",
      en: "Humility and trust belong together: “humble yourselves under the mighty hand of God” (5:6), then “casting all your worries on him, because he cares for you” (5:7). At the same time, be watchful: the adversary is like a roaring lion, to be withstood with firm faith, remembering that “your brothers who are in the world are undergoing the same sufferings” (5:8–9). The final assurance: “the God of all grace… after you have suffered a little while, [will] perfect, establish, strengthen, and settle you” (5:10)."
    },
    quote: { ref: "5:7",
      zh: "你們要將一切的憂慮卸給神，因為他顧念你們",
      en: "casting all your worries on him, because he cares for you" },
    keyVerses: ["5:6", "5:7", "5:8", "5:9", "5:10", "5:11"],
    intro: {
      zh: "「所以，你們要自卑，服在神大能的手下，到了時候，他必叫你們升高。」（5:6）5:8 的「魔鬼」原文是 diabolos（誣告者），「仇敵」原文是 antidikos（對方的訴訟人）。5:10 的「暫受苦難」，是從永恆的角度來說「暫時」。",
      en: "“Humble yourselves therefore under the mighty hand of God, that he may exalt you in due time” (5:6). “Devil” in 5:8 is diabolos (slanderer) and “adversary” antidikos (an opposing party in a lawsuit). “A little while” (5:10) is “little” from the standpoint of eternity."
    },
    tip: {
      zh: "5:8 的「仇敵」（antidikos）原是訴訟中的對方，「魔鬼」（diabolos）是誣告者；5:10 的「暫受苦難」是從永恆的角度說「暫時」；5:5 引用箴言 3:34（參雅各書 4:6）。",
      en: "“Adversary” (antidikos, 5:8) was originally an opposing party in a lawsuit and “devil” (diabolos) is slanderer; “a little while” (5:10) is from the standpoint of eternity; 5:5 quotes Proverbs 3:34 (compare James 4:6)."
    },
    related: ["shepherd_the_flock", "living_hope", "fiery_trial", "peter_to_the_scattered"]
  }

);
