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
    "id": "dec-archer-wisk-close",
    "scope": "Archer",
    "date": "12.01",
    "category": "资本与经营",
    "region": "美国",
    "topic": "资本与经营",
    "title": "Archer 完成对波音旗下 Wisk、SkyGrid 和 Insitu 的收购",
    "summary": "交易于 12 月 1 日交割，Archer 于 2 日公告。波音获 Archer 股份并成为其最大股东。",
    "sources": [
      [
        "美国证券交易委员会",
        "Archer 8-K",
        "https://www.sec.gov/Archives/edgar/data/1824502/000110465926133615/tm2630902d1_8k.htm"
      ],
      [
        "Archer Aviation",
        "企业公告",
        "https://investors.archer.com/news/news-details/2026/Archer-Closes-Acquisition-of-Boeings-Wisk-Insitu-and-SkyGrid-Adding-Significant-Revenue-Generating-Operations-to-Its-Business/default.aspx"
      ]
    ],
    "details": [
      "三项业务分别涉及自主飞行、数字空域管理和无人机系统。此次更新按 SEC 文件记载的交割日归档。"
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
    "id": "dec-lanxiao-lx1",
    "scope": "蓝霄航空",
    "date": "12.02",
    "category": "试飞进展",
    "region": "中国",
    "topic": "试飞进展",
    "title": "蓝霄航空披露 LX1 混动货运 eVTOL 初样机试飞进展",
    "summary": "蓝霄航空在 WISE 大会上介绍，LX1 初样机已于 6 月完成全倾转软过渡试飞，自研航空增程器也已向部分早期客户销售。",
    "sources": [
      [
        "36氪",
        "主办方现场实录",
        "https://ad.36kr.com/p/4094484997407494"
      ]
    ],
    "details": [
      "36氪于 12 月 2 日刊发圆桌实录。试飞发生在 6 月，当前记录归入 12 月披露。"
    ]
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
 const highlightIds=['dec-icao-bangkok','dec-chengdu-scenes','dec-archer-wisk-close','dec-skydrive-samui','dec-lanxiao-lx1'];
 const highlights=highlightIds.map(id=>detailedEvents.find(event=>event.id===id));
 return {
  report:{cutoff:'截至 12.04 10:54（北京时间）',metrics:[],summaries:[],industry,events,stats:[]},
  media:[],social:[],eventSources,detailBySource,detailedEvents,
  edition:{period:'2026 年 12 月 · 截至 12.04 10:54（北京时间）',photo:'december-icao-bangkok.webp',photoAlt:'ICAO 2026 曼谷先进空中交通研讨会官方海报',photoCredit:'国际民航组织',photoUrl:detailedEvents[0].sources[1][2],events:highlights},
  judgment:{headline:'曼谷会议讨论空域协同，主机厂推进并购与航线研究',regions:[['海外','ICAO 曼谷会议提出协调监管标准和空域运行。Archer 完成收购，SkyDrive 披露泰国苏梅岛两种航线构想。'],['国内','成都公布涵盖低空经济的应用场景清单。蓝霄航空披露 LX1 初样机已于 6 月完成全倾转软过渡试飞。']]}
 };
})();
