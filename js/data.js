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
 * photoCategories[]   相册分类（按照片主体）：key 给 photos[].category 用，label 支持多语言
 * photos[]            相册与日记配图：src 指向 assets/photos/ 下的图片；
 *                     date 取自照片 EXIF 拍摄日期；
 *                     category 填 photoCategories 里的 key（scenery 风景 / together 合照 / screenshot 截图）；
 *                     location 是拍摄地点（按 EXIF 的 GPS 坐标反查），coords 是原始经纬度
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
  //   photos: ["snow-garden-03"],
  //   paragraphs: ["第一段……", "第二段……"]
  // }
  diary: [],

  // 相册分类（按照片主体）：新增照片时把 photos[].category 填成这里的 key
  photoCategories: [
    { key: "scenery", label: { zh: "风景", en: "Scenery", ja: "風景" } },
    { key: "together", label: { zh: "合照", en: "Us Together", ja: "ツーショット" } },
    { key: "screenshot", label: { zh: "截图", en: "Screenshots", ja: "スクリーンショット" } }
  ],

  photos: [
    {
      id: "snow-window-03",
      src: "assets/photos/snow-window-03.jpg",
      caption: {
        zh: "红砖楼、松树和远处的塔",
        en: "Red-brick halls, pines and a distant tower",
        ja: "赤煉瓦の校舎、松、そして遠くの塔"
      },
      date: "2026-12-06",
      category: "scenery",
      location: { zh: "北京 · 学院路", en: "Xueyuan Road, Beijing", ja: "北京・学院路" },
      coords: "39.993136, 116.341650"
    },
    {
      id: "snow-garden-03",
      src: "assets/photos/snow-garden-03.jpg",
      caption: {
        zh: "雪越下越密，灯柱也积了雪",
        en: "Snow thickening — even the lamppost turns white",
        ja: "降りしきる雪、ランプにも雪が積もる"
      },
      date: "2026-12-06",
      category: "scenery",
      location: { zh: "北京 · 学院路", en: "Xueyuan Road, Beijing", ja: "北京・学院路" },
      coords: "39.988539, 116.347903"
    },
    {
      id: "snow-window-01",
      src: "assets/photos/snow-window-01.jpg",
      caption: {
        zh: "窗外，雪落满了车棚和屋顶",
        en: "Outside the window, snow on the bike shed and rooftops",
        ja: "窓の外、駐輪場も屋根も雪化粧"
      },
      date: "2026-12-06",
      category: "scenery",
      location: { zh: "北京 · 学院路", en: "Xueyuan Road, Beijing", ja: "北京・学院路" },
      coords: "39.993231, 116.341358"
    },
    {
      id: "snow-dusk-01",
      src: "assets/photos/snow-dusk-01.jpg",
      caption: {
        zh: "傍晚，雪地上多了几串脚印",
        en: "Evening — a few trails of footprints on the snow",
        ja: "夕暮れ、雪の上に足あとが増える"
      },
      date: "2026-12-06",
      category: "scenery",
      location: { zh: "北京 · 中关村", en: "Zhongguancun, Beijing", ja: "北京・中関村" },
      coords: "39.978039, 116.326392"
    },
    {
      id: "snow-window-02",
      src: "assets/photos/snow-window-02.jpg",
      caption: {
        zh: "雪越下越大，楼群慢慢模糊",
        en: "Snow falling harder, the buildings fading out",
        ja: "雪が強まって、建物がかすんでいく"
      },
      date: "2026-12-06",
      category: "scenery",
      location: { zh: "北京 · 学院路", en: "Xueyuan Road, Beijing", ja: "北京・学院路" },
      coords: "39.993136, 116.341650"
    },
    {
      id: "snow-garden-01",
      src: "assets/photos/snow-garden-01.jpg",
      caption: {
        zh: "雪后的园子，松枝都白了",
        en: "After the snow — pines turned white",
        ja: "雪の庭、松の枝も真っ白に"
      },
      date: "2026-12-06",
      category: "scenery",
      location: { zh: "北京 · 学院路", en: "Xueyuan Road, Beijing", ja: "北京・学院路" },
      coords: "39.988539, 116.347903"
    },
    {
      id: "snow-morning-01",
      src: "assets/photos/snow-morning-01.jpg",
      caption: {
        zh: "第二天清晨，枝头挂满了雪",
        en: "The next morning, branches full of snow",
        ja: "翌朝、枝いっぱいの雪"
      },
      date: "2026-12-07",
      category: "scenery",
      location: { zh: "北京 · 学院路", en: "Xueyuan Road, Beijing", ja: "北京・学院路" },
      coords: "39.989656, 116.350006"
    },
    {
      id: "snow-garden-02",
      src: "assets/photos/snow-garden-02.jpg",
      caption: {
        zh: "树下看雪，草地上一层薄白",
        en: "Snow from under the trees, a thin white on the lawn",
        ja: "木の下から見る雪、芝生にうっすら白"
      },
      date: "2026-12-06",
      category: "scenery",
      location: { zh: "北京 · 学院路", en: "Xueyuan Road, Beijing", ja: "北京・学院路" },
      coords: "39.988539, 116.347903"
    },
    {
      id: "snow-window-04",
      src: "assets/photos/snow-window-04.jpg",
      caption: {
        zh: "雪幕里的树影和楼影",
        en: "Tree shadows and buildings behind the curtain of snow",
        ja: "雪の幕の向こうの木々と建物"
      },
      date: "2026-12-06",
      category: "scenery",
      location: { zh: "北京 · 学院路", en: "Xueyuan Road, Beijing", ja: "北京・学院路" },
      coords: "39.993136, 116.341650"
    },
    {
      id: "snow-dusk-02",
      src: "assets/photos/snow-dusk-02.jpg",
      caption: {
        zh: "夜色落下来，路灯一盏盏亮了",
        en: "Night falls, the lamps come on one by one",
        ja: "夜が更けて、街灯がひとつずつ灯る"
      },
      date: "2026-12-06",
      category: "scenery",
      location: { zh: "北京 · 中关村", en: "Zhongguancun, Beijing", ja: "北京・中関村" },
      coords: "39.978039, 116.326392"
    },
    {
      id: "snow-window-05",
      src: "assets/photos/snow-window-05.jpg",
      caption: {
        zh: "同一扇窗，一秒后又按了一次快门",
        en: "The same window, one second later",
        ja: "同じ窓、1秒後のもう一枚"
      },
      date: "2026-12-06",
      category: "scenery",
      location: { zh: "北京 · 学院路", en: "Xueyuan Road, Beijing", ja: "北京・学院路" },
      coords: "39.993136, 116.341650"
    }
  ]
};
