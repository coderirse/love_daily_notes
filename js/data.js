/* ============================================================
 * 站点内容数据 —— 想改成自己的故事，只改这个文件就够了
 * ------------------------------------------------------------
 * site.startDate      在一起的日期（YYYY-MM-DD），计时与天数自动计算
 * anniversaries[]     纪念日：date 写 "YYYY-MM-DD"（带起点）或 "MM-DD"（只按每年算）
 *                     repeat: "yearly" 每年重复 / "once" 只记那一天
 *                     major: true 会高亮显示
 * diary[]             日记：mood 是单字心情，tags 是标签，
 *                     photos 填 photos 里的 id，paragraphs 是正文段落
 * photos[]            相册与日记配图：src 指向 assets/photos/ 下的图片，
 *                     category 是相册分类（分类按钮自动生成）
 * ============================================================ */
window.SITE_DATA = {
  site: {
    title: "LZC & LYQ",
    subtitle: "日常手账",
    names: ["LZC", "LYQ"],
    startDate: "2026-12-15",
    tagline: "把普通的日子，过成值得记下的日子。"
  },

  anniversaries: [
    {
      title: "在一起纪念日",
      date: "2026-12-15",
      repeat: "yearly",
      major: true,
      note: "故事从这一天开始，往后的日子都算数。"
    },
    {
      title: "LZC 的生日",
      date: "07-12",
      repeat: "yearly",
      note: "盛夏的蜡烛，和一碗卧了蛋的长寿面。"
    },
    {
      title: "LYQ 的生日",
      date: "02-11",
      repeat: "yearly",
      note: "冬末的蜡烛，和一杯热乎乎的奶茶。"
    }
  ],

  // 目前还没有写下日记，第一篇等你来写。
  // 格式示例：
  // {
  //   id: "d01",
  //   date: "2026-12-15",
  //   title: "小标题",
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
      caption: "海边日落，两串并排的脚印",
      date: "2022-10-03",
      category: "旅途"
    },
    {
      id: "photo-01-bookshop",
      src: "assets/photos/photo-01-bookshop.jpg",
      caption: "旧书店的午后，一杯茶和几本旧书",
      date: "2022-05-20",
      category: "日常"
    },
    {
      id: "photo-05-ginkgo",
      src: "assets/photos/photo-05-ginkgo.jpg",
      caption: "银杏落满的小路",
      date: "2024-10-26",
      category: "四季"
    },
    {
      id: "photo-04-cake",
      src: "assets/photos/photo-04-cake.jpg",
      caption: "只插了一根蜡烛的小蛋糕",
      date: "2023-01-06",
      category: "纪念日"
    },
    {
      id: "photo-08-trainwindow",
      src: "assets/photos/photo-08-trainwindow.jpg",
      caption: "慢车窗外，稻田和远山",
      date: "2025-05-20",
      category: "旅途"
    },
    {
      id: "photo-02-kitchen",
      src: "assets/photos/photo-02-kitchen.jpg",
      caption: "第一次一起做饭，两碗面",
      date: "2022-08-14",
      category: "日常"
    },
    {
      id: "photo-09-snowlamp",
      src: "assets/photos/photo-09-snowlamp.jpg",
      caption: "今年第一场雪，路灯下",
      date: "2026-12-12",
      category: "四季"
    },
    {
      id: "photo-06-chestnuts",
      src: "assets/photos/photo-06-chestnuts.jpg",
      caption: "冬至的糖炒栗子",
      date: "2023-12-22",
      category: "日常"
    },
    {
      id: "photo-07-rainwindow",
      src: "assets/photos/photo-07-rainwindow.jpg",
      caption: "雨天在家，茶凉了雨没停",
      date: "2026-05-20",
      category: "日常"
    }
  ]
};
