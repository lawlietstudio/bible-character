// 聖經人物卡 · 雅歌 (Song of Songs) — book info + cards.
// Verse text comes from data/songofsongs.text.js (和合本 + World English Bible, both public domain) and the 當代譯本 layer in
// data/songofsongs.ccb.js; `quote.zh` / `quote.en` are excerpts that scripts/validate.js checks against the first two.
// Flagged rather than decided: whether Solomon wrote it; how many speakers there are and who speaks which lines; and whether
// to read it as human love, as a picture of God and his people, or both.

window.BOOKS.push({
  id: "songofsongs",
  zh: "雅歌", en: "Song of Songs", abbr: { zh: "歌", en: "Song" },
  chapters: 8,
  order: 22, section: { zh: "詩歌智慧書", en: "Wisdom & Poetry" },
  fan: ["love_strong_as_death", "rise_up_my_love", "his_banner_over_me"],
  summary: {
    zh: "雅歌（歌中之歌）是一組情詩，由一位女子、她的良人和耶路撒冷眾女子輪流吟唱。他們互相傾慕、彼此讚美，經歷思念、尋找和重聚，場景在葡萄園、花園和山野。書中沒有直接提到律法或戰爭，卻肯定愛情是美好的。結尾高唱：愛情如死之堅強，眾水不能息滅（8:6-7）。猶太和基督教傳統也常把它看作神與子民之愛的圖畫。",
    en: "The Song of Songs is a cycle of love poems sung in turn by a woman, her beloved and the daughters of Jerusalem. They delight in and praise each other, long, search and reunite among vineyards, gardens and hills. It says little of law or war, yet affirms that love is good. It ends: love is strong as death; many waters cannot quench it (8:6–7). Jewish and Christian tradition often read it also as a picture of God’s love for his people."
  },
  outline: [
    { zh: "彼此傾慕", en: "Longing for one another" },
    { zh: "春天已到，起來同去", en: "Spring has come, rise up" },
    { zh: "夜間尋找；王的轎", en: "Searching by night; the king’s litter" },
    { zh: "讚美佳偶", en: "Praise of the bride" },
    { zh: "敲門與尋找", en: "A knock and a search" },
    { zh: "良人屬我", en: "My beloved is mine" },
    { zh: "再次讚美與盼望", en: "Praise and desire" },
    { zh: "愛如死之堅強", en: "Love strong as death" }
  ],
  notes: {
    zh: "小提示：雅歌是詩，比喻多來自田園（鴿子、羊群、百合），有些比喻現代讀者覺得奇特。標題提到所羅門，但未必是他所寫。重複的勸告「不要叫醒愛情，等它自發」（2:7；3:5；8:4）提醒人愛情有它的時候。書中的親密描寫是婚姻之愛的美好，讀者可按年齡與場合選讀。",
    en: "Good to know: this is poetry, its images drawn from the countryside (doves, flocks, lilies), some of which sound strange today. The title names Solomon, though he may not be the author. The repeated plea not to stir love before its time (2:7; 3:5; 8:4) reminds us love has its season. Its intimacy celebrates married love; choose readings suited to age and setting."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "song_of_songs", book: "songofsongs", no: 1, kind: "person", type: "love", rarity: 4,
    zh: "書拉密女", en: "The Shulammite",
    tag: { zh: "比酒更美的愛情", en: "Better Than Wine" },
    role: { zh: "詩中主要的女子（1 章；6:13）", en: "The woman at the heart of the poem (ch. 1; 6:13)" },
    ch: [1],
    passages: ["1:1-17"],
    moves: [
      { zh: "傾慕", en: "Longing", ref: "1:2",
        dzh: "因你的愛情比酒更美。",
        den: "for your love is better than wine." },
      { zh: "彼此稱讚", en: "Praise Returned", ref: "1:15",
        dzh: "我的佳偶，你甚美麗！你甚美麗！",
        den: "Behold, you are beautiful, my love. Behold, you are beautiful." }
    ],
    traits: [
      { k: "strength", zh: "敢於表達自己的心意", en: "Bold to say what her heart feels" },
      { k: "identity", zh: "說話比例很多，聲音鮮明", en: "Speaks much, with a clear voice" }
    ],
    lesson: {
      zh: "雅歌一開口就是女子的渴望。她被曬黑、看守葡萄園，卻不因此否定自己。他們彼此稱讚，看見對方的好。健康的愛情有相互欣賞，而不是單方面佔有。",
      en: "The Song opens with the woman’s longing. Sun-darkened from tending vineyards, she does not despise herself. The two praise each other. Healthy love admires mutually rather than possesses."
    },
    quote: { ref: "1:2",
      zh: "因你的愛情比酒更美",
      en: "your love is better than wine" },
    keyVerses: ["1:2", "1:5", "1:6", "1:15", "1:16"],
    intro: {
      zh: "情詩從一個女子的聲音開始（1:2）。",
      en: "The poems begin with her voice (1:2)."
    },
    tip: {
      zh: "留意誰在說話。",
      en: "Watch who is speaking."
    },
    related: ["his_banner_over_me", "rise_up_my_love"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "his_banner_over_me", book: "songofsongs", no: 2, kind: "other", type: "love", rarity: 4,
    zh: "以愛為旗", en: "His Banner Over Me",
    tag: { zh: "蘋果樹蔭下", en: "Under the Apple Tree" },
    role: { zh: "花園與筵宴的甜蜜（2:1–7）", en: "Sweetness of garden and banquet (2:1–7)" },
    ch: [2],
    passages: ["2:1-7"],
    moves: [
      { zh: "谷中百合", en: "Lily of the Valleys", ref: "2:1",
        dzh: "我是沙崙的玫瑰花",
        den: "I am a rose of Sharon, a lily of the valleys." },
      { zh: "愛的旗幟", en: "Banner of Love", ref: "2:4",
        dzh: "以愛為旗在我以上。",
        den: "His banner over me is love." }
    ],
    traits: [
      { k: "strength", zh: "愛給人安全感", en: "Love gives shelter" },
      { k: "identity", zh: "「不要叫醒愛情」第一次出現", en: "First “do not awaken love” refrain" }
    ],
    lesson: {
      zh: "女子自比野花，良人說她在荊棘中如百合。愛讓平凡的人覺得珍貴。旗幟表示公開、保護：愛不是偷偷摸摸。這句詩也常用來形容神的愛。",
      en: "She calls herself a wildflower; he calls her a lily among thorns. Love makes the ordinary feel precious. A banner means open, protective love, not hidden. The line is often used of God’s love."
    },
    quote: { ref: "2:4",
      zh: "以愛為旗在我以上",
      en: "His banner over me is love" },
    keyVerses: ["2:1", "2:2", "2:3", "2:4", "2:7"],
    intro: {
      zh: "一面愛的旗（2:4）。",
      en: "A banner of love (2:4)."
    },
    tip: {
      zh: "想想誰讓你覺得被保護。",
      en: "Who makes you feel sheltered?"
    },
    related: ["song_of_songs", "rise_up_my_love"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "rise_up_my_love", book: "songofsongs", no: 3, kind: "other", type: "harvest", rarity: 5,
    zh: "起來與我同去", en: "Rise Up, My Love",
    tag: { zh: "冬天已往", en: "Winter Is Past" },
    role: { zh: "春天裡的呼喚（2:8–17）", en: "A spring-time call (2:8–17)" },
    ch: [2],
    passages: ["2:8-17"],
    moves: [
      { zh: "躥山越嶺", en: "Leaping Hills", ref: "2:8",
        dzh: "看哪！他躥山越嶺而來。",
        den: "he comes, leaping on the mountains, skipping on the hills." },
      { zh: "春天到了", en: "Spring Arrives", ref: "2:11",
        dzh: "因為冬天已往，雨水止住過去了。",
        den: "the winter is past. The rain is over and gone." }
    ],
    traits: [
      { k: "strength", zh: "愛帶來行動和邀請", en: "Love moves and invites" },
      { k: "identity", zh: "「良人屬我」在此出現", en: "“My beloved is mine” appears" }
    ],
    lesson: {
      zh: "良人隔著窗呼喚：冬天過去了，百花開放、斑鳩啼叫。愛像春天，使人走出屋子。這裡也有小狐狸破壞葡萄園的比喻，提醒要防小事。",
      en: "Through the lattice he calls: winter is past, flowers bloom and the turtledove coos. Love like spring draws us out. The little foxes spoiling vineyards warn against small harms."
    },
    quote: { ref: "2:10",
      zh: "起來，與我同去",
      en: "Rise up, my love, my beautiful one, and come away." },
    keyVerses: ["2:8", "2:10", "2:11", "2:13", "2:16"],
    intro: {
      zh: "春天敲窗（2:9-10）。",
      en: "Spring at the window (2:9–10)."
    },
    tip: {
      zh: "今天出去走走，留意春意。",
      en: "Take a walk and notice the season."
    },
    related: ["song_of_songs", "seeking_him_at_night"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "seeking_him_at_night", book: "songofsongs", no: 4, kind: "other", type: "faith", rarity: 3,
    zh: "夜間尋找", en: "Seeking by Night",
    tag: { zh: "我拉住他", en: "I Held Him Fast" },
    role: { zh: "思念中的尋找（3:1–5）", en: "Searching in longing (3:1–5)" },
    ch: [3, 5],
    passages: ["3:1-5", "5:2-8"],
    moves: [
      { zh: "城中尋覓", en: "Through the City", ref: "3:2",
        dzh: "尋找我心所愛的。",
        den: "in the streets and in the squares I will seek him whom my soul loves." },
      { zh: "拉住不放", en: "Not Letting Go", ref: "3:4",
        dzh: "我拉住他，不容他走",
        den: "I held him, and would not let him go" }
    ],
    traits: [
      { k: "strength", zh: "為所愛的主動行動", en: "Acts for the one she loves" },
      { k: "weakness", zh: "5 章遲疑開門，錯失了他", en: "Hesitates in ch. 5 and misses him" }
    ],
    lesson: {
      zh: "她夜裡起身尋找，遇見守望者，終於找到，拉住不放。第 5 章她遲了開門，良人走了，她再去尋找，遭受屈辱。愛需要及時回應，也需要堅持。",
      en: "She rises at night, questions the watchmen and finds him and holds on. In chapter 5 she delays opening, he leaves, and searching costs her. Love needs prompt response and persistence."
    },
    quote: { ref: "3:4",
      zh: "就遇見我心所愛的",
      en: "I found him whom my soul loves" },
    keyVerses: ["3:1", "3:3", "3:4", "5:2", "5:6"],
    intro: {
      zh: "夜深，尋找（3:1）。",
      en: "Searching in the dark (3:1)."
    },
    tip: {
      zh: "對照約翰福音 20 章抹大拉尋主。",
      en: "Compare Mary seeking Jesus, John 20."
    },
    related: ["rise_up_my_love", "my_beloved_is_altogether_lovely"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "a_garden_enclosed", book: "songofsongs", no: 5, kind: "person", type: "love", rarity: 4,
    zh: "新郎的讚歌", en: "The Bridegroom’s Song",
    tag: { zh: "全然美麗", en: "All Beautiful" },
    role: { zh: "良人逐一讚美新娘（4 章）", en: "The beloved praises his bride (ch. 4)" },
    ch: [4],
    passages: ["4:1-16"],
    moves: [
      { zh: "全然美麗", en: "Without Flaw", ref: "4:7",
        dzh: "我的佳偶，你全然美麗，毫無瑕疵！",
        den: "You are all beautiful, my love. There is no spot in you." },
      { zh: "關鎖的園", en: "A Locked Garden", ref: "4:12",
        dzh: "乃是關鎖的園，禁閉的井，封閉的泉源。",
        den: "A locked up garden is my sister, my bride; a locked up spring, a sealed fountain." }
    ],
    traits: [
      { k: "strength", zh: "具體、珍惜的讚美", en: "Specific, treasuring praise" },
      { k: "identity", zh: "「我妹子，我新婦」是親暱稱呼", en: "“My sister, my bride” is endearment" }
    ],
    lesson: {
      zh: "他用牧野和寶物的比喻讚美她。「關鎖的園」形容專一忠誠。真誠地說出欣賞，是維繫愛情的方法。",
      en: "He praises her with images of pasture and treasure. The locked garden speaks of faithfulness kept for one. Saying what you admire keeps love alive."
    },
    quote: { ref: "4:7",
      zh: "你全然美麗，毫無瑕疵",
      en: "There is no spot in you." },
    keyVerses: ["4:1", "4:7", "4:9", "4:12", "4:16"],
    intro: {
      zh: "一首讚美新娘的歌（4:1）。",
      en: "A song for the bride (4:1)."
    },
    tip: {
      zh: "今天向所愛的人說一句具體的欣賞。",
      en: "Say one specific thing you admire."
    },
    related: ["my_beloved_is_altogether_lovely", "awesome_as_an_army"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "my_beloved_is_altogether_lovely", book: "songofsongs", no: 6, kind: "other", type: "love", rarity: 4,
    zh: "全然可愛", en: "Altogether Lovely",
    tag: { zh: "超乎萬人", en: "Best of Ten Thousand" },
    role: { zh: "新娘向眾女子描述良人（5:9–16；6:1–3）", en: "She describes him to the daughters (5:9–16; 6:1–3)" },
    ch: [5, 6],
    passages: ["5:9-16", "6:1-3"],
    moves: [
      { zh: "萬人之上", en: "Above Ten Thousand", ref: "5:10",
        dzh: "超乎萬人之上。",
        den: "The best among ten thousand." },
      { zh: "互屬", en: "Belonging Both Ways", ref: "6:3",
        dzh: "我屬我的良人，我的良人也屬我",
        den: "I am my beloved’s, and my beloved is mine." }
    ],
    traits: [
      { k: "strength", zh: "稱他是良人也是朋友", en: "Lover and friend together" },
      { k: "identity", zh: "互屬比單向擁有更深", en: "Mutual belonging, not ownership" }
    ],
    lesson: {
      zh: "她向眾人形容良人的樣子，最後說：這是我的良人，這是我的朋友。愛人也是朋友。6:3 的相互歸屬成了許多婚禮的祝詞。",
      en: "She describes him to the others and ends: this is my beloved and my friend. A lover is also a friend. The mutual belonging of 6:3 is a favourite wedding line."
    },
    quote: { ref: "5:16",
      zh: "這是我的良人；這是我的朋友",
      en: "This is my beloved, and this is my friend" },
    keyVerses: ["5:10", "5:16", "6:3"],
    intro: {
      zh: "「他有甚麼比別人好？」（5:9）",
      en: "“What is your beloved more than others?” (5:9)"
    },
    tip: {
      zh: "朋友之情是愛情的根基。",
      en: "Friendship grounds romance."
    },
    related: ["a_garden_enclosed", "seeking_him_at_night", "love_strong_as_death"]
  },

  // ── 007 ──────────────────────────────────────────────────────────────────
  {
    id: "awesome_as_an_army", book: "songofsongs", no: 7, kind: "other", type: "power", rarity: 3,
    zh: "如旌旗軍隊", en: "Awesome as Banners",
    tag: { zh: "如晨光發現", en: "Looks Out like Dawn" },
    role: { zh: "再次的讚美（6:4–7:13）", en: "A second song of praise (6:4–7:13)" },
    ch: [6, 7],
    passages: ["6:4-13", "7:1-13"],
    moves: [
      { zh: "如日如月", en: "Sun and Moon", ref: "6:10",
        dzh: "美麗如月亮、皎潔如日頭",
        den: "beautiful as the moon, clear as the sun" },
      { zh: "戀慕", en: "His Desire", ref: "7:10",
        dzh: "我屬我的良人，他也戀慕我。",
        den: "I am my beloved’s. His desire is toward me." }
    ],
    traits: [
      { k: "identity", zh: "愛有令人敬畏的力量", en: "Love can be awe-inspiring" },
      { k: "strength", zh: "7:10 翻轉了創 3:16 的意味", en: "7:10 echoes and turns Gen 3:16" }
    ],
    lesson: {
      zh: "讚美升到天象：晨光、月亮、太陽、軍旗。被欣賞的人更有光彩。「戀慕」一詞在創世記 3:16 曾和痛苦相連，這裡卻是甜美的互相渴望。",
      en: "Praise climbs to the heavens: dawn, moon, sun, banners. Admiration makes a person shine. The “desire” linked with pain in Genesis 3:16 here is sweet and mutual."
    },
    quote: { ref: "6:10",
      zh: "那向外觀看、如晨光發現",
      en: "Who is she who looks out as the morning" },
    keyVerses: ["6:4", "6:10", "7:6", "7:10"],
    intro: {
      zh: "愛如晨光（6:10）。",
      en: "Love like the dawn (6:10)."
    },
    tip: {
      zh: "對照創世記 3:16。",
      en: "Compare Genesis 3:16."
    },
    related: ["a_garden_enclosed", "love_strong_as_death"]
  },

  // ── 008 ──────────────────────────────────────────────────────────────────
  {
    id: "love_strong_as_death", book: "songofsongs", no: 8, kind: "other", type: "power", rarity: 6,
    zh: "愛如死之堅強", en: "Love Strong as Death",
    tag: { zh: "眾水不能息滅", en: "Waters Cannot Quench" },
    role: { zh: "全書的高峰（8:5–7）", en: "The summit of the Song (8:5–7)" },
    ch: [8],
    passages: ["8:5-14"],
    moves: [
      { zh: "印記", en: "A Seal", ref: "8:6",
        dzh: "求你將我放在你心上如印記",
        den: "Set me as a seal on your heart, as a seal on your arm" },
      { zh: "水滅不了", en: "Unquenchable", ref: "8:7",
        dzh: "愛情，眾水不能息滅，大水也不能淹沒。",
        den: "Many waters can’t quench love, neither can floods drown it." }
    ],
    traits: [
      { k: "identity", zh: "書中唯一明確提到耶和華（8:6）", en: "The one likely mention of Yah (8:6)" },
      { k: "strength", zh: "愛不能用金錢買", en: "Love cannot be bought" }
    ],
    lesson: {
      zh: "愛如死一樣堅強、如火一樣猛烈，是「耶和華的烈焰」。財寶換不來。這是全書對愛的定義：忠誠、熾熱、無價。忠貞的愛值得守護。",
      en: "Love is as strong as death and as fierce as fire, a flame of Yah. No wealth can buy it. This is the Song’s verdict: faithful, burning, priceless. Such love is worth guarding."
    },
    quote: { ref: "8:6",
      zh: "愛情如死之堅強",
      en: "love is strong as death" },
    keyVerses: ["8:4", "8:5", "8:6", "8:7"],
    intro: {
      zh: "歌中之歌的高潮（8:6）。",
      en: "The song’s peak (8:6)."
    },
    tip: {
      zh: "對照哥林多前書 13 章。",
      en: "Compare 1 Corinthians 13."
    },
    related: ["rise_up_my_love", "my_beloved_is_altogether_lovely", "song_of_songs"]
  }
);
