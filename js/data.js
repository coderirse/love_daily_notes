/* ============================================================
 * 站点内容数据 —— 换成你们自己的故事，只改这个文件就够了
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
    title: "清和 & 小满",
    subtitle: "日常手账",
    names: ["清和", "小满"],
    startDate: "2022-05-20",
    tagline: "把普通的日子，过成值得记下的日子。"
  },

  anniversaries: [
    {
      title: "在一起纪念日",
      date: "2022-05-20",
      repeat: "yearly",
      major: true,
      note: "旧书店门口，一句轻轻的「那我们试试看吧」。"
    },
    {
      title: "清和的生日",
      date: "01-06",
      repeat: "yearly",
      note: "冬天里的一根蜡烛，和一碗热汤面。"
    },
    {
      title: "小满的生日",
      date: "08-11",
      repeat: "yearly",
      note: "夏天最热的日子，冰粉里多放一勺红糖。"
    },
    {
      title: "第一次见面",
      date: "2022-04-28",
      repeat: "once",
      note: "朋友聚会上，你递来的那杯水。"
    },
    {
      title: "第一次一起做饭",
      date: "2022-08-14",
      repeat: "once",
      note: "两碗煮得有点软的面，和一间乱糟糟的厨房。"
    },
    {
      title: "第一次看海",
      date: "2022-10-03",
      repeat: "once",
      note: "橘粉色的晚霞，和两串并排的脚印。"
    }
  ],

  diary: [
    {
      id: "d01",
      date: "2022-05-20",
      title: "决定在一起的那天",
      mood: "晴",
      tags: ["起点"],
      photos: ["photo-01-bookshop"],
      paragraphs: [
        "傍晚，我们在那家快打烊的旧书店门口站了很久。你翻着一本旧诗集，我假装在看窗外。",
        "后来你说：「那我们试试看吧。」声音很轻，像怕惊动了什么。我点点头，把这句话在心里又念了一遍。",
        "那天的风是暖的。回家路上，我买了一杯茶，坐在窗边发了很久的呆。"
      ]
    },
    {
      id: "d02",
      date: "2022-08-14",
      title: "两个人的厨房",
      mood: "甜",
      tags: ["日常", "烟火气"],
      photos: ["photo-02-kitchen"],
      paragraphs: [
        "第一次一起做饭。你切菜，我烧水，小小的厨房被弄得乱七八糟。",
        "面条煮得有点软，盐也放多了一点，可我们还是把两碗都吃完了。你说，下次会更好。后来真的每一次都更好。"
      ]
    },
    {
      id: "d03",
      date: "2022-10-03",
      title: "海边的日落",
      mood: "暖",
      tags: ["旅途", "看海"],
      photos: ["photo-03-seaside"],
      paragraphs: [
        "国庆假期，我们坐了很久的车去看海。到的时候太阳刚好要落下去。",
        "沙滩上留下两串并排的脚印，浪打上来，又轻轻把它们抹平。你在旁边说，没关系，明天再踩一遍。",
        "那天的晚霞是橘粉色的，一直到天黑都舍不得走。"
      ]
    },
    {
      id: "d04",
      date: "2023-01-06",
      title: "清和的生日",
      mood: "甜",
      tags: ["生日", "纪念日"],
      photos: ["photo-04-cake"],
      paragraphs: [
        "你偷偷订了一个很小的蛋糕，上面只插了一根蜡烛。关灯的时候，整间屋子只剩那一点火光。",
        "许愿的时候我想，去年这个时候，我们还不知道会走到今天。谢谢你把日子过得这么认真。"
      ]
    },
    {
      id: "d05",
      date: "2023-04-28",
      title: "第一次见面一周年",
      mood: "念",
      tags: ["纪念日", "回望"],
      photos: [],
      paragraphs: [
        "一年前的今天，我们在朋友的聚会上第一次说话。你递给我一杯水，问我要不要出去走走。",
        "一整年过去了，很多细节都开始模糊，可我依然记得那天路灯的样子，和你说话时微微偏过来的头。"
      ]
    },
    {
      id: "d06",
      date: "2023-08-11",
      title: "小满的生日",
      mood: "晴",
      tags: ["生日", "夏天"],
      photos: [],
      paragraphs: [
        "夏天最热的一天，我们去吃了巷子口那家冰粉。你把葡萄干都挑给了我。",
        "你说新的一岁最大的愿望，是明年、后年、很多很多年，都能这样一起过生日。我说好。"
      ]
    },
    {
      id: "d07",
      date: "2023-12-22",
      title: "冬至的糖炒栗子",
      mood: "暖",
      tags: ["日常", "冬天"],
      photos: ["photo-06-chestnuts"],
      paragraphs: [
        "冬至那天特别冷。下班路上闻到糖炒栗子的香味，我们买了一小袋，站在路边趁热剥着吃。",
        "你的手指被烫得直甩，栗子却一个接一个地剥好，放进我的手心。"
      ]
    },
    {
      id: "d08",
      date: "2024-05-20",
      title: "两周年",
      mood: "静",
      tags: ["纪念日"],
      photos: [],
      paragraphs: [
        "两周年。没有特别的仪式，只是像平常一样一起吃了晚饭，然后沿着河边慢慢走了一圈。",
        "你忽然说：「两年了，好像才刚开始。」我想了想，觉得你说得对。"
      ]
    },
    {
      id: "d09",
      date: "2024-10-26",
      title: "银杏铺满的小路",
      mood: "静",
      tags: ["四季", "秋天"],
      photos: ["photo-05-ginkgo"],
      paragraphs: [
        "秋天快要结束的时候，我们找到一条种满银杏的小路。风一吹，叶子就一片一片地落下来。",
        "你蹲下去，挑了两片最完整的，说一片夹在书里，一片留给我。现在它们都还在。"
      ]
    },
    {
      id: "d10",
      date: "2025-05-20",
      title: "三周年 · 坐慢车去远方",
      mood: "晴",
      tags: ["纪念日", "旅途"],
      photos: ["photo-08-trainwindow"],
      paragraphs: [
        "三周年，我们决定坐一趟慢车出门。火车开得很慢，窗外的稻田和远山一段一段地往后退。",
        "你把窗帘拉开一半，说这样光线刚刚好。我看着你，觉得这三年的时间也像这扇车窗，温柔又明亮。"
      ]
    },
    {
      id: "d11",
      date: "2026-05-20",
      title: "四周年 · 雨天在家",
      mood: "静",
      tags: ["纪念日", "日常"],
      photos: ["photo-07-rainwindow"],
      paragraphs: [
        "四周年那天下了一整天的雨。我们哪儿也没去，泡了茶，坐在窗边听雨。",
        "你说，一年又一年，好像什么都没变，又好像什么都更踏实了一点。桌上的茶凉了，窗外的雨还没停。"
      ]
    },
    {
      id: "d12",
      date: "2026-12-12",
      title: "今年的第一场雪",
      mood: "念",
      tags: ["四季", "冬天"],
      photos: ["photo-09-snowlamp"],
      paragraphs: [
        "十二月的第二个周末，今年冬天的第一场雪落了下来。傍晚出门，看见路灯底下的雪一片一片地亮。",
        "你从身后递来围巾，说：「看，下雪了。」我忽然很想把这个普通的傍晚，认认真真地记下来。",
        "—— 手账还在继续。"
      ]
    }
  ],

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
