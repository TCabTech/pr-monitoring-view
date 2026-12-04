'use strict';

const december2026 = (() => {
 const detailedEvents = [
  {
    "id": "dec-icao-bangkok",
    "scope": "国际",
    "date": "12.01",
    "category": "国际协调",
    "region": "泰国",
    "topic": "国际协调",
    "title": "ICAO 曼谷会议公布先进空中交通声明",
    "summary": "与会各方提出协调监管框架和运行标准、推动新型航空器融入现有空域，并加强基础设施与跨部门协作。",
    "sources": [
      [
        "国际民航组织",
        "声明原文",
        "https://www.icao.int/sites/default/files/Meetings/AAM2026/ICAO-AAM-2026-Bangkok-Statement-on-Advanced-Air-Mobility.pdf"
      ],
      [
        "国际民航组织",
        "会议官网",
        "https://www.icao.int/events/second-advanced-air-mobility-symposium-aam-2026"
      ]
    ],
    "details": [
      "声明于 12 月 1 日在曼谷先进空中交通研讨会上介绍。会议于 12 月 1–3 日举行，讨论 eVTOL 和无人机安全运行、全球互操作及基础设施。"
    ]
  },
  {
    "id": "dec-chengdu-scenes",
    "scope": "国内",
    "date": "12.01",
    "category": "场景开放",
    "region": "中国",
    "topic": "场景开放",
    "title": "成都发布涵盖低空经济的应用场景机会清单",
    "summary": "成都发布 135 项应用场景机会，覆盖低空经济、智慧城市等多个领域，低空相关场景包括山地搜救和园区空中巡检。",
    "sources": [
      [
        "每日经济新闻",
        "现场报道",
        "https://www.nbd.com.cn/articles/2026-12-01/4664493.html"
      ],
      [
        "四川日报",
        "现场报道",
        "https://kandian.sina.cn/article_7517400647_1c0126e4705909g3mm.html"
      ]
    ],
    "details": []
  },
  {
    "id": "dec-huaihua-promotion",
    "scope": "国内",
    "date": "12.01",
    "category": "招商推介",
    "region": "中国",
    "topic": "招商推介",
    "title": "怀化在北京举行低空经济产业招商推介会",
    "summary": "怀化市城发集团介绍当地应用场景和产业配套，近 30 家企业和机构代表参加。",
    "sources": [
      [
        "怀化市人民政府",
        "政府门户报道",
        "https://www.huaihua.gov.cn/huaihua/c101112/202612/f841310b83ab4e90965614f7b4151760.shtml"
      ]
    ],
    "details": []
  },
  {
    "id": "dec-yuhang-matchmaking",
    "scope": "国内",
    "date": "12.01–12.02",
    "category": "产业活动",
    "region": "中国",
    "topic": "产业活动",
    "title": "杭州余杭举办民用无人机供需对接活动",
    "summary": "无人机企业现场展示巡检、救援和物流投送等应用，天目山实验室与多家机构签署合作。",
    "sources": [
      [
        "余杭发布",
        "媒体转载",
        "https://www.gkzhan.com/news/detail/198142.html"
      ],
      [
        "北创大为低空经济",
        "行业报道",
        "https://www.evtol.bj.cn/news/571.html"
      ]
    ],
    "details": []
  },
  {
    "id": "dec-zhuhai-airshow-preview",
    "scope": "国内",
    "date": "12.04",
    "category": "展会预告",
    "region": "中国",
    "topic": "展会预告",
    "title": "珠海航展展前盘点：载人 eVTOL 集中在 12 号馆",
    "summary": "第十六届中国航展将于 12 月 7–13 日举行。公开展位资料列出峰飞航空、沃飞长空、齐飞航空、览翌航空、天翎科、沃兰特、小鹏汇天、华羽先翔等企业。零重力、尚飞航空、巽飞航空和易飞智造已有可核的参展预告。",
    "sources": [
      [
        "低小空",
        "参展商名录与展位",
        "https://dixiaokong.cn/airshow-2026"
      ],
      [
        "科技区角",
        "12 号馆展位梳理",
        "https://m.x-techcon.com/article/212528.html"
      ],
      [
        "天空之家",
        "12 月 4 日展前报道",
        "https://skyfamily.com.cn/news/2/5025.html"
      ],
      [
        "零重力",
        "企业预告",
        "https://lzlair.com/news/172.html"
      ],
      [
        "尚飞航空／自动化网",
        "企业预告转载",
        "https://www.zidonghua.com.cn/CECTF/ShowInME/423431.html"
      ],
      [
        "人民网四川频道",
        "巽飞航空参展预告",
        "https://sc.people.com.cn/n2/2026/1201/c345167-41766786.html"
      ],
      [
        "IT之家",
        "易飞智造展品预告",
        "https://www.ithome.com/1/033/353.htm"
      ]
    ],
    "details": [
      "12 号馆已核展位：峰飞航空 H12W1、沃飞长空 H12E15、齐飞航空 H12E16、览翌航空 H12E17、天翎科 H12E18、零重力 H12W5、易飞智造 H12W6。公开展位资料另列沃兰特、小鹏汇天、华羽先翔和联合飞机。尚飞航空在 13 号馆 H13E2。",
      "已有展品预告：尚飞航空拟静态展示 TX1000 等重载无人运输装备，巽飞航空拟展示全尺寸“文鳐”WY1600 验证机，易飞智造 11 月 27 日预告将携六座 EF20 参展。其他列名企业的展品、首发及动态演示安排待进一步核实。"
    ]
  },
  {
    "id": "dec-aridge-bali-garuda",
    "scope": "小鹏汇天",
    "date": "12.03",
    "category": "海外进展",
    "region": "印度尼西亚",
    "topic": "海外进展",
    "title": "小鹏汇天在巴厘岛完成飞行演示，与印尼鹰航签署备忘录",
    "summary": "汇天“陆地航母”飞行器在巴厘岛新亚洲论坛完成公开演示。汇天同日与印尼鹰航签署合作备忘录，双方拟探索文旅、应急救援等应用。",
    "sources": [
      [
        "印尼安塔拉通讯社",
        "现场图片报道",
        "https://www.antarafoto.com/view/2921303/demonstration-of-evtol-aircraft"
      ],
      [
        "财新",
        "签约现场报道",
        "https://www.caixin.com/2026-12-03/102511479.html"
      ],
      [
        "Bisnis Indonesia",
        "印尼当地报道",
        "https://market.bisnis.com/read/20261203/192/2026614/garuda-giaa-gaet-aridge-siapkan-teknologi-mobil-terbang-di-ri"
      ],
      [
        "新能源时代",
        "演示及海外布局报道",
        "https://www.ne-time.cn/web/article/40484"
      ]
    ],
    "details": [
      "巴厘岛是汇天继中东之后的第二个海外布局站点，也是其东南亚首站。飞行在巴厘岛努沙杜瓦举行。",
      "备忘录列出合作探索方向，包括应用场景和适配当地市场的产品。商业运行时间仍未确定。"
    ]
  },
  {
    "id": "dec-skydrive-samui",
    "scope": "SkyDrive",
    "date": "12.03",
    "category": "海外进展",
    "region": "泰国",
    "topic": "海外进展",
    "title": "SkyDrive 研究苏梅岛机场接驳和沿海观光航线",
    "summary": "SkyDrive 和曼谷航空拟研究机场至波普地区的接驳，以及沿海观光两种方案。公司把 2029 年列为 SD-05 在泰国投入服务的目标。",
    "sources": [
      [
        "SkyDrive",
        "企业公告",
        "https://skydrive.co.jp/en/news/73403/"
      ]
    ],
    "details": [
      "两家公司已于 7 月签署备忘录。本月披露的是具体航线构想，两项方案仍需评估。"
    ]
  },
  {
    "id": "dec-volant-piloted-circuit",
    "scope": "沃兰特",
    "date": "12.01",
    "category": "试飞进展",
    "region": "中国",
    "topic": "试飞进展",
    "title": "沃兰特 VE25-100 在自贡完成有人驾驶全转换五边航线飞行",
    "summary": "试飞员驾驶“天行”适航验证机 AC102，从垂直起飞转入巡航，绕场完成转弯和进近，再转换回垂直飞行并降落。",
    "sources": [
      [
        "沃兰特",
        "企业公告",
        "https://www.volantaerotech.com/news/inner/id/37.html"
      ],
      [
        "自贡网",
        "现场报道",
        "https://www.zgm.cn/content/6b0eb5d4076e1"
      ]
    ],
    "details": [
      "本次试飞于 12 月 1 日完成，沃兰特于 12 月 2 日披露。下一步将继续实施大气校准和飞行包线扩展等试飞任务。"
    ]
  },
  {
    "id": "dec-zero-gravity-zhuhai",
    "scope": "零重力",
    "date": "12.01",
    "category": "品牌传播",
    "region": "中国",
    "topic": "品牌传播",
    "title": "零重力发布珠海航展参展预告",
    "summary": "零重力发布第十六届中国航展邀请，展位位于 12 号馆 H12W5。",
    "sources": [
      [
        "零重力",
        "企业官网预告",
        "https://lzlair.com/news/172.html"
      ],
      [
        "低小空",
        "参展商名录与展位",
        "https://dixiaokong.cn/airshow-2026"
      ]
    ],
    "details": []
  },
  {
    "id": "dec-shangfei-zhuhai",
    "scope": "尚飞航空",
    "date": "12.03",
    "category": "品牌传播",
    "region": "中国",
    "topic": "品牌传播",
    "title": "尚飞航空预告在珠海航展展示 TX1000 重载无人机",
    "summary": "尚飞航空公布参展计划，拟在 13 号馆 H13E2 静态展示 TX1000 等重载无人运输装备。",
    "sources": [
      [
        "尚飞航空／自动化网",
        "企业预告转载",
        "https://www.zidonghua.com.cn/CECTF/ShowInME/423431.html"
      ],
      [
        "低小空",
        "参展商名录与展位",
        "https://dixiaokong.cn/airshow-2026"
      ]
    ],
    "details": []
  },
  {
    "id": "dec-xunfei-zhuhai",
    "scope": "巽飞航空",
    "date": "12.01",
    "category": "品牌传播",
    "region": "中国",
    "topic": "品牌传播",
    "title": "巽飞航空将携全尺寸“文鳐”WY1600 参加珠海航展",
    "summary": "据青羊区公开消息，巽飞航空拟展出面向应急医疗救援的全尺寸 WY1600 验证机。上一届航展展出的是缩比样机。",
    "sources": [
      [
        "人民网四川频道",
        "青羊区参展消息",
        "https://sc.people.com.cn/n2/2026/1201/c345167-41766786.html"
      ],
      [
        "凤凰网四川",
        "企业采访",
        "https://news.ifeng.com/c/8yYRBQjqw0a"
      ]
    ],
    "details": []
  },
  {
    "id": "dec-archer-midwest-zee",
    "scope": "Archer",
    "date": "12.01",
    "category": "订单与合作",
    "region": "美国",
    "topic": "订单与合作",
    "title": "Midwest ATC 计划引入 Archer 的空域信息工具",
    "summary": "Midwest ATC 拟用 Archer 的 ZEE 工具辅助通话检索、事件分析和训练。",
    "sources": [
      [
        "Archer Aviation",
        "联合公告",
        "https://www.investors.archer.com/news/news-details/2026/Midwest-ATC-to-Arm-Its-Air-Traffic-Controllers-with-Enhanced-Airspace-Intelligence-Powered-by-Archers-ZEE-AI-Model/default.aspx"
      ]
    ],
    "details": []
  },
  {
    "id": "dec-inflync-bangkok-forum",
    "scope": "天翎科",
    "date": "11.30",
    "category": "海外进展",
    "region": "泰国",
    "topic": "跨月补录",
    "title": "天翎科联合创始人列入曼谷先进空中交通论坛议程",
    "summary": "曼谷论坛周首日议程列出天翎科联合创始人兼首席营销官 Louise Lu，拟参加先进空中交通圆桌。该议程为追踪天翎科在东南亚的行业交流提供了线索。",
    "sources": [
      [
        "NexAvian",
        "主办方公开议程",
        "https://nexavian.com/apac-aam-dialogue-bangkok-2026"
      ]
    ],
    "details": [
      "11 月 30 日的 APAC AAM Dialogue 是曼谷论坛周活动，按实际日期跨月补录。公开议程可核，实际出席及当地项目进展待企业或会后披露确认。"
    ]
  }
];
 const industry = [];
 const events = {};
 const eventSources = {};
 const detailBySource = {};
 for (const event of detailedEvents) {
  const {id,scope,date,category,title,summary,sources}=event;
  const key=['2026-12',scope,date,category].join('|');
  const [label,,url]=sources[0];
  const copy='<strong>'+title+'</strong>。'+summary;
  detailBySource[key]=id;
  eventSources[key]={label,url};
  if(scope==='国内'||scope==='国际') industry.push([date,scope,category,copy,label,url]);
  else (events[scope]??=[]).push([date,category,copy,label,url]);
 }
 const highlightIds=['dec-icao-bangkok','dec-chengdu-scenes','dec-zhuhai-airshow-preview','dec-aridge-bali-garuda','dec-skydrive-samui','dec-volant-piloted-circuit'];
 const highlights=highlightIds.map(id=>detailedEvents.find(event=>event.id===id));
 return {
  report:{cutoff:'截至 12.04 11:20（北京时间）',metrics:[],summaries:[],industry,events,stats:[]},
  media:[],social:[],eventSources,detailBySource,detailedEvents,
  edition:{period:'2026 年 12 月 · 截至 12.04 11:20（北京时间）',photo:'december-icao-bangkok.webp',photoAlt:'ICAO 2026 曼谷先进空中交通研讨会官方海报',photoCredit:'国际民航组织',photoUrl:detailedEvents[0].sources[1][2],events:highlights},
  judgment:{headline:'汇天在印尼完成飞行演示，珠海航展开幕在即',regions:[['海外','ICAO 曼谷会议提出协调监管与空域运行。汇天在巴厘岛飞行并签署合作备忘录，SkyDrive 正研究苏梅岛接驳和观光航线。'],['国内','成都发布涵盖低空经济的应用场景清单。沃兰特在自贡完成有人驾驶全转换五边飞行，多家 eVTOL 企业陆续披露珠海航展参展安排。']]}
 };
})();
