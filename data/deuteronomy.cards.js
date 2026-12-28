// 聖經人物卡 · 申命記 (Deuteronomy) — book info + cards.
// Verse text comes from data/deuteronomy.text.js (和合本 + World English Bible, both public domain) and the 當代譯本 layer in
// data/deuteronomy.ccb.js; `quote.zh` / `quote.en` are excerpts that scripts/validate.js checks against the first two.
// External references (Josh 6–11; Judg 1; 2 Kgs 22–23; Matt 4:4, 22:37; Mark 12:29–30; Luke 4:4; John 1:21, 6:14; Acts 3:22–23, 7:37;
// Rom 10:6–8; 1 Cor 9:9; Heb 3:5; Jude 9; Rev 15:3) appear in prose only.
// Flagged rather than decided: authorship and date (Mosaic, or composed and edited later, including the link to Josiah's
// reform), the translation of the Shema (6:4), the herem ("the ban") on the Canaanites (7:1–2; 20:16–18) and how Jewish
// and Christian readers handle it, the identity of the "prophet like Moses" (18:15), the death of Moses (34) as written
// by Moses or added, and the place of Mount Nebo.

window.BOOKS.push({
  id: "deuteronomy",
  zh: "申命記", en: "Deuteronomy", abbr: { zh: "申", en: "Deut" },
  chapters: 34,
  order: 5, section: { zh: "律法書", en: "Law" },
  fan: ["hear_o_israel", "choose_life", "death_of_moses"],
  summary: {
    zh: "申命記的名字意思是「第二次的律法」。以色列人站在約旦河東的摩押平原，進入應許地之前，年老的摩西對新的一代發表了三篇告別講道：第 1–4 章回顧四十年的路；第 5–26 章重述律法，核心是「以色列啊，你要聽！耶和華─我們神是獨一的主。你要盡心、盡性、盡力愛耶和華─你的神」（6:4-5）；第 27–30 章是立約、祝福與咒詛，最後呼籲「你要揀選生命」（30:19）；第 31–34 章，約書亞接任，摩西唱完他的歌，為各支派祝福，登上尼波山，看見應許地，就在那裡去世。全書的氣氛是一位牧者最後的叮嚀：記住，不要忘記，愛神，並愛窮人與寄居的。",
    en: "The name Deuteronomy means “second law.” On the plains of Moab, east of the Jordan and on the brink of the promised land, the aged Moses gives the new generation three farewell addresses: chapters 1–4 look back over the forty years; chapters 5–26 restate the law, whose core is “Hear, Israel: Yahweh is our God. Yahweh is one. You shall love Yahweh your God with all your heart, with all your soul, and with all your might” (6:4–5); chapters 27–30 are the covenant ceremony with blessings and curses, ending in the call “choose life” (30:19); in chapters 31–34 Joshua takes over, Moses sings his song, blesses the tribes, climbs Mount Nebo, sees the land, and dies there. The mood is a shepherd’s last charge: remember, do not forget, love God, and love the poor and the foreigner."
  },
  outline: [
    { zh: "摩西回顧：從何烈山出發", en: "Moses looks back: leaving Horeb" },
    { zh: "繞過以東與摩押；戰勝西宏", en: "Skirting Edom and Moab; victory over Sihon" },
    { zh: "戰勝噩；摩西求入地被拒", en: "Victory over Og; Moses’ request refused" },
    { zh: "要聽從；神離他們這麼近", en: "Obey; how near God is to them" },
    { zh: "十誡重述", en: "The Ten Commandments restated" },
    { zh: "以色列啊，你要聽！", en: "Hear, Israel!" },
    { zh: "揀選不是因為你們人多", en: "Chosen, not because you were many" },
    { zh: "不要忘記耶和華；嗎哪", en: "Do not forget Yahweh; the manna" },
    { zh: "金牛犢的回顧", en: "Remembering the golden calf" },
    { zh: "兩塊新版；割去心裡的污穢", en: "The new tablets; circumcise your heart" },
    { zh: "愛神守約；祝福與咒詛", en: "Love and obedience; blessing and curse" },
    { zh: "唯一的敬拜之處", en: "The one place of worship" },
    { zh: "引誘人拜別神的先知", en: "Prophets who lead astray" },
    { zh: "潔淨與不潔淨；十分之一", en: "Clean and unclean; tithes" },
    { zh: "豁免年；向窮人鬆開手", en: "The year of release; open your hand to the poor" },
    { zh: "三大節期；審判官", en: "The three feasts; judges" },
    { zh: "王的律例", en: "The law of the king" },
    { zh: "利未人；一位像摩西的先知", en: "The Levites; a prophet like Moses" },
    { zh: "逃城；證人", en: "Cities of refuge; witnesses" },
    { zh: "戰爭的條例", en: "Rules for war" },
    { zh: "各種案件的條例", en: "Laws on various cases" },
    { zh: "日常生活的條例", en: "Laws of daily life" },
    { zh: "會眾的資格；各種規定", en: "Membership of the assembly; assorted laws" },
    { zh: "離婚；工人的工價；孤兒寡婦", en: "Divorce; workers’ wages; orphans and widows" },
    { zh: "兄終弟及；亞瑪力人", en: "Levirate marriage; Amalek" },
    { zh: "初熟的果子；信仰告白", en: "Firstfruits; the creed" },
    { zh: "以巴路山上的石頭與咒詛", en: "The stones and curses on Mount Ebal" },
    { zh: "順服的福與背約的咒詛", en: "Blessings for obedience, curses for disobedience" },
    { zh: "摩押的約", en: "The covenant in Moab" },
    { zh: "你要揀選生命", en: "Choose life" },
    { zh: "約書亞接任；律法書", en: "Joshua succeeds; the book of the law" },
    { zh: "摩西之歌", en: "The Song of Moses" },
    { zh: "摩西為各支派祝福", en: "Moses blesses the tribes" },
    { zh: "摩西去世", en: "The death of Moses" }
  ],
  notes: {
    zh: "小提示：傳統認為申命記出於摩西；許多學者認為它與約西亞改革（王下 22–23）有關，成書與編輯的過程有不同看法。7:1-2 與 20:16-18 的「滅絕淨盡」（herem）在猶太教與基督教傳統中都是難題，常見的理解有：這是古代近東戰爭的修辭、限於特定的國民與時期，也有人認為它在道德上是難讀的經文；無論如何，它不是後世暴力的範本。34 章記摩西的死，傳統認為是約書亞所加。耶穌三次抵擋試探，引用的都是申命記（太 4:1-11）。",
    en: "Good to know: tradition holds Moses wrote Deuteronomy; many scholars connect it with Josiah’s reform (2 Kgs 22–23), and views on its composition and editing differ. The “ban” (herem) of 7:1–2 and 20:16–18 is a difficulty in both Jewish and Christian tradition; common readings are that it is ancient Near Eastern war rhetoric, limited to particular peoples and a particular time, while others find it morally hard; in any case it is no pattern for later violence. Chapter 34 records Moses’ death, traditionally thought added by Joshua. Jesus answers all three temptations with quotations from Deuteronomy (Matt 4:1–11)."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "hear_o_israel", book: "deuteronomy", no: 1, kind: "other", type: "faith", rarity: 6,
    zh: "以色列啊，你要聽", en: "Hear, O Israel",
    tag: { zh: "耶和華是獨一的主", en: "Yahweh Is One" },
    role: { zh: "「示瑪」：猶太教的信仰宣告（6:4-9）", en: "The Shema: Judaism’s confession of faith (6:4–9)" },
    ch: [6, 11],
    passages: ["6:1-9", "6:20-25", "11:18-21"],
    moves: [
      { zh: "獨一的主", en: "Yahweh Is One", ref: "6:4",
        dzh: "以色列啊，你要聽！耶和華─我們神是獨一的主。",
        den: "Hear, Israel: Yahweh is our God. Yahweh is one." },
      { zh: "盡心、盡性、盡力", en: "Heart, Soul and Might", ref: "6:5",
        dzh: "你要盡心、盡性、盡力愛耶和華─你的神。",
        den: "You shall love Yahweh your God with all your heart, with all your soul, and with all your might." }
    ],
    traits: [
      { k: "strength", zh: "把信仰放在家中：坐著、行路、躺下、起來都要談論（6:7）", en: "Faith at home: talk of it sitting, walking, lying down, rising (6:7)" },
      { k: "identity", zh: "耶穌稱它為「第一」的誡命（可 12:29-30）", en: "Jesus calls it the “first” commandment (Mark 12:29–30)" }
    ],
    lesson: {
      zh: "「示瑪」（Shema，「聽」）是猶太人每天早晚誦讀的話：「以色列啊，你要聽！耶和華─我們神是獨一的主。你要盡心、盡性、盡力愛耶和華─你的神」（6:4-5）。愛，是以「命令」的形式出現的，但它是在拯救之後（5:6），也是在家庭中傳承的：這些話要「記在心上，殷勤教訓你的兒女。無論你坐在家裡，行在路上，躺下，起來，都要談論」（6:6-7）。這也是日常的生活：寫在門框上，繫在手上、額上。耶穌被問「哪一條誡命是第一的」，就引用這一段（可 12:29-30）。",
      en: "The Shema (“Hear”) is what Jews recite morning and evening: “Hear, Israel: Yahweh is our God. Yahweh is one. You shall love Yahweh your God with all your heart, with all your soul, and with all your might” (6:4–5). Love comes in the form of a command, but after rescue (5:6) and passed on in the home: “These words… shall be on your heart; and you shall teach them diligently to your children, and shall talk of them when you sit in your house, and when you walk by the way, and when you lie down, and when you rise up” (6:6–7). They are written on doorposts and bound on hand and forehead. Asked which commandment is first, Jesus quotes this passage (Mark 12:29–30)."
    },
    quote: { ref: "6:4",
      zh: "以色列啊，你要聽！耶和華─我們神是獨一的主",
      en: "Hear, Israel: Yahweh is our God. Yahweh is one" },
    keyVerses: ["6:4", "6:5", "6:6", "6:7", "6:8", "6:9", "6:12", "6:20", "6:21", "11:18"],
    intro: {
      zh: "「耶和華─我們神是獨一的主。」（6:4）希伯來文這句話可以譯為「耶和華是我們的神，耶和華是一」或「耶和華是我們的神，唯獨耶和華」，翻譯有不同的選擇。基督教傳統中，三位一體是否與這個「一」相容，是神學的討論；耶穌引用這段時，並沒有改變它。",
      en: "“Yahweh is our God. Yahweh is one” (6:4). The Hebrew can be rendered “Yahweh our God, Yahweh is one,” or “Yahweh our God, Yahweh alone,” and translators choose differently. How the Christian doctrine of the Trinity relates to this “one” is a theological discussion; Jesus quotes the passage without changing it."
    },
    tip: {
      zh: "示瑪的翻譯有不同的選擇（「是一」或「唯獨」）；猶太人至今每天誦讀。",
      en: "The Shema’s translation varies (“is one” or “alone”); Jews still recite it daily."
    },
    related: ["chosen_not_because_you_are_great", "circumcise_your_heart", "man_does_not_live_by_bread_alone", "choose_life"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "chosen_not_because_you_are_great", book: "deuteronomy", no: 2, kind: "other", type: "love", rarity: 4,
    zh: "揀選不是因為你們人多", en: "Chosen Not for Your Numbers",
    tag: { zh: "只因耶和華愛你們", en: "Because Yahweh Loves You" },
    role: { zh: "神為什麼揀選以色列（7:6-11）", en: "Why God chose Israel (7:6–11)" },
    ch: [7, 9],
    passages: ["7:6-11", "9:4-6"],
    moves: [
      { zh: "人數在萬民中最少", en: "The Fewest of All Peoples", ref: "7:7",
        dzh: "耶和華專愛你們，揀選你們，並非因你們的人數多於別民。",
        den: "Yahweh didn’t set his love on you, nor choose you, because you were more in number than any people; for you were the fewest of all peoples" },
      { zh: "信實的神", en: "The Faithful God", ref: "7:9",
        dzh: "他是神，是信實的神；向愛他、守他誡命的人守約，施慈愛，直到千代。",
        den: "Yahweh your God himself is God, the faithful God, who keeps covenant and loving kindness with them who love him and keep his commandments to a thousand generations" }
    ],
    traits: [
      { k: "strength", zh: "揀選源於愛與誓約，不是百姓的長處（7:8）", en: "Choice rooted in love and oath, not Israel’s merit (7:8)" },
      { k: "identity", zh: "「聖潔的民」，特作自己的子民（7:6）", en: "“A holy people,” God’s own possession (7:6)" }
    ],
    lesson: {
      zh: "摩西提醒新一代：「耶和華專愛你們，揀選你們，並非因你們的人數多於別民，原來你們的人數在萬民中是最少的。只因耶和華愛你們，又因要守他向你們列祖所起的誓，就用大能的手領你們出來」（7:7-8）。第 9 章又說：進入這地，不是因為你們的義，而是因為神的應許與那些國民的邪惡，「你們原是硬著頸項的百姓」（9:6）。被揀選不是驕傲的理由，而是被愛與被託付。保羅在羅馬書 9–11 章把這個思想繼續下去。",
      en: "Moses reminds the new generation: “Yahweh didn’t set his love on you, nor choose you, because you were more in number than any people; for you were the fewest of all peoples: but because Yahweh loves you, and because he desires to keep the oath which he swore to your fathers, Yahweh has brought you out with a mighty hand” (7:7–8). Chapter 9 adds: you enter the land not for your righteousness but because of God’s promise, and “you are a stiff-necked people” (9:6). Being chosen is no ground for pride; it is being loved and entrusted. Paul continues the thought in Romans 9–11."
    },
    quote: { ref: "7:8",
      zh: "只因耶和華愛你們，又因要守他向你們列祖所起的誓",
      en: "but because Yahweh loves you, and because he desires to keep the oath which he swore to your fathers" },
    keyVerses: ["7:6", "7:7", "7:8", "7:9", "7:12", "9:4", "9:5", "9:6"],
    intro: {
      zh: "「你歸耶和華─你神為聖潔的民。」（7:6）「揀選」在聖經裡是為了服事（創 12:3；賽 49:6），不是為了特權；基督徒如何理解以色列與教會的關係，有不同的神學看法，保羅在羅馬書 9–11 章討論了這個問題。",
      en: "“You are a holy people to Yahweh your God” (7:6). In the Bible choice is for service (Gen 12:3; Isa 49:6), not privilege; how Christians understand the relation of Israel and the church differs in theology, and Paul discusses it in Romans 9–11."
    },
    tip: {
      zh: "被揀選是為了服事，不是特權；以色列與教會的關係，基督徒神學有不同看法（羅馬書 9–11 章）。",
      en: "Election is for service, not privilege; Christians see the relation of Israel and the church differently (Rom 9–11)."
    },
    related: ["hear_o_israel", "the_ban_on_canaan", "man_does_not_live_by_bread_alone", "choose_life"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "the_ban_on_canaan", book: "deuteronomy", no: 3, kind: "other", type: "power", rarity: 3,
    zh: "滅絕淨盡的命令", en: "The Ban on Canaan",
    tag: { zh: "一個難讀的命令", en: "A Hard Command" },
    role: { zh: "對迦南諸國的 herem（7:1-5；20:16-18）", en: "The herem on the nations of Canaan (7:1–5; 20:16–18)" },
    ch: [7, 20],
    passages: ["7:1-5", "20:10-18"],
    moves: [
      { zh: "滅絕淨盡", en: "Utterly Destroy", ref: "7:2",
        dzh: "那時你要把他們滅絕淨盡，不可與他們立約，也不可憐恤他們。",
        den: "then you shall utterly destroy them. You shall make no covenant with them, nor show mercy to them." },
      { zh: "為什麼", en: "Why", ref: "20:18",
        dzh: "免得他們教導你們學習一切可憎惡的事。",
        den: "that they not teach you to follow all their abominations, which they have done to their gods; so would you sin against Yahweh your God." }
    ],
    traits: [
      { k: "strength", zh: "目的是保護以色列免於拜偶像，不是種族的仇恨（7:4；20:18）", en: "Aimed at protecting Israel from idolatry, not ethnic hatred (7:4; 20:18)" },
      { k: "weakness", zh: "經文本身的道德重量，是舊約最難的問題之一", en: "The moral weight of the command is one of the hardest problems in the Old Testament" }
    ],
    lesson: {
      zh: "申命記命令以色列人：進入迦南時，對赫人、亞摩利人、迦南人等七個國民，要「滅絕淨盡」，不可立約，也不可憐恤（7:1-2；20:16-18）。理由是怕他們教導以色列學習「一切可憎惡的事」（20:18）。對遠方的城，則有先求和平的規定（20:10-15）。這是聖經中最難讀的經文之一。讀這段經文時，常有幾個要點：這是一次特定的歷史事件，不是永遠的命令；古代近東的戰爭語言常有誇張（書 10:40 說「滅盡」，但士師記 1 章顯示他們沒有滅盡）；經文自己也譴責以色列同樣的罪（申 28–32；耶 7）。有些人仍然認為它在道德上有難題，這是誠實的態度。它從不是後世任何暴力的範本。",
      en: "Deuteronomy commands Israel, on entering Canaan, to “utterly destroy” seven nations, to make no covenant and show no mercy (7:1–2; 20:16–18), lest they teach Israel “all their abominations” (20:18). Distant cities are first to be offered peace (20:10–15). It is among the hardest passages in the Bible. Common points in reading it: it concerns a particular historical event, not a permanent command; ancient Near Eastern war language was often exaggerated (Joshua 10:40 says “utterly destroyed,” yet Judges 1 shows they weren’t); Scripture itself condemns Israel for the same sins (Deut 28–32; Jer 7). Some still find it morally troubling, and that is an honest response. It is never a pattern for later violence."
    },
    quote: { ref: "7:2",
      zh: "那時你要把他們滅絕淨盡，不可與他們立約，也不可憐恤他們",
      en: "then you shall utterly destroy them. You shall make no covenant with them, nor show mercy to them" },
    keyVerses: ["7:1", "7:2", "7:3", "7:4", "7:5", "20:10", "20:16", "20:17", "20:18"],
    intro: {
      zh: "「其中凡有氣息的，一個不可存留。」（20:16）猶太與基督教傳統處理這段經文的方式不同：有人視為誇張的戰爭修辭，有人視為神對迦南邪惡的審判，也有人視為當時以色列人對神旨意的理解。無論如何，申命記 20:10-15 的和平條款、23:7 的「不可憎惡以東人與埃及人」，與耶穌的愛仇敵（太 5:44）都應該一起閱讀。",
      en: "“You shall save alive nothing that breathes” (20:16). Jewish and Christian traditions handle this passage differently: as hyperbolic war rhetoric, as God’s judgment on Canaanite wickedness, or as Israel’s understanding of God’s will at that time. In any case it should be read together with the peace terms of 20:10–15, “you shall not abhor an Edomite or an Egyptian” (23:7), and Jesus’ love for enemies (Matt 5:44)."
    },
    tip: {
      zh: "這是舊約最難讀的經文之一，有誇張修辭、審判、當時理解等不同的處理；它不是後世暴力的範本。",
      en: "A hard text, handled as war rhetoric, as judgment, or as Israel’s understanding at the time; it is no pattern for later violence."
    },
    related: ["chosen_not_because_you_are_great", "ebal_and_gerizim", "circumcise_your_heart", "justice_you_shall_pursue"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "man_does_not_live_by_bread_alone", book: "deuteronomy", no: 4, kind: "other", type: "harvest", rarity: 4,
    zh: "人活著不是單靠食物", en: "Not by Bread Alone",
    tag: { zh: "乃是靠耶和華口裡所出的一切話", en: "By Every Word from Yahweh’s Mouth" },
    role: { zh: "曠野的功課：不要忘記（8 章）", en: "The lesson of the wilderness: do not forget (ch. 8)" },
    ch: [8],
    passages: ["8:1-20"],
    moves: [
      { zh: "苦煉你，試驗你", en: "To Humble and to Test You", ref: "8:2",
        dzh: "你也要記念耶和華在曠野引導你這四十年，是要苦煉你，試驗你。",
        den: "You shall remember all the way which Yahweh your God has led you these forty years in the wilderness, that he might humble you, to prove you" },
      { zh: "謹慎，免得忘記", en: "Beware Lest You Forget", ref: "8:11",
        dzh: "你要謹慎，免得忘記耶和華─你的神。",
        den: "Beware lest you forget Yahweh your God, in not keeping his commandments, and his ordinances, and his statutes" }
    ],
    traits: [
      { k: "strength", zh: "苦難成為教導：嗎哪教人「靠神口裡所出的話」（8:3）", en: "Hardship as teacher: manna teaches reliance on “every word” from God (8:3)" },
      { k: "weakness", zh: "豐足時更容易忘記神（8:12-14）", en: "Plenty makes forgetting God easier (8:12–14)" }
    ],
    lesson: {
      zh: "摩西叫以色列人回頭看曠野四十年：神「任你飢餓，將你和你列祖所不認識的嗎哪賜給你吃，使你知道，人活著不是單靠食物，乃是靠耶和華口裡所出的一切話」（8:3）。他們的衣服沒有穿破，腳也沒有腫（8:4）。接著，他警告：即將進入美地，那裡有麥子、大麥、葡萄、石榴、橄欖、蜂蜜；當你吃得飽足、房屋美好、金銀增多，就要「謹慎，免得忘記耶和華」（8:11-14）。困苦中人容易想起神，豐足時才是最大的試探。耶穌在曠野被魔鬼試探，第一次的回答就是引用 8:3（太 4:4）。",
      en: "Moses has Israel look back over the forty years: God “allowed you to be hungry, and fed you with manna, which you didn’t know, neither did your fathers know; that he might teach you that man does not live by bread only, but by everything that proceeds out of Yahweh’s mouth” (8:3). Their clothes did not wear out, their feet did not swell (8:4). Then comes the warning: they are about to enter a good land of wheat, barley, vines, pomegranates, olive oil and honey; when they have eaten and are full, built fine houses and multiplied silver and gold, they must “beware lest you forget Yahweh” (8:11–14). Hardship drives people to God; plenty is the greater test. Jesus answers the devil’s first temptation in the wilderness with 8:3 (Matt 4:4)."
    },
    quote: { ref: "8:3",
      zh: "人活著不是單靠食物，乃是靠耶和華口裡所出的一切話",
      en: "man does not live by bread only" },
    keyVerses: ["8:2", "8:3", "8:4", "8:7", "8:10", "8:11", "8:14", "8:17", "8:18"],
    intro: {
      zh: "「你要記念耶和華─你的神。」（8:18）申命記一再用「記念」與「不要忘記」：這是一本關於記憶的書。耶穌在試探中引用的三句話（太 4:4, 7, 10）全出於申命記（8:3；6:16；6:13）。",
      en: "“You shall remember Yahweh your God” (8:18). Deuteronomy keeps saying “remember” and “do not forget”: it is a book about memory. All three of Jesus’ answers in the temptation (Matt 4:4, 7, 10) come from Deuteronomy (8:3; 6:16; 6:13)."
    },
    tip: {
      zh: "耶穌在曠野受試探時三次回答，全出於申命記（8:3；6:16；6:13）。",
      en: "All three of Jesus’ answers in the temptation come from Deuteronomy (8:3; 6:16; 6:13)."
    },
    related: ["hear_o_israel", "circumcise_your_heart", "choose_life", "chosen_not_because_you_are_great"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "circumcise_your_heart", book: "deuteronomy", no: 5, kind: "other", type: "wisdom", rarity: 3,
    zh: "割去心裡的污穢", en: "Circumcise Your Heart",
    tag: { zh: "耶和華向你所要的是甚麼呢？", en: "What Does Yahweh Require of You?" },
    role: { zh: "神向以色列所要的（10:12-22）", en: "What God asks of Israel (10:12–22)" },
    ch: [10],
    passages: ["10:12-22"],
    moves: [
      { zh: "神所要的", en: "What God Requires", ref: "10:12",
        dzh: "只要你敬畏耶和華─你的神，遵行他的道，愛他，盡心盡性事奉他。",
        den: "what does Yahweh your God require of you, but to fear Yahweh your God, to walk in all his ways, and to love him" },
      { zh: "為孤兒寡婦伸冤", en: "Justice for the Fatherless", ref: "10:18",
        dzh: "他為孤兒寡婦伸冤，又憐愛寄居的，賜給他衣食。",
        den: "He does execute justice for the fatherless and widow, and loves the foreigner, in giving him food and clothing." }
    ],
    traits: [
      { k: "strength", zh: "把外在的順服，歸到內心的愛（10:12, 16）", en: "Turns outward obedience back to an inner love (10:12, 16)" },
      { k: "identity", zh: "神「不以貌取人，也不受賄賂」，愛寄居的（10:17-19）", en: "God “doesn’t respect persons, nor takes reward,” and loves the foreigner (10:17–19)" }
    ],
    lesson: {
      zh: "「以色列啊，現在耶和華─你神向你所要的是甚麼呢？只要你敬畏耶和華─你的神，遵行他的道，愛他，盡心盡性事奉他」（10:12）。接著是一個比喻：「所以你們要將心裡的污穢除掉，不可再硬著頸項」（10:16）；原文是「割去你們心上的包皮」。割禮是身體的記號，但神要的是心的順服（30:6；耶 4:4；羅 2:29）。這位神是「萬神之神，萬主之主」，卻「為孤兒寡婦伸冤，又憐愛寄居的」，所以百姓也要這樣憐愛寄居的，「因為你們在埃及地也作過寄居的」（10:17-19）。",
      en: "“Now, Israel, what does Yahweh your God require of you, but to fear Yahweh your God, to walk in all his ways, and to love him, and to serve Yahweh your God with all your heart and with all your soul” (10:12). Then a metaphor: “Circumcise therefore the foreskin of your heart, and be no more stiff-necked” (10:16). Circumcision is a bodily sign, but what God wants is a heart yielded to him (30:6; Jer 4:4; Rom 2:29). This God is “God of gods, and Lord of lords,” yet “executes justice for the fatherless and widow, and loves the foreigner,” so Israel must also love the foreigner, “for you were foreigners in the land of Egypt” (10:17–19)."
    },
    quote: { ref: "10:16",
      zh: "所以你們要將心裡的污穢除掉，不可再硬著頸項",
      en: "Circumcise therefore the foreskin of your heart, and be no more stiff-necked" },
    keyVerses: ["10:12", "10:13", "10:16", "10:17", "10:18", "10:19", "10:20", "10:21"],
    intro: {
      zh: "「這是你的讚美，也是你的神。」（10:21）這一段把「敬畏」「愛」「事奉」「遵守」放在一起，是申命記神學的摘要；彌迦書 6:8 的「行公義，好憐憫，存謙卑的心，與你的神同行」與它相近。",
      en: "“He is your praise, and he is your God” (10:21). This passage joins fear, love, service and obedience, a summary of Deuteronomy’s theology; Micah 6:8, “to act justly, to love mercy, and to walk humbly with your God,” is close to it."
    },
    tip: {
      zh: "「割去心上的包皮」的意象，在耶利米書 4:4 與羅馬書 2:29 再出現；彌迦書 6:8 與本段相近。",
      en: "“Circumcise the heart” returns in Jeremiah 4:4 and Romans 2:29; Micah 6:8 is close to this passage."
    },
    related: ["hear_o_israel", "man_does_not_live_by_bread_alone", "year_of_release", "justice_you_shall_pursue"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "year_of_release", book: "deuteronomy", no: 6, kind: "other", type: "love", rarity: 3,
    zh: "豁免年與窮人", en: "The Year of Release",
    tag: { zh: "總要向他鬆開手", en: "Open Your Hand to Him" },
    role: { zh: "債務的豁免與對窮人的慷慨（15 章）", en: "Debt release and generosity to the poor (ch. 15)" },
    ch: [15],
    passages: ["15:1-18"],
    moves: [
      { zh: "不可忍著心", en: "Do Not Harden Your Heart", ref: "15:7",
        dzh: "你弟兄中若有一個窮人，你不可忍著心、揝著手不幫補你窮乏的弟兄。",
        den: "If a poor man, one of your brothers, is with you within any of your gates in your land which Yahweh your God gives you, you shall not harden your heart" },
      { zh: "鬆開手", en: "Open Your Hand", ref: "15:8",
        dzh: "總要向他鬆開手，照他所缺乏的借給他，補他的不足。",
        den: "but you shall surely open your hand to him, and shall surely lend him sufficient for his need, which he lacks." }
    ],
    traits: [
      { k: "strength", zh: "每第七年免除債務，使窮人重新開始（15:1-2）", en: "Debts cancelled every seventh year so the poor can start over (15:1–2)" },
      { k: "identity", zh: "理想是「沒有窮人」，現實是「窮人永不斷絕」（15:4, 11）", en: "The ideal is “no poor”; the reality is “the poor will never cease” (15:4, 11)" }
    ],
    lesson: {
      zh: "每七年的末了，債務要「豁免」（15:1-2）。理想是：「在你們中間沒有窮人了」（15:4）；但摩西也很現實：「原來那地上的窮人永不斷絕；所以我吩咐你說：總要向你地上困苦窮乏的弟兄鬆開手」（15:11）。有人會因為第七年快到了，就不願意借貸給窮人，摩西特別禁止這種「惡念」（15:9）。為奴的希伯來人，第七年也要釋放，並且要「厚厚地」給他資助，「因為你們在埃及地作過奴僕」（15:12-15）。耶穌說「你們常有窮人和你們同在」（太 26:11；可 14:7），也是回應這一節。",
      en: "At the end of every seventh year debts are to be released (15:1–2). The ideal is “there shall be no poor with you” (15:4); but Moses is also realistic: “the poor will never cease out of the land. Therefore I command you to surely open your hand to your brother, to your needy, and to your poor, in your land” (15:11). Some would refuse a loan when the seventh year is near; Moses forbids that “wicked thought” (15:9). A Hebrew slave must be freed in the seventh year and supplied generously, “for you were a slave in Egypt” (15:12–15). Jesus’ words “you always have the poor with you” (Matt 26:11; Mark 14:7) echo this verse."
    },
    quote: { ref: "15:11",
      zh: "那地上的窮人永不斷絕；所以我吩咐你說",
      en: "the poor will never cease out of the land. Therefore I command you to surely open your hand" },
    keyVerses: ["15:1", "15:2", "15:4", "15:7", "15:8", "15:9", "15:11", "15:12", "15:15"],
    intro: {
      zh: "「總要向他鬆開手。」（15:8）這條例與利未記 25 章的禧年相似，但不是同一件事。「沒有窮人」（15:4）與「窮人永不斷絕」（15:11）如何同時成立，有不同解釋：前者是順服時的理想，後者是對現實的承認。",
      en: "“You shall surely open your hand to him” (15:8). This law resembles the Jubilee of Leviticus 25 but isn’t the same. How “no poor” (15:4) and “the poor will never cease” (15:11) stand together is explained in different ways: the first as the ideal of obedience, the second as an acknowledgement of reality."
    },
    tip: {
      zh: "「沒有窮人」與「窮人永不斷絕」如何同時成立，有不同解釋（理想與現實）。",
      en: "How “no poor” and “the poor will never cease” fit together is explained in different ways (ideal and reality)."
    },
    related: ["circumcise_your_heart", "justice_you_shall_pursue", "hear_o_israel", "chosen_not_because_you_are_great"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "justice_you_shall_pursue", book: "deuteronomy", no: 7, kind: "other", type: "wisdom", rarity: 2,
    zh: "你要追求至公至義", en: "Justice, Justice",
    tag: { zh: "不可屈枉正直，不可受賄賂", en: "Do Not Pervert Justice or Take a Bribe" },
    role: { zh: "審判官與司法的原則（16:18-20；19 章）", en: "Judges and the principles of justice (16:18–20; ch. 19)" },
    ch: [16, 19],
    passages: ["16:18-20", "19:1-21"],
    moves: [
      { zh: "不可看人的外貌", en: "No Partiality", ref: "16:19",
        dzh: "不可屈枉正直；不可看人的外貌。也不可受賄賂。",
        den: "You shall not pervert justice. You shall not show partiality. You shall not take a bribe" },
      { zh: "追求至公至義", en: "Follow What Is Altogether Just", ref: "16:20",
        dzh: "你要追求至公至義，好叫你存活，承受耶和華─你神所賜你的地。",
        den: "You shall follow that which is altogether just, that you may live, and inherit the land which Yahweh your God gives you." }
    ],
    traits: [
      { k: "strength", zh: "「賄賂能叫智慧人的眼變瞎了」（16:19）", en: "“A bribe blinds the eyes of the wise” (16:19)" },
      { k: "identity", zh: "逃城保護誤殺人的人（19:1-13）；至少要兩三個證人（19:15）", en: "Cities of refuge for the accidental killer (19:1–13); at least two or three witnesses (19:15)" }
    ],
    lesson: {
      zh: "「你要在各城裡，按著各支派設立審判官和官長」，他們要照公義判斷（16:18）。三條規矩：不可屈枉正直，不可看人的外貌，不可受賄賂，因為「賄賂能叫智慧人的眼變瞎了，又能顛倒義人的話」（16:19）。原文「公義，公義，你要追求」，重複的語氣（tzedek, tzedek tirdof）。19 章設立逃城，保護無意殺人的人，使流無辜人的血不致發生；又規定：「不可憑一個人的口作見證，必須憑兩三個人」（19:15）。一個社會的信仰，在法庭上也要看得見。",
      en: "“You shall make judges and officers in all your gates… according to your tribes; and they shall judge the people with righteous judgment” (16:18). Three rules: do not pervert justice, show partiality or take a bribe, “for a bribe blinds the eyes of the wise, and perverts the words of the righteous” (16:19). The Hebrew repeats: tzedek, tzedek tirdof, “justice, justice you shall pursue.” Chapter 19 sets up cities of refuge for the person who kills unintentionally, so that innocent blood is not shed, and requires “at the mouth of two witnesses, or at the mouth of three witnesses” (19:15). A society’s faith must show in its courts."
    },
    quote: { ref: "16:20",
      zh: "你要追求至公至義，好叫你存活",
      en: "You shall follow that which is altogether just, that you may live" },
    keyVerses: ["16:18", "16:19", "16:20", "19:2", "19:10", "19:15", "19:21"],
    intro: {
      zh: "「你要追求至公至義。」（16:20）19:21 的「以命償命，以眼還眼」是司法的原則，限制報復，不是鼓勵（參利 24:20）。逃城的制度，使「報血仇的人」不能不經審判就殺人。",
      en: "“You shall follow that which is altogether just” (16:20). “Life for life, eye for eye” (19:21) is a judicial principle, limiting rather than encouraging revenge (cf. Lev 24:20). Cities of refuge keep the “avenger of blood” from killing without a trial."
    },
    tip: {
      zh: "「以眼還眼」是司法的原則，限制報復；逃城使報血仇的人不能不經審判就殺人。",
      en: "“Eye for eye” is a judicial principle limiting revenge; cities of refuge stopped the blood-avenger from killing without trial."
    },
    related: ["year_of_release", "the_king_law", "the_ban_on_canaan", "circumcise_your_heart"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "the_king_law", book: "deuteronomy", no: 8, kind: "other", type: "power", rarity: 3,
    zh: "王的律例", en: "The Law of the King",
    tag: { zh: "要平生誦讀這律法書", en: "He Shall Read It All the Days of His Life" },
    role: { zh: "以色列的王要受律法約束（17:14-20）", en: "Israel’s king under the law (17:14–20)" },
    ch: [17],
    passages: ["17:14-20"],
    moves: [
      { zh: "耶和華所揀選的", en: "Whom Yahweh Chooses", ref: "17:15",
        dzh: "你總要立耶和華─你神所揀選的人為王。必從你弟兄中立一人。",
        den: "you shall surely set him king over yourselves, whom Yahweh your God chooses. You shall set as king over you one from among your brothers." },
      { zh: "抄錄律法書", en: "Write a Copy of the Law", ref: "17:18",
        dzh: "他登了國位，就要將這律法書，為自己抄錄一本。",
        den: "when he sits on the throne of his kingdom, that he shall write himself a copy of this law in a book" }
    ],
    traits: [
      { k: "strength", zh: "王也在律法之下，不在其上（17:18-20）", en: "The king too is under the law, not above it (17:18–20)" },
      { k: "weakness", zh: "不可多有馬匹、妻妾、金銀（17:16-17）；所羅門違反了三項", en: "Not to multiply horses, wives or gold (17:16–17); Solomon broke all three" }
    ],
    lesson: {
      zh: "摩西預見以色列有一天會說：「我要立王治理我，像四圍的國一樣」（17:14）。他沒有禁止，只是給了限制：王要是耶和華所揀選的，要是同胞，不可多有馬匹、妻妾與金銀（17:16-17）；他登基後，要親手抄錄一本律法書，「要平生誦讀，好學習敬畏耶和華」，免得「向弟兄心高氣傲」（17:18-20）。這是古代世界少見的王權：王也要受律法的約束。從撒母耳記到列王記，所羅門的馬匹、妻妾與金銀，正是這個律例被違反的歷史（王上 10–11）。",
      en: "Moses foresees that Israel will one day say, “I will set a king over me, like all the nations” (17:14). He doesn’t forbid it but sets limits: the king must be one Yahweh chooses, from among their brothers, and must not multiply horses, wives or silver and gold (17:16–17); on his throne he must write himself a copy of this law and “read from it all the days of his life, that he may learn to fear Yahweh,” so that his heart is “not lifted up above his brothers” (17:18–20). A rare conception of kingship in the ancient world: the king himself is bound by law. From Samuel through Kings, Solomon’s horses, wives and gold are the story of this law being broken (1 Kings 10–11)."
    },
    quote: { ref: "17:19",
      zh: "要平生誦讀，好學習敬畏耶和華─他的神",
      en: "he shall read from it all the days of his life; that he may learn to fear Yahweh his God" },
    keyVerses: ["17:14", "17:15", "17:16", "17:17", "17:18", "17:19", "17:20"],
    intro: {
      zh: "「他要平生誦讀，好學習敬畏耶和華。」（17:19）這個條例是以色列君主制的憲法，與撒母耳記上 8 章、12 章的討論有關：以色列要王是否本身就是拒絕神，有不同的讀法。",
      en: "“He shall read from it all the days of his life; that he may learn to fear Yahweh his God” (17:19). This law is something like a constitution for Israel’s monarchy, and relates to the debate in 1 Samuel 8 and 12; whether asking for a king was itself a rejection of God is read differently."
    },
    tip: {
      zh: "以色列要王是否本身就是拒絕神（撒上 8 章），有不同的讀法；所羅門違反了三項限制。",
      en: "Whether asking for a king was itself a rejection of God (1 Sam 8) is read differently; Solomon broke all three limits."
    },
    related: ["justice_you_shall_pursue", "prophet_like_moses", "joshua_commissioned", "ebal_and_gerizim"]
  },

  // ── 009 ──────────────────────────────────────────────────────────────────
  {
    id: "prophet_like_moses", book: "deuteronomy", no: 9, kind: "other", type: "vision", rarity: 4,
    zh: "像摩西的先知", en: "A Prophet Like Moses",
    tag: { zh: "我要將當說的話傳給他", en: "I Will Put My Words in His Mouth" },
    role: { zh: "神要興起先知（18:15-22）", en: "God will raise up a prophet (18:15–22)" },
    ch: [18, 34],
    passages: ["18:9-22", "34:10-12"],
    moves: [
      { zh: "興起一位先知", en: "A Prophet Will Be Raised", ref: "18:15",
        dzh: "耶和華─你的神要從你們弟兄中間給你興起一位先知，像我，你們要聽從他。",
        den: "Yahweh your God will raise up to you a prophet from among you, of your brothers, like me. You shall listen to him." },
      { zh: "把話放在他口中", en: "Words in His Mouth", ref: "18:18",
        dzh: "我要將當說的話傳給他；他要將我一切所吩咐的都傳給他們。",
        den: "I will put my words in his mouth, and he shall speak to them all that I shall command him." }
    ],
    traits: [
      { k: "strength", zh: "先知代替占卜與巫術，把神的話帶給人（18:9-14）", en: "A prophet instead of divination and sorcery brings God’s word (18:9–14)" },
      { k: "identity", zh: "辨別真假先知：預言不應驗的，是假先知（18:21-22）", en: "Test of a true prophet: a word that does not come true is false (18:21–22)" }
    ],
    lesson: {
      zh: "迦南人有占卜、觀兆、行巫術的人，神卻說：「耶和華─你的神要從你們弟兄中間給你興起一位先知，像我，你們要聽從他」（18:15）。這是因為以色列人在何烈山上，怕神的聲音，求摩西作中保（18:16-17）。神的應許是：「我要將當說的話傳給他；他要將我一切所吩咐的都傳給他們」（18:18）。辨別的標準是：先知奉耶和華的名所說的，若不應驗，就是假先知（18:22）。申命記 34:10 說：「以後以色列中再沒有興起先知像摩西的」；後來的猶太人與基督徒都在期待這位「像摩西」的先知（約 1:21；6:14；徒 3:22）。",
      en: "Canaan’s peoples have diviners, omen-readers and sorcerers, but God says, “Yahweh your God will raise up to you a prophet from among you, of your brothers, like me. You shall listen to him” (18:15). It came from Israel’s fear at Horeb, when they asked Moses to be mediator (18:16–17). God’s promise: “I will put my words in his mouth, and he shall speak to them all that I shall command him” (18:18). The test: if what a prophet says in Yahweh’s name does not come to pass, he is a false prophet (18:22). Deuteronomy 34:10 says no prophet has risen in Israel like Moses; later Jews and Christians both look for this prophet (John 1:21; 6:14; Acts 3:22)."
    },
    quote: { ref: "18:15",
      zh: "耶和華─你的神要從你們弟兄中間給你興起一位先知，像我，你們要聽從他",
      en: "Yahweh your God will raise up to you a prophet from among you, of your brothers, like me" },
    keyVerses: ["18:9", "18:10", "18:15", "18:16", "18:17", "18:18", "18:19", "18:20", "18:22", "34:10"],
    intro: {
      zh: "「一位先知，像我。」（18:15）這是指一位先知（彌賽亞）、一連串的先知，還是任何一位忠心的先知，有不同的讀法。新約中彼得（徒 3:22）與司提反（徒 7:37）引用這段，把它應用在耶穌身上；猶太教傳統通常讀為先知的承接。",
      en: "“A prophet… like me” (18:15). Whether it means one prophet (the Messiah), a line of prophets, or any faithful prophet is read differently. In the New Testament Peter (Acts 3:22) and Stephen (Acts 7:37) apply it to Jesus; Jewish tradition usually reads it as prophetic succession."
    },
    tip: {
      zh: "「像摩西的先知」是指一位、一連串，還是任何忠心的先知，有不同讀法；使徒行傳 3 與 7 章應用在耶穌身上。",
      en: "Whether “a prophet like Moses” means one person, a line of prophets or any faithful prophet is read differently; Acts 3 and 7 apply it to Jesus."
    },
    related: ["the_king_law", "death_of_moses", "joshua_commissioned", "song_of_moses"]
  },

  // ── 010 ──────────────────────────────────────────────────────────────────
  {
    id: "ebal_and_gerizim", book: "deuteronomy", no: 10, kind: "other", type: "power", rarity: 3,
    zh: "以巴路山與基利心山", en: "Mount Ebal & Gerizim",
    tag: { zh: "順服的福，背約的咒詛", en: "Blessing for Obedience, Curse for Disobedience" },
    role: { zh: "進入應許地時立約的儀式（27–28 章）", en: "The covenant ceremony on entering the land (chs. 27–28)" },
    ch: [27, 28, 29],
    passages: ["27:1-26", "28:1-14", "29:1-15"],
    moves: [
      { zh: "兩座山", en: "Two Mountains", ref: "27:12",
        dzh: "西緬、利未、猶大、以薩迦、約瑟、便雅憫六個支派的人都要站在基利心山上為百姓祝福。",
        den: "These shall stand on Mount Gerizim to bless the people, when you have crossed over the Jordan: Simeon, Levi, Judah, Issachar, Joseph, and Benjamin." },
      { zh: "福必追隨你", en: "Blessings Will Overtake You", ref: "28:2",
        dzh: "你若聽從耶和華─你神的話，這以下的福必追隨你，臨到你身上。",
        den: "All these blessings will come upon you, and overtake you, if you listen to Yahweh’s voice." }
    ],
    traits: [
      { k: "strength", zh: "祝福在前：「福必追隨你」（28:1-14）", en: "Blessing comes first: “blessings will come upon you” (28:1–14)" },
      { k: "weakness", zh: "咒詛的篇幅較長，背約的後果一直到被擄（28:15-68）", en: "The curses run longer, ending in exile (28:15–68)" }
    ],
    lesson: {
      zh: "摩西吩咐：過約旦河之後，要在以巴路山上立大石，塗上石灰，寫上這律法的一切話，築壇獻祭（27:1-8）。六個支派站在基利心山上祝福，六個站在以巴路山上宣告咒詛，利未人高聲念出十二條咒詛，百姓每次答「阿們」（27:11-26）。第 28 章是更長的祝福與咒詛：順服的人，在城、在田、出入都蒙福；背約的人，疾病、饑荒、敗仗與被擄。這些話在後來的歷史成為被擄的解釋（王下 17；但 9）。約書亞記 8:30-35 記載了這個儀式被實行。",
      en: "Moses orders that after crossing the Jordan Israel set up large stones on Mount Ebal, plaster them and write all the words of the law on them, and build an altar (27:1–8). Six tribes stand on Gerizim to bless and six on Ebal to curse, and the Levites recite twelve curses to which the people answer “Amen” (27:11–26). Chapter 28 gives longer blessings and curses: for the obedient, blessing in city and field, coming and going; for the covenant-breaker, disease, famine, defeat and exile. In later history these words explain the exile (2 Kings 17; Dan 9). Joshua 8:30–35 records the ceremony being carried out."
    },
    quote: { ref: "28:2",
      zh: "你若聽從耶和華─你神的話，這以下的福必追隨你，臨到你身上",
      en: "All these blessings will come upon you, and overtake you, if you listen to Yahweh your God’s voice" },
    keyVerses: ["27:2", "27:4", "27:12", "27:13", "27:26", "28:1", "28:2", "28:15", "28:45", "28:64"],
    intro: {
      zh: "「這以下的福必追隨你，臨到你身上。」（28:2）這些「若…就…」的承諾如何應用在個人（約伯記顯示並非一概如此），基督徒有不同看法；加拉太書 3:10-13 引用 27:26，說基督「為我們成了咒詛」。基利心山至今是撒瑪利亞人的聖山。",
      en: "“All these blessings will come upon you” (28:2). How these “if… then…” promises apply to individuals (Job shows it’s not always so) Christians see differently; Galatians 3:10–13 quotes 27:26 and says Christ “became a curse for us.” Mount Gerizim is still the Samaritans’ holy mountain."
    },
    tip: {
      zh: "加拉太書 3:10-13 引用 27:26；基利心山至今是撒瑪利亞人的聖山。",
      en: "Galatians 3:10–13 quotes 27:26; Mount Gerizim is still the Samaritans’ holy mountain."
    },
    related: ["choose_life", "the_ban_on_canaan", "the_king_law", "joshua_commissioned"]
  },

  // ── 011 ──────────────────────────────────────────────────────────────────
  {
    id: "choose_life", book: "deuteronomy", no: 11, kind: "other", type: "wisdom", rarity: 5,
    zh: "你要揀選生命", en: "Choose Life",
    tag: { zh: "這話離你甚近，就在你口中，在你心裡", en: "The Word Is Very Near You" },
    role: { zh: "摩押的約的呼籲（30 章）", en: "The appeal of the covenant in Moab (ch. 30)" },
    ch: [30],
    passages: ["30:1-20"],
    moves: [
      { zh: "這話離你甚近", en: "Very Near to You", ref: "30:14",
        dzh: "這話卻離你甚近，就在你口中，在你心裡，使你可以遵行。",
        den: "But the word is very near to you, in your mouth and in your heart, that you may do it." },
      { zh: "揀選生命", en: "Choose Life", ref: "30:19",
        dzh: "我將生死禍福陳明在你面前，所以你要揀選生命，使你和你的後裔都得存活。",
        den: "I have set before you life and death, the blessing and the curse. Therefore choose life, that you may live" }
    ],
    traits: [
      { k: "strength", zh: "被擄後仍有路回來：「你就轉回」（30:1-5）", en: "Even after exile there is a way back: “you will return” (30:1–5)" },
      { k: "identity", zh: "「他是你的生命」（30:20）", en: "“He is your life” (30:20)" }
    ],
    lesson: {
      zh: "摩西講道的高潮，是 30 章。他預見百姓會背約、被擄，但說：「你和你的子孫若盡心盡性歸向耶和華，他必…將你從所分散的萬民中招聚回來」（30:2-3）。然後他說：這誡命不是難行的，不是在天上，也不是在海外，「這話卻離你甚近，就在你口中，在你心裡，使你可以遵行」（30:11-14）。最後的呼召是：「我今日呼天喚地向你作見證；我將生死禍福陳明在你面前，所以你要揀選生命，使你和你的後裔都得存活；且愛耶和華─你的神，聽從他的話，專靠他；因為他是你的生命」（30:19-20）。保羅在羅馬書 10:6-8 把「這話離你甚近」應用在基督的福音上。",
      en: "The climax of Moses’ preaching is chapter 30. He foresees Israel breaking the covenant and going into exile, yet says that if they return to Yahweh with all their heart and soul he “will gather you again from all the peoples” (30:2–3). Then: this commandment is not too hard, not in heaven or beyond the sea, “But the word is very near to you, in your mouth and in your heart, that you may do it” (30:11–14). The final call: “I call heaven and earth to witness against you today, that I have set before you life and death, the blessing and the curse. Therefore choose life, that you may live, you and your descendants; to love Yahweh your God, to obey his voice, and to cling to him; for he is your life” (30:19–20). Paul applies “the word is near you” to the gospel of Christ in Romans 10:6–8."
    },
    quote: { ref: "30:19",
      zh: "所以你要揀選生命，使你和你的後裔都得存活",
      en: "Therefore choose life, that you may live" },
    keyVerses: ["30:1", "30:2", "30:3", "30:6", "30:11", "30:14", "30:15", "30:16", "30:19", "30:20"],
    intro: {
      zh: "「你要揀選生命。」（30:19）「生命」在這裡不只是活著，而是與神同在的生活（30:20：「他是你的生命」）。30:6「耶和華─你的神必將你心裡和你後裔心裡的污穢除掉」，被後來的先知（耶 31:33；結 36:26）與新約視為新約的預言。",
      en: "“Choose life” (30:19). “Life” here is more than staying alive: it is living with God (30:20, “he is your life”). 30:6, “Yahweh your God will circumcise your heart,” is taken up by later prophets (Jer 31:33; Ezek 36:26) and the New Testament as a promise of the new covenant."
    },
    tip: {
      zh: "30:6 的「心裡的污穢除掉」被耶利米、以西結與新約視為新約的預言。",
      en: "30:6 (God circumcising the heart) is taken by Jeremiah, Ezekiel and the New Testament as a promise of the new covenant."
    },
    related: ["hear_o_israel", "ebal_and_gerizim", "circumcise_your_heart", "man_does_not_live_by_bread_alone"]
  },

  // ── 012 ──────────────────────────────────────────────────────────────────
  {
    id: "joshua_commissioned", book: "deuteronomy", no: 12, kind: "other", type: "faith", rarity: 3,
    zh: "約書亞接任", en: "Joshua Commissioned",
    tag: { zh: "你當剛強壯膽", en: "Be Strong and Courageous" },
    role: { zh: "摩西把領導權交給約書亞（31 章）", en: "Moses hands leadership to Joshua (ch. 31)" },
    ch: [31],
    passages: ["31:1-8", "31:14-23"],
    moves: [
      { zh: "耶和華與你同去", en: "Yahweh Goes with You", ref: "31:6",
        dzh: "你們當剛強壯膽，不要害怕，也不要畏懼他們，因為耶和華─你的神和你同去。",
        den: "Be strong and courageous. Don’t be afraid or scared of them; for Yahweh your God himself is who goes with you." },
      { zh: "耶和華囑咐約書亞", en: "Yahweh Charges Joshua", ref: "31:23",
        dzh: "你當剛強壯膽，因為你必領以色列人進我所起誓應許他們的地；我必與你同在。",
        den: "Be strong and courageous; for you shall bring the children of Israel into the land which I swore to them. I will be with you." }
    ],
    traits: [
      { k: "strength", zh: "領導者可以更換，神的同在不變（31:8, 23）", en: "Leaders change; God’s presence does not (31:8, 23)" },
      { k: "identity", zh: "摩西把律法書交給祭司，每七年向全民誦讀（31:9-13）", en: "Moses gives the law to the priests to be read to all every seven years (31:9–13)" }
    ],
    lesson: {
      zh: "摩西一百二十歲了，他對百姓說：「我現今一百二十歲，不能出入了…耶和華也曾對我說：你必不得過這約旦河」（31:2）。他告訴百姓：「你們當剛強壯膽…因為耶和華─你的神和你同去。他必不撇下你，也不丟棄你」（31:6）；又當著以色列眾人，對約書亞說同樣的話（31:7-8）。耶和華也親自囑咐約書亞（31:23）。這句話在約書亞記 1 章再三出現。摩西把律法書寫下，交給祭司，吩咐每七年的住棚節，要向全民宣讀（31:9-13）。",
      en: "Moses is a hundred and twenty: “I can no more go out and come in. Yahweh has said to me, ‘You shall not go over this Jordan’” (31:2). He tells the people, “Be strong and courageous. Don’t be afraid… for Yahweh your God himself is who goes with you. He will not fail you nor forsake you” (31:6), and says the same to Joshua before all Israel (31:7–8). Yahweh himself also commissions Joshua (31:23). The words come back again and again in Joshua 1. Moses writes the law, gives it to the priests, and orders it read to all the people every seven years at the Feast of Booths (31:9–13)."
    },
    quote: { ref: "31:8",
      zh: "耶和華必在你前面行；他必與你同在，必不撇下你，也不丟棄你",
      en: "Yahweh himself is who goes before you. He will be with you. He will not fail you nor forsake you" },
    keyVerses: ["31:2", "31:6", "31:7", "31:8", "31:9", "31:10", "31:12", "31:23"],
    intro: {
      zh: "「你當剛強壯膽！」（31:7）希伯來書 13:5 引用 31:6, 8 的「我總不撇下你，也不丟棄你」，把它應用在所有信徒身上。31:16-21 預言以色列將來會離棄神，所以摩西之歌（32 章）要作為見證。",
      en: "“Be strong and courageous!” (31:7). Hebrews 13:5 quotes 31:6, 8 (“I will never leave you nor forsake you”) and applies it to all believers. 31:16–21 predicts Israel will forsake God, so the Song of Moses (ch. 32) is to be a witness."
    },
    tip: {
      zh: "希伯來書 13:5 把 31:6, 8 應用在所有信徒身上；31:19 說摩西之歌要作為見證。",
      en: "Hebrews 13:5 applies 31:6, 8 to all believers; 31:19 says the Song of Moses is to be a witness."
    },
    related: ["song_of_moses", "death_of_moses", "the_king_law", "prophet_like_moses"]
  },

  // ── 013 ──────────────────────────────────────────────────────────────────
  {
    id: "song_of_moses", book: "deuteronomy", no: 13, kind: "other", type: "vision", rarity: 3,
    zh: "摩西之歌", en: "The Song of Moses",
    tag: { zh: "他是磐石，他的作為完全", en: "The Rock, His Work Is Perfect" },
    role: { zh: "給後世作見證的歌（32 章）", en: "The song given as a witness for later generations (ch. 32)" },
    ch: [32],
    passages: ["32:1-52"],
    moves: [
      { zh: "磐石", en: "The Rock", ref: "32:4",
        dzh: "他是磐石，他的作為完全；他所行的無不公平。",
        den: "The Rock, his work is perfect, for all his ways are just. A God of faithfulness who does no wrong, just and right is he." },
      { zh: "如鷹攪動巢窩", en: "Like an Eagle", ref: "32:11",
        dzh: "又如鷹攪動巢窩，在雛鷹以上兩翅搧展，接取雛鷹，背在兩翼之上。",
        den: "As an eagle that stirs up her nest, that flutters over her young, he spread abroad his wings, he took them, he bore them on his feathers." }
    ],
    traits: [
      { k: "strength", zh: "從神的信實，到以色列的背叛，再到神的救贖（32 章）", en: "From God’s faithfulness, to Israel’s rebellion, to God’s vindication (ch. 32)" },
      { k: "identity", zh: "以磐石、鷹與父親為神的形象（32:4, 6, 11）", en: "God pictured as Rock, eagle and father (32:4, 6, 11)" }
    ],
    lesson: {
      zh: "這首歌是摩西離世前，神吩咐他寫下來教給百姓的「見證」（31:19, 21）。歌分為三段：神的信實（「他是磐石，他的作為完全」，32:4）、以色列的背叛（他們「肥胖、粗壯、光潤」，就離棄了神，32:15）、神的審判與憐憫，「耶和華必為他的百姓伸冤」（32:36）。其中有個溫柔的畫面：神在曠野找到他的百姓，保護他們，「如同保護眼中的瞳人」；又「如鷹攪動巢窩…背在兩翼之上」（32:10-11）。啟示錄 15:3 的得勝者唱「摩西的歌」，就是這個傳統。",
      en: "This is the song God told Moses to write and teach Israel as a “witness” before his death (31:19, 21). It has three movements: God’s faithfulness (“The Rock, his work is perfect,” 32:4), Israel’s rebellion (grown “fat, thick and sleek,” they forsook God, 32:15), and God’s judgment and compassion (“Yahweh will judge his people,” 32:36). There is a tender image: God found his people in a desert land, kept them “as the apple of his eye,” and like an eagle “stirs up her nest… bore them on his feathers” (32:10–11). In Revelation 15:3 the victors sing “the song of Moses,” in this tradition."
    },
    quote: { ref: "32:4",
      zh: "他是磐石，他的作為完全",
      en: "The Rock, his work is perfect" },
    keyVerses: ["32:1", "32:3", "32:4", "32:6", "32:10", "32:11", "32:15", "32:18", "32:35", "32:36", "32:43"],
    intro: {
      zh: "「他是磐石，他的作為完全。」（32:4）歌末的 32:43，在希伯來文與《七十士譯本》的長短不同，新約（羅 15:10；來 1:6）引用的是較長的版本。這首歌是舊約最古老的詩之一，學者對其年代有不同看法。",
      en: "“The Rock, his work is perfect” (32:4). The end of 32:43 differs in length between the Hebrew and the Septuagint, and the New Testament (Rom 15:10; Heb 1:6) quotes the longer version. The song is among the oldest poetry in the Old Testament, though scholars date it differently."
    },
    tip: {
      zh: "32:43 在希伯來文與七十士譯本中長短不同；新約引用的是較長的版本。",
      en: "32:43 differs in length in the Hebrew and the Septuagint; the New Testament quotes the longer version."
    },
    related: ["joshua_commissioned", "moses_blesses_the_tribes", "death_of_moses", "prophet_like_moses"]
  },

  // ── 014 ──────────────────────────────────────────────────────────────────
  {
    id: "moses_blesses_the_tribes", book: "deuteronomy", no: 14, kind: "other", type: "love", rarity: 3,
    zh: "摩西的祝福", en: "The Blessing of Moses",
    tag: { zh: "永生的神是你的居所", en: "The Eternal God Is Your Dwelling Place" },
    role: { zh: "摩西為十二支派的告別祝福（33 章）", en: "Moses’ farewell blessing of the tribes (ch. 33)" },
    ch: [33],
    passages: ["33:1-29"],
    moves: [
      { zh: "耶和華所親愛的", en: "The Beloved of Yahweh", ref: "33:12",
        dzh: "論便雅憫說：耶和華所親愛的必同耶和華安然居住。",
        den: "About Benjamin he said, “The beloved of Yahweh will dwell in safety by him. He covers him all day long.”" },
      { zh: "永久的膀臂", en: "Everlasting Arms", ref: "33:27",
        dzh: "永生的神是你的居所；他永久的膀臂在你以下。",
        den: "The eternal God is your dwelling place. Underneath are the everlasting arms." }
    ],
    traits: [
      { k: "strength", zh: "每個支派都有一句祝福，各有特色（33:6-25）", en: "A blessing for each tribe, each with its own character (33:6–25)" },
      { k: "identity", zh: "結尾：「以色列啊，你是有福的」（33:29）", en: "Ends: “Happy are you, Israel” (33:29)" }
    ],
    lesson: {
      zh: "「這是神人摩西在未死之先為以色列人所祝的福。」（33:1）這祝福像雅各的祝福（創 49 章），但語氣溫和得多：猶大求神「領他回到本族」；利未人專管燔祭與教導律例；便雅憫「耶和華所親愛的必同耶和華安然居住」；約瑟的地受天露、地下的深淵、太陽的寶物、月亮的豐富之祝福（33:13-16）。最後一段是結尾的頌讚：「永生的神是你的居所；他永久的膀臂在你以下」（33:27）。這句話常在安慰的場合被引用。",
      en: "“This is the blessing with which Moses the man of God blessed the children of Israel before his death” (33:1). It resembles Jacob’s blessing (Gen 49) but is gentler: Judah is asked to be brought back to his people; the Levites teach the ordinances and offer incense; of Benjamin, “The beloved of Yahweh will dwell in safety by him”; Joseph’s land is blessed with the dew, the deep below, the sun’s harvest and the moon’s yield (33:13–16). The close is a hymn of praise: “The eternal God is your dwelling place. Underneath are the everlasting arms” (33:27), often quoted in times of comfort."
    },
    quote: { ref: "33:27",
      zh: "永生的神是你的居所；他永久的膀臂在你以下",
      en: "The eternal God is your dwelling place. Underneath are the everlasting arms" },
    keyVerses: ["33:1", "33:2", "33:7", "33:8", "33:12", "33:13", "33:26", "33:27", "33:29"],
    intro: {
      zh: "「耶和華所親愛的必同耶和華安然居住。」（33:12）這個祝福裡，西緬沒有被提到（可能因為他已併入猶大），此外希伯來文有許多難解之處，翻譯有不同的選擇。",
      en: "“The beloved of Yahweh will dwell in safety by him” (33:12). Simeon is not mentioned in this blessing (perhaps absorbed into Judah), and the Hebrew has many difficulties, so translations differ."
    },
    tip: {
      zh: "這祝福沒有提到西緬；希伯來文有許多難解之處，翻譯有不同選擇。",
      en: "Simeon is not mentioned; the Hebrew has many difficulties and translations differ."
    },
    related: ["song_of_moses", "death_of_moses", "joshua_commissioned", "choose_life"]
  },

  // ── 015 ──────────────────────────────────────────────────────────────────
  {
    id: "death_of_moses", book: "deuteronomy", no: 15, kind: "other", type: "heaven", rarity: 5,
    zh: "摩西在尼波山去世", en: "The Death of Moses",
    tag: { zh: "耶和華的僕人摩西死在摩押地", en: "Moses the Servant of Yahweh Died There" },
    role: { zh: "登尼波山，看見應許地（34 章）", en: "Mount Nebo and the view of the promised land (ch. 34)" },
    ch: [34],
    passages: ["34:1-12"],
    moves: [
      { zh: "看見應許之地", en: "He Sees the Land", ref: "34:4",
        dzh: "這就是我向亞伯拉罕、以撒、雅各起誓應許之地。",
        den: "This is the land which I swore to Abraham, to Isaac, and to Jacob, saying, ‘I will give it to your offspring.’ I have caused you to see it" },
      { zh: "耶和華將他埋葬", en: "Yahweh Buried Him", ref: "34:6",
        dzh: "耶和華將他埋葬在摩押地、伯‧毘珥對面的谷中。",
        den: "He buried him in the valley in the land of Moab opposite Beth Peor, but no man knows where his tomb is to this day." }
    ],
    traits: [
      { k: "strength", zh: "「他是耶和華面對面所認識的」（34:10）", en: "“Whom Yahweh knew face to face” (34:10)" },
      { k: "identity", zh: "「耶和華的僕人」：他一生最終的稱呼（34:5）", en: "“The servant of Yahweh”: the last title of his life (34:5)" }
    ],
    lesson: {
      zh: "摩西從摩押平原登上尼波山，到了毘斯迦山頂。耶和華把整個應許地指給他看，說：「這就是我向亞伯拉罕、以撒、雅各起誓應許之地…現在我使你眼睛看見了，你卻不得過去」（34:1-4）。「於是，耶和華的僕人摩西死在摩押地，正如耶和華所說的」（34:5）；耶和華親自把他埋葬，「只是到今日沒有人知道他的墳墓」（34:6）。他死時一百二十歲，眼目沒有昏花，精神沒有衰敗（34:7）。全書的結語是：「以後以色列中再沒有興起先知像摩西的。他是耶和華面對面所認識的」（34:10）。猶大書 9 節提到天使長米迦勒與魔鬼為摩西的屍首爭辯；路加福音 9:30 的變像山上，摩西與以利亞同現。",
      en: "Moses climbs from the plains of Moab to Mount Nebo, to the top of Pisgah. Yahweh shows him the whole land and says, “This is the land which I swore to Abraham, to Isaac, and to Jacob… I have caused you to see it with your eyes, but you shall not go over there” (34:1–4). “So Moses the servant of Yahweh died there in the land of Moab, according to Yahweh’s word” (34:5); Yahweh himself buries him, “but no man knows where his tomb is to this day” (34:6). He is a hundred and twenty, his eyes undimmed and his strength unabated (34:7). The Torah ends: “Since then, there has not arisen a prophet in Israel like Moses, whom Yahweh knew face to face” (34:10). Jude 9 mentions Michael disputing with the devil over Moses’ body; on the mountain of the transfiguration Moses appears with Elijah (Luke 9:30)."
    },
    quote: { ref: "34:10",
      zh: "以後以色列中再沒有興起先知像摩西的。他是耶和華面對面所認識的",
      en: "Since then, there has not arisen a prophet in Israel like Moses, whom Yahweh knew face to face" },
    keyVerses: ["34:1", "34:4", "34:5", "34:6", "34:7", "34:9", "34:10", "34:11", "34:12"],
    intro: {
      zh: "「耶和華的僕人摩西死在摩押地。」（34:5）摩西的死記在摩西五經的最後，傳統認為是約書亞所加，也有人認為是神藉摩西預寫；34:10 的「以後」與「到今日」顯示成書於摩西之後。尼波山的位置在今約旦，確實的墳墓位置沒有人知道。",
      en: "“Moses the servant of Yahweh died there in the land of Moab” (34:5). Moses’ death is recorded at the end of the Pentateuch, traditionally thought added by Joshua, or by some as written ahead through Moses; “since then” and “to this day” (34:10, 6) show it was written after his time. Mount Nebo is in present-day Jordan; the exact burial place is unknown."
    },
    tip: {
      zh: "34 章記摩西的死，傳統認為是約書亞所加；墳墓的確實位置沒有人知道。",
      en: "Chapter 34 records Moses’ death, traditionally added by Joshua; the exact burial place is unknown."
    },
    related: ["joshua_commissioned", "prophet_like_moses", "moses_blesses_the_tribes", "song_of_moses"]
  }

);
