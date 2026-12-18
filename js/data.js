/* ============================================================
 * 站点内容数据 —— 想改成自己的故事，只改这个文件就够了
 * ------------------------------------------------------------
 * 多语言写法：普通文字可以直接写字符串（三种语言通用），
 *            需要翻译的可以写成 { zh: "中文", en: "English", ja: "日本語" }，
 *            页面会跟随右上角的语言切换。
 * ------------------------------------------------------------
 * site.startDate      在一起的日期（YYYY-MM-DD），计时与天数自动计算
 * site.title/names    站名与两个人的称呼
 * site.tagline        首页与页脚的标语（支持多语言对象）
 * anniversaries[]     纪念日：date 写 "YYYY-MM-DD"（带起点）或 "MM-DD"（只按每年算）
 *                     repeat: "yearly" 每年重复 / "once" 只记那一天
 *                     major: true 会高亮显示
 * diary[]             日记：mood 是单字心情，tags 是标签，
 *                     photos 填 photos 里的 id，paragraphs 是正文段落
 *                     （这些字段同样支持 { zh, en, ja } 多语言写法）
 * photos[]            相册与日记配图：src 指向 assets/photos/ 下的图片，
 *                     category 是相册分类（分类按钮自动生成）
 * ============================================================ */
window.SITE_DATA = {
  site: {
    title: "LZC & LYQ",
    names: ["LZC", "LYQ"],
    startDate: "2026-12-15",
    tagline: {
      zh: "不写誓言，只记日常。",
      en: "No grand promises — just the everyday.",
      ja: "大きな言葉より、ふたりの日常。"
    }
  },

  anniversaries: [
    {
      title: { zh: "在一起纪念日", en: "Our Anniversary", ja: "付き合った記念日" },
      date: "2026-12-15",
      repeat: "yearly",
      major: true,
      note: {
        zh: "故事从这一天开始。",
        en: "The day our story begins.",
        ja: "ここから、ふたりの物語が始まる。"
      }
    },
    {
      title: { zh: "LZC 的生日", en: "LZC's Birthday", ja: "LZCの誕生日" },
      date: "07-12",
      repeat: "yearly",
      note: {
        zh: "七月十二，盛夏。",
        en: "July 12 — midsummer.",
        ja: "7月12日、真夏。"
      }
    },
    {
      title: { zh: "LYQ 的生日", en: "LYQ's Birthday", ja: "LYQの誕生日" },
      date: "02-11",
      repeat: "yearly",
      note: {
        zh: "二月十一，冬末。",
        en: "February 11 — late winter.",
        ja: "2月11日、冬の終わり。"
      }
    }
  ],

  // 目前还没有写下日记，第一篇等你来写。
  // 格式示例：
  // {
  //   id: "d01",
  //   date: "2026-12-15",
  //   title: { zh: "小标题", en: "Title", ja: "タイトル" },
  //   mood: "晴",
  //   tags: ["日常"],
  //   photos: ["photo-01-bookshop"],
  //   paragraphs: ["第一段……", "第二段……"]
  // }
  diary: [],

  photos: [
    {
      id: "photo-03-seaside",
      src: "assets/photos/photo-03-seaside.jpg",
      caption: {
        zh: "海边日落，两串并排的脚印",
        en: "Sunset by the sea, two trails of footprints",
        ja: "海辺の夕暮れ、並んだふたつの足あと"
      },
      date: "2022-10-03",
      category: { zh: "旅途", en: "Travel", ja: "旅" }
    },
    {
      id: "photo-01-bookshop",
      src: "assets/photos/photo-01-bookshop.jpg",
      caption: {
        zh: "旧书店的午后，一杯茶和几本旧书",
        en: "An afternoon in a secondhand bookshop — tea and old books",
        ja: "古書店の午後、一杯のお茶と古い本"
      },
      date: "2022-05-20",
      category: { zh: "日常", en: "Everyday", ja: "日常" }
    },
    {
      id: "photo-05-ginkgo",
      src: "assets/photos/photo-05-ginkgo.jpg",
      caption: {
        zh: "银杏落满的小路",
        en: "A path covered in ginkgo leaves",
        ja: "銀杏の落ち葉が敷きつめた小道"
      },
      date: "2024-10-26",
      category: { zh: "四季", en: "Seasons", ja: "四季" }
    },
    {
      id: "photo-04-cake",
      src: "assets/photos/photo-04-cake.jpg",
      caption: {
        zh: "只插了一根蜡烛的小蛋糕",
        en: "A small cake with a single candle",
        ja: "ろうそく一本だけの小さなケーキ"
      },
      date: "2023-01-06",
      category: { zh: "纪念日", en: "Milestones", ja: "記念日" }
    },
    {
      id: "photo-08-trainwindow",
      src: "assets/photos/photo-08-trainwindow.jpg",
      caption: {
        zh: "慢车窗外，稻田和远山",
        en: "Rice fields and distant hills from a slow train",
        ja: "鈍行の窓の外、田んぼと遠い山"
      },
      date: "2025-05-20",
      category: { zh: "旅途", en: "Travel", ja: "旅" }
    },
    {
      id: "photo-02-kitchen",
      src: "assets/photos/photo-02-kitchen.jpg",
      caption: {
        zh: "第一次一起做饭，两碗面",
        en: "Our first time cooking together — two bowls of noodles",
        ja: "はじめて一緒に作った、二杯の麺"
      },
      date: "2022-08-14",
      category: { zh: "日常", en: "Everyday", ja: "日常" }
    },
    {
      id: "photo-09-snowlamp",
      src: "assets/photos/photo-09-snowlamp.jpg",
      caption: {
        zh: "今年第一场雪，路灯下",
        en: "First snow of the year, under the streetlamp",
        ja: "今年はじめての雪、街灯の下"
      },
      date: "2026-12-12",
      category: { zh: "四季", en: "Seasons", ja: "四季" }
    },
    {
      id: "photo-06-chestnuts",
      src: "assets/photos/photo-06-chestnuts.jpg",
      caption: {
        zh: "冬至的糖炒栗子",
        en: "Roasted chestnuts on the shortest day",
        ja: "冬至の焼き栗"
      },
      date: "2023-12-22",
      category: { zh: "日常", en: "Everyday", ja: "日常" }
    },
    {
      id: "photo-07-rainwindow",
      src: "assets/photos/photo-07-rainwindow.jpg",
      caption: {
        zh: "雨天在家，茶凉了雨没停",
        en: "A rainy day in — tea gone cold, rain still falling",
        ja: "雨の日は家で。お茶は冷めて、雨はまだ降る"
      },
      date: "2026-05-20",
      category: { zh: "日常", en: "Everyday", ja: "日常" }
    }
  ]
};
