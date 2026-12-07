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
    "details": [
      "推介会在北京举办，面向低空产业企业和机构介绍怀化可供对接的应用场景及产业配套。"
    ]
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
    "details": [
      "活动以供需对接为主，现场展示区包含城市治理、应急救援和物流投送等场景。"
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
    "title": "零重力将在珠海航展 12 号馆参展",
    "summary": "零重力将参加第十六届中国航展，展位位于 12 号馆 H12W5。",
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
    "details": [
      "零重力是国内 eVTOL 研制商，本届航展在珠海金湾主展区设置专门的 eVTOL 展馆。"
    ]
  },
  {
    "id": "dec-shangfei-zhuhai",
    "scope": "尚飞航空",
    "date": "12.03",
    "category": "品牌传播",
    "region": "中国",
    "topic": "品牌传播",
    "title": "尚飞航空拟在珠海航展展示 TX1000 重载运输装备",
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
    "details": [
      "本届航展设主展区及专题展区，尚飞展位在金湾主展区。参展预告安排的是静态展示。"
    ]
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
    "details": [
      "巽飞航空是成都 eVTOL 研制商，WY1600 的应急医疗方案包括医护人员和担架病员的舱内布置。"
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
    "details": [
      "Midwest ATC 是美国的空中交通管制服务商。ZEE 拟用于为管制员检索历史通信和训练提供辅助。"
    ]
  },
  {
    "id": "dec-shunde-verification-fund",
    "scope": "国内",
    "date": "12.04",
    "category": "产业基础设施",
    "region": "中国",
    "topic": "产业基础设施",
    "title": "顺德启动低空适航验证产业培育基金",
    "summary": "三批产业项目集中签约，总投资 6 亿元。顺德超低空飞行器适航验证产业园同步启动产业培育基金。",
    "sources": [
      [
        "佛山市人民政府",
        "政务报道",
        "https://www.foshan.gov.cn/zwgk/zwdt/wqdt/sdq/content/post_7367358.html"
      ],
      [
        "21世纪经济报道",
        "现场报道",
        "https://m.21jingji.com/article/20261204/herald/39fe6c888cf3f3c0bac9b357d8a2d4dc.html"
      ]
    ],
    "details": [
      "产业园 7 月揭牌，规划飞行跑道、机库、适航验证和研发制造等功能。此次披露的 6 亿元为集中签约项目总投资。"
    ]
  },
  {
    "id": "dec-cafuc-flight-test-training",
    "scope": "国内",
    "date": "12.03",
    "category": "产业基础设施",
    "region": "中国",
    "topic": "产业基础设施",
    "title": "中飞院将载人 eVTOL 试飞纳入试飞人才培养和验证布局",
    "summary": "中国民用航空飞行学院在 2026 大学校长论坛介绍，以民航试飞学院为平台，推进试飞人才培养、试验验证和标准研究。",
    "sources": [
      [
        "人民网四川频道",
        "论坛报道",
        "https://sc.people.com.cn/n2/2026/1203/c345167-41769078.html"
      ]
    ],
    "details": [
      "中飞院已于 2025 年 4 月开展首期 eVTOL 试飞员培训。课程涉及理论、实操、报告和考核，学院拟利用现有机场与训练体系继续推进。"
    ]
  },
  {
    "id": "dec-ehang-vt35-bangkok",
    "scope": "亿航智能",
    "date": "12.01–12.03",
    "category": "品牌传播",
    "region": "泰国",
    "topic": "品牌传播",
    "title": "亿航 VT35 在曼谷首次海外公开展示",
    "summary": "亿航在国际民航组织先进空中交通研讨会静态展示 VT35 长航程无人驾驶载人航空器，同时展出 EH216-S 和 EH216-L。",
    "sources": [
      [
        "亿航智能",
        "活动回顾及现场图片",
        "https://www.ehang.com/cn/news/1422.html"
      ],
      [
        "国际民航组织",
        "会议议程",
        "https://www.icao.int/events/second-advanced-air-mobility-symposium-aam-2026"
      ]
    ],
    "details": [
      "VT35 是亿航面向城际出行的复合翼机型。第二届先进空中交通研讨会由国际民航组织在曼谷举办。"
    ]
  },
  {
    "id": "dec-ehang-eh216-bangkok",
    "scope": "亿航智能",
    "date": "12.02",
    "category": "试飞进展",
    "region": "泰国",
    "topic": "试飞进展",
    "title": "亿航 EH216-S 在曼谷先进空中交通研讨会演示飞行",
    "summary": "EH216-S 在会场进行飞行演示，国际民航组织理事会主席和泰国副总理兼交通部长现场观摩。",
    "sources": [
      [
        "亿航智能",
        "活动回顾及现场图片",
        "https://www.ehang.com/cn/news/1422.html"
      ],
      [
        "国际民航组织",
        "会议议程",
        "https://www.icao.int/events/second-advanced-air-mobility-symposium-aam-2026"
      ]
    ],
    "details": [
      "现场飞行使用 EH216-S。VT35 在同届会议参加静态展示。"
    ]
  },
  {
    "id": "dec-ehang-alaire-spain",
    "scope": "亿航智能",
    "date": "12.03",
    "category": "试飞进展",
    "region": "西班牙",
    "topic": "试飞进展",
    "title": "亿航 EH216-S 在西班牙参加空中应急撤离演练",
    "summary": "瓦伦西亚理工大学在利里亚模拟工业火灾，使用 EH216-S 演练空中撤离伤员，并测试与其他无人机协同。",
    "sources": [
      [
        "瓦伦西亚理工大学",
        "项目方活动报道",
        "https://www.upv.es/noticias-upv/noticia-16203-la-upv-ensaya-es.html"
      ],
      [
        "亿航智能",
        "12 月 6 日披露及现场照片",
        "https://www.ehang.com/cn/news/1426.html"
      ],
      [
        "Cadena SER",
        "当地现场报道",
        "https://cadenaser.com/comunitat-valenciana/2026/12/03/la-upv-ensaya-por-primera-vez-el-uso-de-un-aerotaxi-en-emergencias-radio-valencia/?outputType=amp"
      ]
    ],
    "details": [
      "ALAIRE 由瓦伦西亚理工大学的无人机系统研究团队协调，研究如何把不同无人航空器接入欧洲 U-space 低空空域管理体系。演练还包括寻找热源、通知公众与运送物资。"
    ]
  },
  {
    "id": "dec-skydrive-lodd-mou",
    "scope": "SkyDrive",
    "date": "12.01–12.03",
    "category": "订单与合作",
    "region": "日本／阿联酋",
    "topic": "订单与合作",
    "title": "SkyDrive 与 LODD 签署备忘录，探索日本和阿联酋客货运市场",
    "summary": "双方在曼谷签署备忘录，以 SkyDrive 的客运 SD-05 和 LODD 的货运 Hili 为基础，评估两地应用与商业合作机会。",
    "sources": [
      [
        "SkyDrive",
        "12 月 4 日联合公告及签约图片",
        "https://skydrive.co.jp/en/news/73380/"
      ]
    ],
    "details": [
      "SkyDrive 是日本 eVTOL 研制商。LODD Autonomous 总部位于阿联酋阿布扎比，研制用于货运的无人驾驶混合电动垂直起降航空器。合作现处于市场及应用评估阶段。"
    ]
  },
  {
    "id": "dec-skydrive-dusit-mou",
    "scope": "SkyDrive",
    "date": "12.02",
    "category": "订单与合作",
    "region": "泰国",
    "topic": "订单与合作",
    "title": "SkyDrive 与都喜酒店集团签署备忘录，研究泰国文旅接驳",
    "summary": "双方拟研究酒店、度假区与其他旅游目的地之间的空中通达性，并评估起降点条件、客户需求和运营可行性。",
    "sources": [
      [
        "SkyDrive",
        "12 月 4 日公告及 12 月 2 日签约图片",
        "https://skydrive.co.jp/en/news/73392/"
      ]
    ],
    "details": [
      "双方 12 月 2 日在曼谷签约。此次研究与 SkyDrive 和曼谷航空的苏梅岛航线研究并行。"
    ]
  },
  {
    "id": "dec-skydrive-miami-lois",
    "scope": "SkyDrive",
    "date": "12.04",
    "category": "海外进展",
    "region": "美国",
    "topic": "海外进展",
    "title": "SkyDrive 与迈阿密地区三家运营商签署合作意向书",
    "summary": "三家运营商拟以佛罗里达州布劳沃德县机场为基地，研究使用 SD-05 执行观光飞行，具体运行有待机场和 FAA 批准。",
    "sources": [
      [
        "SkyDrive",
        "企业公告",
        "https://skydrive.co.jp/en/news/73423/"
      ]
    ],
    "details": [
      "合作方 EnvySky、MAKO Global 和 Wave Helicopters 均为迈阿密地区航空运营商。合作文件为意向书，拟在当地机场探索停放、补能和维护保障。"
    ]
  },
  {
    "id": "dec-lodd-hili-doa",
    "scope": "LODD Autonomous",
    "date": "12.03",
    "category": "适航与技术",
    "region": "阿联酋",
    "topic": "适航与技术",
    "title": "阿联酋民航总局批准 LODD 的航空器设计组织资质",
    "summary": "该批准认可 LODD 的设计能力及管理流程，支持其在批准范围内开展 Hili 货运航空器的设计工作。",
    "sources": [
      [
        "LODD Autonomous",
        "企业披露",
        "https://ae.linkedin.com/posts/lodd-autonomous_we-are-proud-to-announce-that-we-have-received-activity-7534178629833056256-KguX"
      ],
      [
        "Khaleej Times",
        "当地媒体报道",
        "https://www.khaleejtimes.com/business/lodd-becomes-first-uae-company-to-secure-approval-to-design-complete-aircraft"
      ],
      [
        "Aviation Defence Universe",
        "12 月 3 日企业公告",
        "https://www.aviation-defence-universe.com/lodd-becomes-first-uae-company-to-receive-gcaa-approval-to-design-a-complete-aircraft/"
      ]
    ],
    "details": [
      "LODD 是总部位于阿布扎比的航空器研制商，Hili 采用混合电动方案，面向无人货运。此次核发的是设计组织批准（DOA），Hili 的航空器型号审定仍需完成。"
    ]
  },
  {
    "id": "dec-dragonfly-shunde-base",
    "scope": "蜻蜓翼行",
    "date": "12.04",
    "category": "订单与合作",
    "region": "中国",
    "topic": "订单与合作",
    "title": "蜻蜓翼行签约在顺德建设华南飞行基地",
    "summary": "华南飞行基地项目拟布局大湾区研发、试飞与适航验证、场景应用及培训。",
    "sources": [
      [
        "佛山市人民政府",
        "政务报道",
        "https://www.foshan.gov.cn/zwgk/zwdt/wqdt/sdq/content/post_7367358.html"
      ],
      [
        "21世纪经济报道",
        "现场报道",
        "https://m.21jingji.com/article/20261204/herald/39fe6c888cf3f3c0bac9b357d8a2d4dc.html"
      ]
    ],
    "details": [
      "蜻蜓翼行以全倾转构型 eVTOL 为核心业务。这次签约为基地建设及试飞资源布局，签约活动同期还启动了顺德适航验证产业培育基金。"
    ]
  },
  {
    "id": "dec-govy-aircab-zhuhai",
    "scope": "广汽高域",
    "date": "12.06",
    "category": "品牌传播",
    "region": "中国",
    "topic": "品牌传播",
    "title": "广汽高域 GAC-A6 列入珠海航展飞行演示计划",
    "summary": "GOVY AirCab（GAC-A6）拟在莲洲展区展示起降和绕场飞行，演示计划于 12 月 6 日公开。",
    "sources": [
      [
        "广州日报",
        "航展前瞻",
        "https://huacheng.gz-cmc.com/pages/2026/12/06/99b510d5891841d9819b19e00557c8e7.html"
      ],
      [
        "高域科技",
        "机型资料",
        "https://www.govyair.com/cn/"
      ]
    ],
    "details": [
      "GAC-A6 是高域的多旋翼载人 eVTOL。莲洲与金湾主展区分开安排，莲洲展区同时设置动态演示、室内及室外展示。"
    ]
  },
  {
    "id": "dec-autoflight-zhuhai-booth",
    "scope": "峰飞航空",
    "date": "12.07",
    "category": "品牌传播",
    "region": "中国",
    "topic": "品牌传播",
    "title": "峰飞航空列入珠海航展 12 号馆展商名录",
    "summary": "本届中国航展的展位资料列有峰飞航空，展位位于 12 号馆 H12W1。",
    "sources": [
      [
        "低小空",
        "展商名录与展位",
        "https://dixiaokong.cn/airshow-2026"
      ],
      [
        "科技区角",
        "展位图梳理",
        "https://m.x-techcon.com/article/212528.html"
      ],
      [
        "中国航展集团",
        "航展日期",
        "https://www.airshow.com.cn/category_1205/index.aspx"
      ]
    ],
    "details": [
      "第十六届中国国际航空航天博览会于 12 月 7 日在珠海开幕，12 号馆集中安排 eVTOL 等低空装备参展企业。"
    ]
  },
  {
    "id": "dec-aerofugia-zhuhai-booth",
    "scope": "沃飞长空",
    "date": "12.07",
    "category": "品牌传播",
    "region": "中国",
    "topic": "品牌传播",
    "title": "沃飞长空列入珠海航展 12 号馆展商名录",
    "summary": "本届中国航展的展位资料列有沃飞长空，展位位于 12 号馆 H12E15。",
    "sources": [
      [
        "低小空",
        "展商名录与展位",
        "https://dixiaokong.cn/airshow-2026"
      ],
      [
        "科技区角",
        "展位图梳理",
        "https://m.x-techcon.com/article/212528.html"
      ],
      [
        "中国航展集团",
        "航展日期",
        "https://www.airshow.com.cn/category_1205/index.aspx"
      ]
    ],
    "details": [
      "第十六届中国国际航空航天博览会于 12 月 7 日在珠海开幕，12 号馆集中安排 eVTOL 等低空装备参展企业。"
    ]
  },
  {
    "id": "dec-qifei-zhuhai-booth",
    "scope": "齐飞航空",
    "date": "12.07",
    "category": "品牌传播",
    "region": "中国",
    "topic": "品牌传播",
    "title": "齐飞航空列入珠海航展 12 号馆展商名录",
    "summary": "本届中国航展的展位资料列有齐飞航空，展位位于 12 号馆 H12E16。",
    "sources": [
      [
        "低小空",
        "展商名录与展位",
        "https://dixiaokong.cn/airshow-2026"
      ],
      [
        "科技区角",
        "展位图梳理",
        "https://m.x-techcon.com/article/212528.html"
      ],
      [
        "中国航展集团",
        "航展日期",
        "https://www.airshow.com.cn/category_1205/index.aspx"
      ]
    ],
    "details": [
      "第十六届中国国际航空航天博览会于 12 月 7 日在珠海开幕，12 号馆集中安排 eVTOL 等低空装备参展企业。"
    ]
  },
  {
    "id": "dec-lanyy-zhuhai-booth",
    "scope": "览翌航空",
    "date": "12.07",
    "category": "品牌传播",
    "region": "中国",
    "topic": "品牌传播",
    "title": "览翌航空列入珠海航展 12 号馆展商名录",
    "summary": "本届中国航展的展位资料列有览翌航空，展位位于 12 号馆 H12E17。",
    "sources": [
      [
        "低小空",
        "展商名录与展位",
        "https://dixiaokong.cn/airshow-2026"
      ],
      [
        "科技区角",
        "展位图梳理",
        "https://m.x-techcon.com/article/212528.html"
      ],
      [
        "中国航展集团",
        "航展日期",
        "https://www.airshow.com.cn/category_1205/index.aspx"
      ]
    ],
    "details": [
      "第十六届中国国际航空航天博览会于 12 月 7 日在珠海开幕，12 号馆集中安排 eVTOL 等低空装备参展企业。"
    ]
  },
  {
    "id": "dec-inflync-zhuhai-booth",
    "scope": "天翎科",
    "date": "12.07",
    "category": "品牌传播",
    "region": "中国",
    "topic": "品牌传播",
    "title": "天翎科列入珠海航展 12 号馆展商名录",
    "summary": "本届中国航展的展位资料列有天翎科，展位位于 12 号馆 H12E18。",
    "sources": [
      [
        "低小空",
        "展商名录与展位",
        "https://dixiaokong.cn/airshow-2026"
      ],
      [
        "科技区角",
        "展位图梳理",
        "https://m.x-techcon.com/article/212528.html"
      ],
      [
        "中国航展集团",
        "航展日期",
        "https://www.airshow.com.cn/category_1205/index.aspx"
      ]
    ],
    "details": [
      "第十六届中国国际航空航天博览会于 12 月 7 日在珠海开幕，12 号馆集中安排 eVTOL 等低空装备参展企业。"
    ]
  },
  {
    "id": "dec-volant-zhuhai-booth",
    "scope": "沃兰特",
    "date": "12.07",
    "category": "品牌传播",
    "region": "中国",
    "topic": "品牌传播",
    "title": "沃兰特列入珠海航展 12 号馆展商名录",
    "summary": "本届中国航展的展位资料列有沃兰特，展位位于 12 号馆。",
    "sources": [
      [
        "低小空",
        "展商名录与展位",
        "https://dixiaokong.cn/airshow-2026"
      ],
      [
        "科技区角",
        "展位图梳理",
        "https://m.x-techcon.com/article/212528.html"
      ],
      [
        "中国航展集团",
        "航展日期",
        "https://www.airshow.com.cn/category_1205/index.aspx"
      ]
    ],
    "details": [
      "第十六届中国国际航空航天博览会于 12 月 7 日在珠海开幕，12 号馆集中安排 eVTOL 等低空装备参展企业。"
    ]
  },
  {
    "id": "dec-aridge-zhuhai-booth",
    "scope": "小鹏汇天",
    "date": "12.07",
    "category": "品牌传播",
    "region": "中国",
    "topic": "品牌传播",
    "title": "小鹏汇天列入珠海航展 12 号馆展商名录",
    "summary": "本届中国航展的展位资料列有小鹏汇天，展位位于 12 号馆。",
    "sources": [
      [
        "低小空",
        "展商名录与展位",
        "https://dixiaokong.cn/airshow-2026"
      ],
      [
        "科技区角",
        "展位图梳理",
        "https://m.x-techcon.com/article/212528.html"
      ],
      [
        "中国航展集团",
        "航展日期",
        "https://www.airshow.com.cn/category_1205/index.aspx"
      ]
    ],
    "details": [
      "第十六届中国国际航空航天博览会于 12 月 7 日在珠海开幕，12 号馆集中安排 eVTOL 等低空装备参展企业。"
    ]
  },
  {
    "id": "dec-huayu-zhuhai-booth",
    "scope": "华羽先翔",
    "date": "12.07",
    "category": "品牌传播",
    "region": "中国",
    "topic": "品牌传播",
    "title": "华羽先翔列入珠海航展 12 号馆展商名录",
    "summary": "本届中国航展的展位资料列有华羽先翔，展位位于 12 号馆。",
    "sources": [
      [
        "低小空",
        "展商名录与展位",
        "https://dixiaokong.cn/airshow-2026"
      ],
      [
        "科技区角",
        "展位图梳理",
        "https://m.x-techcon.com/article/212528.html"
      ],
      [
        "中国航展集团",
        "航展日期",
        "https://www.airshow.com.cn/category_1205/index.aspx"
      ]
    ],
    "details": [
      "第十六届中国国际航空航天博览会于 12 月 7 日在珠海开幕，12 号馆集中安排 eVTOL 等低空装备参展企业。"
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
 const highlightIds=["dec-icao-bangkok", "dec-lodd-hili-doa", "dec-chengdu-scenes", "dec-shunde-verification-fund", "dec-aridge-bali-garuda", "dec-skydrive-samui", "dec-ehang-vt35-bangkok", "dec-volant-piloted-circuit"];
 const voiceMentions=[
  [
    "时的科技",
    "在 E20 安全设计专题中作为单一研究对象，文章讨论飞控冗余、动力和电池配置以及工程验证。",
    [
      [
        "挖贝网｜E20 安全设计专题",
        "https://www.wabei.cn/Home/APPNews/370537"
      ]
    ]
  ],
  [
    "沃飞长空",
    "在珠海航展前瞻中以 12 号馆整机展商身份被提及，报道聚焦参展企业和场馆分布。",
    [
      [
        "科技区角｜航展前瞻",
        "https://m.x-techcon.com/article/212528.html"
      ],
      [
        "天空之家｜展位梳理",
        "https://skyfamily.com.cn/news/2/5025.html"
      ]
    ]
  ],
  [
    "峰飞航空",
    "在珠海航展前瞻中作为 12 号馆整机展商被提及，报道用峰飞等企业的展位面积比较参展布局。",
    [
      [
        "天空之家｜展位梳理",
        "https://skyfamily.com.cn/news/2/5025.html"
      ]
    ]
  ],
  [
    "沃兰特",
    "自贡网和上海证券报围绕 VE25-100 有人驾驶五边航线试飞单独成稿。航展前瞻则将沃兰特列入 12 号馆参展阵容。",
    [
      [
        "自贡网｜自贡五边航线试飞",
        "https://www.zgm.cn/content/6b0eb5d4076e1"
      ],
      [
        "上海证券报｜试飞进展",
        "https://finance.eastmoney.com/a/202612023945623882.html"
      ],
      [
        "天空之家｜展位梳理",
        "https://skyfamily.com.cn/news/2/5025.html"
      ]
    ]
  ]
];
 const media=[
  [
    "沃飞长空",
    [
      [
        "天空之家｜珠海航展展位梳理",
        "https://skyfamily.com.cn/news/2/5025.html"
      ]
    ],
    "珠海航展前瞻将沃飞长空列为 12 号馆参展企业，讨论的重点是场馆布置与展位规模。"
  ],
  [
    "峰飞航空",
    [
      [
        "天空之家｜珠海航展展位梳理",
        "https://skyfamily.com.cn/news/2/5025.html"
      ]
    ],
    "珠海航展前瞻按公开展位图比较参展布局，峰飞航空被列为 12 号馆大展位之一。"
  ],
  [
    "沃兰特",
    [
      [
        "自贡网｜五边航线试飞",
        "https://www.zgm.cn/content/6b0eb5d4076e1"
      ],
      [
        "上海证券报｜试飞进展",
        "https://finance.eastmoney.com/a/202612023945623882.html"
      ],
      [
        "天空之家｜珠海航展展位梳理",
        "https://skyfamily.com.cn/news/2/5025.html"
      ]
    ],
    "自贡本地媒体及财经媒体聚焦 VE25-100 的试飞进展，航展前瞻另提及沃兰特展位。"
  ]
];
 const highlights=highlightIds.map(id=>detailedEvents.find(event=>event.id===id));
 return {
  report:{cutoff:'截至12月7日',metrics:[],summaries:[],industry,events,stats:[],voiceMentions},
  media,social:[],eventSources,detailBySource,detailedEvents,
  edition:{period:'2026 年 12 月 · 截至12月7日',photo:'december-icao-bangkok.webp',photoAlt:'ICAO 2026 曼谷先进空中交通研讨会官方海报',photoCredit:'国际民航组织',photoUrl:detailedEvents[0].sources[1][2],events:highlights},
  judgment:{headline:'海外验证转向接驳和应急，国内补齐试飞保障',regions:[['海外','曼谷会议讨论监管协同。汇天在巴厘岛完成演示并与印尼鹰航签约，亿航在泰国静态展出 VT35，在西班牙参加应急撤离演练。'],['国内','成都开放应用场景，顺德启动适航验证产业培育基金。沃兰特完成有人驾驶全转换五边航线飞行。']]}
 };
})();
