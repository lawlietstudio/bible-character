// 摩爾門經人物卡 · 尼腓四書 (4 Nephi) — book info + cards.
// Verse text comes from data/bom-4nephi.text.js: English only, from Project Gutenberg eBook #17 (public domain in the US).
// The official Chinese translation is © Intellectual Reserve, Inc., so it is NOT reproduced; every Chinese line on the cards
// (and every `quote.zh`) is this site's own writing, not an official translation. Proper names follow the Church's Chinese usage
// where the site knows it; less familiar names are rendered by sound with the English in parentheses.
// Flagged rather than decided: the book's picture of a perfectly peaceful society; the miracles; and its account of how the
// old divisions returned.

window.BOOKS.push({
  id: "bom-4nephi",
  zh: "尼腓四書", en: "4 Nephi", abbr: { zh: "尼四", en: "4 Ne" },
  order: 78, section: { zh: "摩爾門經", en: "Book of Mormon" },
  series: { zh: "摩爾門經", en: "Book of Mormon" },
  titleEn: "The Fourth Book of Nephi",
  enOnly: true, official: "4-ne",
  note: {
    zh: "《摩爾門經》是末世聖徒教會（俗稱摩爾門教會）及其他末世聖徒教派的經典，不屬於基督教聖經正典。本站按書中自己的敘述介紹人物與故事，不代表任何教派立場；經文只有英文（公有領域），中文請見教會官方網站。",
    en: "The Book of Mormon is scripture for The Church of Jesus Christ of Latter-day Saints and other Latter Day Saint churches; it is not part of the Christian Bible. This site presents its people and story as the book itself tells them and takes no denominational position. The verse text is English only (public domain); read the Chinese on the Church’s official site."
  },
  chapters: 1,
  fan: ["happiest_people_on_earth", "all_things_in_common", "miracles_of_the_disciples"],
  summary: {
    zh: "尼腓四書只有一章，卻涵蓋約主後 35 年至 320 年。書中說耶穌離去後，全地人民歸信，凡物公用，沒有爭執，是神手所造最快樂的百姓。約二百年後，驕傲、貴衣和分階層重現，教會與財產分裂，秘密誓約復起。最後亞摩爾頓受聖靈催促，把聖典藏起。這一章快速走過從樂園到崩壞的全程。",
    en: "4 Nephi is a single chapter covering about AD 35 to 320. After Jesus departs, all the people are converted, hold all things in common and live without contention, “a happier people” could not be. After two hundred years pride, costly dress and class return, property is divided, secret oaths revive, and Ammaron, moved by the Spirit, hides the sacred records. One chapter walks from paradise to collapse."
  },
  outline: [
    { zh: "二百年太平與最後崩壞", en: "Two centuries of peace, then the fall" }
  ],
  notes: {
    zh: "小提示：尼腓四書只有一章 49 節，是全摩爾門經最濃縮的歷史。它像一個對照：上半是最好的社會，下半是同一群人的後代走向敗壞。本站照書中敘述介紹，不評定其歷史性。",
    en: "Good to know: at one chapter of 49 verses, 4 Nephi is the most compressed history in the Book of Mormon. It reads as a before and after: the best of societies, then its descendants’ decline. This site tells it as the book does and does not judge its history."
  }
});

window.CARDS.push(

  // ── 001 ──────────────────────────────────────────────────────────────────
  {
    id: "all_things_in_common", book: "bom-4nephi", no: 1, kind: "other", type: "love", rarity: 5,
    zh: "凡物公用", en: "All Things Common",
    tag: { zh: "沒有貧富", en: "No Rich or Poor" },
    role: { zh: "歸信後的社會（1:1-3）", en: "Society after conversion (1:1–3)" },
    ch: [1],
    passages: ["1:1-4"],
    moves: [
      { zh: "公義相待", en: "Just Dealing", ref: "1:2",
        dzh: "全地都歸信主，沒有爭執，人人公正相待。",
        den: "there were no contentions and disputations among them, and every man did deal justly one with another." },
      { zh: "公用分享", en: "Shared Goods", ref: "1:3",
        dzh: "他們凡物公用，沒有貧富、奴僕和自由人之分。",
        den: "they had all things common among them; therefore there were not rich and poor, bond and free" }
    ],
    traits: [
      { k: "strength", zh: "彼此公正、無人缺乏", en: "Fair dealing; none left wanting" },
      { k: "identity", zh: "類似使徒行傳的早期教會", en: "Echoes the church of Acts" }
    ],
    lesson: {
      zh: "歸信使社會改變：不再分貧富。這裡的公用是自願的心意，而不只是制度。想想你手中的東西，有沒有可以和別人分享的？",
      en: "Conversion reshapes society: rich and poor vanish. The sharing springs from changed hearts more than a system. What in your hands could be shared?"
    },
    quote: { ref: "1:3",
      zh: "他們凡物公用",
      en: "they had all things common among them" },
    keyVerses: ["1:1", "1:2", "1:3"],
    intro: {
      zh: "一個沒有貧富之分的社會（1:3）。",
      en: "A society without rich and poor (1:3)."
    },
    tip: {
      zh: "對照使徒行傳 2:44、4:32。",
      en: "Compare Acts 2:44 and 4:32."
    },
    related: ["happiest_people_on_earth", "pride_returns_after_two_centuries"]
  },

  // ── 002 ──────────────────────────────────────────────────────────────────
  {
    id: "happiest_people_on_earth", book: "bom-4nephi", no: 2, kind: "other", type: "harvest", rarity: 6,
    zh: "最快樂的百姓", en: "The Happiest People",
    tag: { zh: "神愛住在心裡", en: "The Love of God in Their Hearts" },
    role: { zh: "沒有爭競的一代（1:15-17）", en: "A generation without strife (1:15–17)" },
    ch: [1],
    passages: ["1:15-23"],
    moves: [
      { zh: "愛除爭執", en: "Love Ends Strife", ref: "1:15",
        dzh: "因神的愛住在人心裡，地上沒有爭執。",
        den: "there was no contention in the land, because of the love of God which did dwell in the hearts of the people." },
      { zh: "不分名號", en: "No More -ites", ref: "1:17",
        dzh: "不再有拉曼人，也沒有任何派別，只有基督的兒女。",
        den: "neither were there Lamanites, nor any manner of —ites; but they were in one, the children of Christ" }
    ],
    traits: [
      { k: "strength", zh: "以愛為共同身分", en: "Love as shared identity" },
      { k: "identity", zh: "不靠標籤分人", en: "No labels dividing people" }
    ],
    lesson: {
      zh: "「不再有某某人」，只有基督的兒女。快樂的根源不是富足，而是神的愛住在心裡。試著今天少用一個分隔人的標籤。",
      en: "No more “-ites”, only children of Christ. The root of their happiness was not wealth but God’s love dwelling in them. Drop one dividing label today."
    },
    quote: { ref: "1:16",
      zh: "再沒有比他們更快樂的百姓",
      en: "surely there could not be a happier people among all the people who had been created by the hand of God." },
    keyVerses: ["1:15", "1:16", "1:17", "1:18"],
    intro: {
      zh: "一章裡最明亮的幾節（1:16）。",
      en: "The brightest verses in the chapter (1:16)."
    },
    tip: {
      zh: "對照加拉太書 3:28。",
      en: "Compare Galatians 3:28."
    },
    related: ["all_things_in_common", "miracles_of_the_disciples"]
  },

  // ── 003 ──────────────────────────────────────────────────────────────────
  {
    id: "miracles_of_the_disciples", book: "bom-4nephi", no: 3, kind: "person", type: "power", rarity: 4,
    zh: "門徒行奇事", en: "Miracles of the Disciples",
    tag: { zh: "獄門裂開", en: "Prisons Rent" },
    role: { zh: "受逼迫的門徒（1:5、30–33）", en: "Persecuted disciples (1:5, 30–33)" },
    ch: [1],
    passages: ["1:5", "1:30-33"],
    moves: [
      { zh: "奉名行事", en: "In the Name of Jesus", ref: "1:5",
        dzh: "他們醫病、叫死人復活、瘸子走路，全都奉耶穌的名。",
        den: "they did heal the sick, and raise the dead, and cause the lame to walk, and the blind to receive their sight" },
      { zh: "火爐無傷", en: "Unharmed in the Fire", ref: "1:32",
        dzh: "他們被扔進火爐，卻毫髮無傷地出來。",
        den: "they did cast them into furnaces of fire, and they came forth receiving no harm." }
    ],
    traits: [
      { k: "strength", zh: "受苦仍繼續服事", en: "Keep serving under persecution" },
      { k: "weakness", zh: "人見神蹟仍剛硬", en: "Signs do not soften the hard" }
    ],
    lesson: {
      zh: "門徒被下監、投火、扔進獸穴，卻都平安。然而看見的人仍想殺他們。神蹟不能代替心的選擇。忠心不是靠別人的回應。",
      en: "Jailed, thrown into furnaces and beast dens, they come out unharmed, yet watchers still seek to kill them. Wonders cannot make the choice of the heart. Faithfulness does not wait for applause."
    },
    quote: { ref: "1:5",
      zh: "他們行的奇事，都只奉耶穌的名",
      en: "in nothing did they work miracles save it were in the name of Jesus." },
    keyVerses: ["1:5", "1:30", "1:32", "1:33"],
    intro: {
      zh: "類似但以理書的火與獅（1:32-33）。",
      en: "Fire and beasts, as in Daniel (1:32–33)."
    },
    tip: {
      zh: "對照但以理書 3 章與 6 章。",
      en: "Compare Daniel 3 and 6."
    },
    related: ["happiest_people_on_earth", "old_divisions_return"]
  },

  // ── 004 ──────────────────────────────────────────────────────────────────
  {
    id: "pride_returns_after_two_centuries", book: "bom-4nephi", no: 4, kind: "other", type: "wisdom", rarity: 3,
    zh: "驕傲復起", en: "Pride Returns",
    tag: { zh: "貴衣與珍珠", en: "Costly Apparel" },
    role: { zh: "太平兩百年後（1:24-26）", en: "After two centuries (1:24–26)" },
    ch: [1],
    passages: ["1:23-29"],
    moves: [
      { zh: "華服珠寶", en: "Fine Things", ref: "1:24",
        dzh: "有人因驕傲而穿貴重衣服、戴珍珠。",
        den: "those who were lifted up in pride, such as the wearing of costly apparel, and all manner of fine pearls" },
      { zh: "公物不公", en: "No Longer Common", ref: "1:25",
        dzh: "從那時起，他們不再把財物公用。",
        den: "from that time forth they did have their goods and their substance no more common among them." }
    ],
    traits: [
      { k: "weakness", zh: "在繁榮中忘了本", en: "Forget their roots amid prosperity" },
      { k: "identity", zh: "分裂從外表與財物開始", en: "Division starts with dress and goods" }
    ],
    lesson: {
      zh: "衰敗不是一夜發生：先是富足，再是愛虛榮，然後分財、分人。提早留意小小的比較心。",
      en: "Decline does not come in a night: first plenty, then vanity, then divided goods and people. Catch small comparisons early."
    },
    quote: { ref: "1:25",
      zh: "從那時起，他們不再凡物公用",
      en: "from that time forth they did have their goods and their substance no more common among them." },
    keyVerses: ["1:23", "1:24", "1:25"],
    intro: {
      zh: "繁榮之後的轉捩點（1:24）。",
      en: "The turning point after plenty (1:24)."
    },
    tip: {
      zh: "對照希拉曼書 12 章摩爾門的嘆息。",
      en: "Compare Mormon’s lament in Helaman 12."
    },
    related: ["all_things_in_common", "old_divisions_return"]
  },

  // ── 005 ──────────────────────────────────────────────────────────────────
  {
    id: "old_divisions_return", book: "bom-4nephi", no: 5, kind: "other", type: "scheme", rarity: 3,
    zh: "舊分裂重現", en: "Old Divisions Return",
    tag: { zh: "又有拉曼人", en: "Lamanites Again" },
    role: { zh: "兩派分立與秘密結社（1:35-46）", en: "Two camps and secret bands (1:35–46)" },
    ch: [1],
    passages: ["1:35-46"],
    moves: [
      { zh: "大分裂", en: "A Great Division", ref: "1:35",
        dzh: "二百三十一年，人民中間起了大分裂。",
        den: "in the two hundred and thirty and first year, there was a great division among the people." },
      { zh: "舊誓重建", en: "Secret Oaths", ref: "1:42",
        dzh: "惡人又建立甘大安敦的秘密誓約。",
        den: "the wicked part of the people began again to build up the secret oaths and combinations of Gadianton." }
    ],
    traits: [
      { k: "weakness", zh: "名稱成了敵對旗號", en: "Names become battle lines" },
      { k: "identity", zh: "故意背叛而非無知", en: "Wilful revolt, not ignorance" }
    ],
    lesson: {
      zh: "舊名字、舊仇、舊密約一齊回來。三百年時兩邊同樣邪惡。分營壘以後，好壞很難再分。守住自己的心，比分清敵我更要緊。",
      en: "Old names, old grudges and old oaths return; by year 300 both sides are wicked alike. Once camps form, good and bad blur. Guarding your own heart matters more than sorting friend from foe."
    },
    quote: { ref: "1:45",
      zh: "尼腓人和拉曼人同樣極其邪惡",
      en: "both the people of Nephi and the Lamanites had become exceedingly wicked one like unto another." },
    keyVerses: ["1:35", "1:38", "1:42", "1:45"],
    intro: {
      zh: "舊日的敵意重燃（1:35）。",
      en: "Old hostility rekindled (1:35)."
    },
    tip: {
      zh: "對照列王紀上 12 章王國分裂。",
      en: "Compare the split of 1 Kings 12."
    },
    related: ["pride_returns_after_two_centuries", "ammaron_hides_the_records"]
  },

  // ── 006 ──────────────────────────────────────────────────────────────────
  {
    id: "ammaron_hides_the_records", book: "bom-4nephi", no: 6, kind: "person", type: "faith", rarity: 2,
    zh: "亞摩爾頓藏典", en: "Ammaron Hides the Records",
    tag: { zh: "為後世保存", en: "Kept for Later Days" },
    role: { zh: "末後的記錄守護者（1:47-49）", en: "The last keeper of the chapter (1:47–49)" },
    ch: [1],
    passages: ["1:47-49"],
    moves: [
      { zh: "聖靈催促", en: "Constrained by the Spirit", ref: "1:48",
        dzh: "亞摩爾頓受聖靈催促，把歷代聖典都藏起來。",
        den: "Ammaron, being constrained by the Holy Ghost, did hide up the records which were sacred" },
      { zh: "留待將來", en: "That They Might Come Again", ref: "1:49",
        dzh: "他為主藏起它們，使日後能重現給雅各家的餘民。",
        den: "he did hide them up unto the Lord that they might come again unto the remnant of the house of Jacob" }
    ],
    traits: [
      { k: "strength", zh: "在黑暗時代守護真理", en: "Guards truth in a dark age" },
      { k: "identity", zh: "後來交託給年幼的摩爾門", en: "Later entrusts the boy Mormon" }
    ],
    lesson: {
      zh: "當世風日下，亞摩爾頓做他能做的事：保存記錄，留給看得見的下一代。環境不好時，仍可以為將來留下些甚麼。",
      en: "As things darken, Ammaron does what he can: preserve the record for a generation that may see. In bad times one can still leave something for later."
    },
    quote: { ref: "1:49",
      zh: "使它們日後重臨雅各家餘民",
      en: "that they might come again unto the remnant of the house of Jacob" },
    keyVerses: ["1:47", "1:48", "1:49"],
    intro: {
      zh: "黑暗中的守典人（1:48）。",
      en: "A keeper of records in dark times (1:48)."
    },
    tip: {
      zh: "下一步看摩爾門書 1 章。",
      en: "Next: Mormon 1."
    },
    related: ["old_divisions_return", "all_things_in_common"]
  }
);
