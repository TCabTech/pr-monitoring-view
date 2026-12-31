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
    "details": [
      "清单把场景需求向社会发布，涉及山地搜救、园区巡检等低空任务。各场景由相应的需求单位推进。"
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
    "title": "零重力发布珠海航展参展计划",
    "summary": "零重力公布珠海航展展位，位于金湾主展区 12 号馆 H12W5。",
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
        "Midwest ATC",
        "合作方公告",
        "https://www.atctower.com/news/midwest-atc-archer-zee-ai"
      ],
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
    "id": "dec-aerofugia-zhuhai-booth",
    "scope": "沃飞长空",
    "date": "12.07",
    "category": "品牌传播",
    "region": "中国",
    "topic": "品牌传播",
    "title": "沃飞长空在珠海航展展示 AE200 模拟舱和医疗舱段",
    "summary": "沃飞长空在金湾主展区 12 号馆 H12E15 展出 AE200 全尺寸飞行模拟舱、应急医疗构型舱段和移动充电设备。",
    "sources": [
      [
        "川观新闻",
        "展品与现场体验",
        "https://cbgc.scol.com.cn/news/8208080"
      ],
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
      ],
      [
        "21世纪经济报道",
        "12 月 10 日签约报道",
        "https://m.21jingji.com/article/20261210/herald/3303c2f22ada1f8f031136841b10bbd2.html"
      ],
      [
        "21世纪经济报道",
        "12 月 11 日现场报道",
        "https://finance.eastmoney.com/news/11134,202612113953458629.html"
      ],
      [
        "21世纪经济报道",
        "展台现场",
        "https://m.sfccn.com/2026/12-11/0MMDE0MDdfMjMzNTE0Mg.html"
      ]
    ],
    "details": [
      "第十六届中国国际航空航天博览会于 12 月 7 日在珠海开幕，12 号馆集中安排 eVTOL 等低空装备参展企业。",
      "展出的应急医疗舱段使用 AE200 通用飞行平台，通过调整客舱布局适配医疗设备。"
    ]
  },
  {
    "id": "dec-lanyy-zhuhai-booth",
    "scope": "览翌航空",
    "date": "12.07",
    "category": "品牌传播",
    "region": "中国",
    "topic": "品牌传播",
    "title": "览翌航空在珠海航展展出 LE200",
    "summary": "览翌在 12 号馆 H12E17 展出复合翼载人 eVTOL LE200，现场活动还包括飞控电子系统研发与适航合作。",
    "sources": [
      [
        "低空经济网",
        "览翌展台及飞控合作",
        "https://www.dikongjingji.com.cn/expo/7548.html"
      ],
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
      "第十六届中国国际航空航天博览会于 12 月 7 日在珠海开幕，12 号馆集中安排 eVTOL 等低空装备参展企业。",
      "昂际智航与柘飞航空参与 LE200 飞控电子系统合作。昂际智航负责设计、研发制造和适航支持。"
    ]
  },
  {
    "id": "dec-inflync-zhuhai-booth",
    "scope": "天翎科",
    "date": "12.07",
    "category": "品牌传播",
    "region": "中国",
    "topic": "品牌传播",
    "title": "天翎科在珠海航展展示全尺寸 L600",
    "summary": "天翎科在 12 号馆 H12E18 展示倾转涵道翼 L600，机翼上的涵道风扇可随翼面改变推力方向。",
    "sources": [
      [
        "证券时报",
        "现场报道",
        "https://www.stcn.com/article/detail/4374156.html"
      ],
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
      "第十六届中国国际航空航天博览会于 12 月 7 日在珠海开幕，12 号馆集中安排 eVTOL 等低空装备参展企业。",
      "天翎科在航展期间展示了全尺寸验证机大角度转换飞行的画面，介绍垂直起降向巡航过渡的过程。"
    ]
  },
  {
    "id": "dec-vertical-valo-cri",
    "scope": "Vertical",
    "date": "12.08",
    "category": "适航与技术",
    "region": "英国／欧盟",
    "topic": "适航与技术",
    "title": "英国 CAA 与 EASA 确立 Valo 联合审定基础",
    "summary": "两家监管机构发布联合审定文件 CRI A-01UK，明确英国型号审定与欧盟同步验证采用的要求。",
    "sources": [
      [
        "Vertical Aerospace",
        "12 月 8 日公司公告",
        "https://www.businesswire.com/news/home/20261208121332/en/"
      ]
    ],
    "details": [
      "适航、运行适用性和噪声要求纳入同一审定基础。Vertical 将据此开展符合性验证，包括使用符合型号设计的飞机进行试飞。",
      "Vertical Aerospace 是英国 eVTOL 制造商。CAA 负责英国型号审定，EASA 负责欧盟验证。此次进展确立审定依据，后续仍需完成符合性验证。"
    ]
  },
  {
    "id": "dec-caac-height-consultation",
    "scope": "国内",
    "date": "12.11",
    "category": "监管标准",
    "region": "中国",
    "topic": "监管标准",
    "title": "民航局就低空飞行高度描述与转换规范征求意见",
    "summary": "草案拟统一低空飞行高度的描述和转换规则，为 eVTOL、直升机等航空器与空中交通管理系统交换高度信息提供依据。",
    "sources": [
      [
        "中国民航局",
        "征求意见原文",
        "https://www.caac.gov.cn/HDJL/YJZJ/202612/t20261211_232204.html"
      ],
      [
        "中国民航局",
        "《低空飞行高度描述与转换规范》征求意见稿",
        "https://www.caac.gov.cn/HDJL/YJZJ/202612/P020261211619988680137.pdf"
      ]
    ],
    "details": [
      "草案涉及海拔高度、相对地面高度等不同高度基准的描述与转换，并规定转换误差的评估要求。民航局于 12 月 11 日向行业征求意见，反馈截止 2027 年 1 月 11 日。"
    ]
  },
  {
    "id": "dec-archer-gcaa-doa",
    "scope": "Archer",
    "date": "12.01",
    "category": "适航与技术",
    "region": "阿联酋",
    "topic": "适航与技术",
    "title": "阿联酋民航总局批准 Archer 的 Midnight 设计组织",
    "summary": "批准覆盖 Midnight 的设计工作及相关符合性管理流程。该机仍在推进阿联酋限制类型号合格审定。",
    "sources": [
      [
        "Archer Aviation",
        "12 月 10 日适航公告",
        "https://s206.q4cdn.com/823642595/files/doc_news/Archer-Receives-First-of-its-kind-Design-Organization-Approval-from-the-GCAA-the-UAEs-Aviation-Regulator-2026.pdf"
      ]
    ],
    "details": [
      "阿联酋民航总局于 12 月 1 日核发设计组织批准，Archer 于 12 月 10 日披露。批准涵盖设计变更、记录保存和符合性验证等管理流程。",
      "Archer 与阿联酋民航总局于 5 月公布限制类型号审定路径，生产组织批准和型号审定仍是后续环节。"
    ]
  },
  {
    "id": "dec-eve-bndes-test",
    "scope": "Eve",
    "date": "12.08",
    "category": "试飞进展",
    "region": "巴西",
    "topic": "试飞进展",
    "title": "Eve 在巴西展示 eVTOL 工程样机试飞",
    "summary": "Eve 在巴西圣保罗州加维昂佩绍图的巴航工业基地演示工程样机飞行。该样机自 2025 年 12 月首飞以来已完成逾 70 次飞行。",
    "sources": [
      [
        "巴西国家开发银行",
        "12 月 8 日公告",
        "https://agenciadenoticias.bndes.gov.br/noticia/BNDES-visita-Eve-durante-demonstracao-de-voo-do-carro-voador/"
      ],
      [
        "Band",
        "12 月 9 日当地报道",
        "https://www.band.com.br/ciencia-e-tecnologia/durante-visita-do-bndes-eve-realiza-demonstracao-de-voo-do-carro-voador"
      ]
    ],
    "details": [
      "巴西国家开发银行（BNDES）是该项目的融资支持方，此次与巴航工业、Eve 董事会和客户代表共同观摩。样机累计飞行超过 3 小时，验证了 170 多项测试点。"
    ]
  },
  {
    "id": "dec-autoflight-v5000-cabin",
    "scope": "峰飞航空",
    "date": "12.08",
    "category": "适航与技术",
    "region": "中国",
    "topic": "适航与技术",
    "title": "峰飞航空发布 V5000 天际龙 1+9 座载人构型",
    "summary": "峰飞在珠海航展发布 V5000 的载人构型，舱内可容纳 1 名飞行员及 9 名乘客。",
    "sources": [
      [
        "交汇点新闻",
        "现场报道",
        "https://jsnews.jschina.com.cn/jsyw/202612/t20261208_s6b17a750e4b0024bc6f1722b.shtml"
      ],
      [
        "新华社",
        "航展现场图",
        "https://news.ifeng.com/c/8yhACaV3oNG"
      ],
      [
        "21世纪经济报道",
        "12 月 11 日现场报道",
        "https://finance.eastmoney.com/news/11134,202612113953458629.html"
      ],
      [
        "中国航展集团",
        "第十六届中国航展",
        "https://www.airshow.com.cn/category_1205/index.aspx"
      ],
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
        "21世纪经济报道",
        "客舱设计",
        "https://m.sfccn.com/2026/12-11/0MMDE0MDdfMjMzNTE0Mg.html"
      ]
    ],
    "details": [
      "载人构型公布的最大起飞重量为 5.7 吨。峰飞规划纯电和混合动力两个版本，分别面向都市圈短途接驳和较远的城际出行。",
      "12 月 7 日，峰飞在珠海金湾主展区 12 号馆 H12W1 展出天际龙，次日发布 1+9 座载人构型。客舱过道高 1.85 米，舱内设有洗手间。"
    ]
  },
  {
    "id": "dec-aerofugia-ae200-supply",
    "scope": "沃飞长空",
    "date": "12.08",
    "category": "订单与合作",
    "region": "中国",
    "topic": "订单与合作",
    "title": "沃飞长空与近 20 家产业链单位签约",
    "summary": "合作覆盖 AE200 系列的机体、机载设备、动力能源、试验和量产配套，以及模拟训练和维修保障。",
    "sources": [
      [
        "沃飞长空",
        "12 月 8 日合作公告",
        "https://www.aerofugia.com/news/2131232121675882498"
      ],
      [
        "21世纪经济报道",
        "12 月 10 日签约报道",
        "https://m.21jingji.com/article/20261210/herald/3303c2f22ada1f8f031136841b10bbd2.html"
      ],
      [
        "21世纪经济报道",
        "12 月 11 日现场报道",
        "https://finance.eastmoney.com/news/11134,202612113953458629.html"
      ],
      [
        "中国航展集团",
        "第十六届中国航展",
        "https://www.airshow.com.cn/category_1205/index.aspx"
      ]
    ],
    "details": [
      "AE200-100 正开展全包线试飞。沃飞在 2026 年 3 月公布供应链合作需求，本次协议进一步明确了部分研发、测试和量产分工。",
      "代表性合作方包括成都的航空零部件制造商爱乐达、从事航空材料和零部件研发制造的航材股份，以及在成都开展航空维修与培训业务的海特高新，分别参与精密制造、复合材料及维修保障相关工作。"
    ]
  },
  {
    "id": "dec-lanyii-le200-purchase",
    "scope": "览翌航空",
    "date": "12.07",
    "category": "订单与合作",
    "region": "中国",
    "topic": "订单与合作",
    "title": "览翌航空与三家客户签订 LE200 客运 eVTOL 采购协议",
    "summary": "华融金租、信天智行和九九九空中救护签署购机协议，涉及 190 架 LE200 客运 eVTOL。",
    "sources": [
      [
        "上海证券报",
        "12 月 8 日采购协议报道",
        "https://finance.eastmoney.com/a/202612083950008479.html"
      ],
      [
        "星动无极",
        "签约日期与机型明细",
        "https://www.unilym.com/articles/lanyi-270-orders-1208e"
      ],
      [
        "中国航展集团",
        "第十六届中国航展",
        "https://www.airshow.com.cn/category_1205/index.aspx"
      ]
    ],
    "details": [
      "签约于 12 月 7 日举行，上海证券报于 12 月 8 日报道。三家采购方对应的 LE200 数量分别为 120 架、20 架和 50 架。同场另有 LEU100 物流无人机采购。",
      "华融金融租赁是金融租赁机构。信天智行是杭州企业，还拟与览翌在自主飞行系统加改装方面合作。九九九空中救护从事航空医疗救援，并参与本次购机。"
    ]
  },
  {
    "id": "dec-zero-zhuhai-ecosystem",
    "scope": "零重力",
    "date": "12.08",
    "category": "订单与合作",
    "region": "中国",
    "topic": "订单与合作",
    "title": "零重力在珠海签署低空应用与配套合作",
    "summary": "零重力在珠海航展与合作伙伴就低空场景、航空器销售等签约，并展出了全倾转 ZG-T6 和多旋翼 ZG-ONE 两款载人 eVTOL。",
    "sources": [
      [
        "广州日报",
        "12 月 12 日现场报道",
        "https://huacheng.gz-cmc.com/pages/2026/12/12/c7d23867d68243f9afb69d16fa416f11.html"
      ],
      [
        "21世纪经济报道",
        "12 月 11 日现场报道",
        "https://finance.eastmoney.com/news/11134,202612113953458629.html"
      ],
      [
        "中国航展集团",
        "第十六届中国航展",
        "https://www.airshow.com.cn/category_1205/index.aspx"
      ],
      [
        "亿邦动力",
        "12 月 27 日产品与订单分析",
        "https://www.ebrun.com/20261227/731038.shtml"
      ]
    ],
    "details": [
      "签约涉及载人 eVTOL 和电动固定翼飞机，也包括采购意向。已获型号合格证和生产许可证的 RX1E-A、RX1E-S 属于固定翼机型。",
      "ZG-T6 型号合格证申请于 2026 年 2 月获受理，ZG-ONE 的型号合格证申请于 2024 年 9 月获受理。"
    ]
  },
  {
    "id": "dec-dream-df3000",
    "scope": "追梦空天",
    "date": "12.08",
    "category": "适航与技术",
    "region": "中国",
    "topic": "适航与技术",
    "title": "追梦空天发布 DF3000 旗舰概念机",
    "summary": "追梦空天在珠海展示面向区域出行、医疗转运和应急救援等用途的 DF3000 客舱方案。",
    "sources": [
      [
        "21世纪经济报道",
        "12 月 11 日现场报道",
        "https://finance.eastmoney.com/news/11134,202612113953458629.html"
      ],
      [
        "中国航展集团",
        "第十六届中国航展",
        "https://www.airshow.com.cn/category_1205/index.aspx"
      ],
      [
        "21世纪经济报道",
        "DF3000 展台",
        "https://m.sfccn.com/2026/12-11/0MMDE0MDdfMjMzNTE0Mg.html"
      ]
    ],
    "details": [
      "现场披露的最大设计航程为 1,000 公里。展品展示不同客舱布局，医疗转运方案预留病人、医护和设备空间。"
    ]
  },
  {
    "id": "dec-aridge-csga",
    "scope": "小鹏汇天",
    "date": "12.09",
    "category": "订单与合作",
    "region": "中国",
    "topic": "订单与合作",
    "title": "小鹏汇天与南航通航签署低空航空器战略合作框架协议",
    "summary": "双方拟共同验证新型航空器在应急救援等场景的应用，并探索飞行培训、维修和营地建设。",
    "sources": [
      [
        "广州日报",
        "12 月 10 日签约报道",
        "https://huacheng.gz-cmc.com/pages/2026/12/10/46cd3e19a3d84e0ea66048761cc9bc6c.html"
      ],
      [
        "21世纪经济报道",
        "12 月 11 日现场报道",
        "https://finance.eastmoney.com/news/11134,202612113953458629.html"
      ],
      [
        "中国航展集团",
        "第十六届中国航展",
        "https://www.airshow.com.cn/category_1205/index.aspx"
      ],
      [
        "经济观察报",
        "车企参展情况",
        "https://www.eeo.com.cn/2026/1211/1121576.shtml"
      ]
    ],
    "details": [
      "南航通航是中国通用航空运营商，既有业务包括直升机应急救援和电力巡线。本次框架协议着重于应用与运行保障。"
    ]
  },
  {
    "id": "dec-huayu-honghu",
    "scope": "华羽先翔",
    "date": "12.07",
    "category": "品牌传播",
    "region": "中国",
    "topic": "品牌传播",
    "title": "华羽先翔在珠海航展展出鸿鹄预生产原型机",
    "summary": "华羽先翔在金湾主展区展出鸿鹄全倾转旋翼 eVTOL 的预生产原型机。",
    "sources": [
      [
        "21世纪经济报道",
        "12 月 11 日现场报道",
        "https://finance.eastmoney.com/news/11134,202612113953458629.html"
      ],
      [
        "中国航展集团",
        "第十六届中国航展",
        "https://www.airshow.com.cn/category_1205/index.aspx"
      ],
      [
        "低空经济网",
        "鸿鹄展台",
        "https://www.cndkw.com/qiye/2728/"
      ]
    ],
    "details": [
      "该公司两年前随西安展团展示缩比模型，本届航展设立独立展位，展示全尺寸研制成果。"
    ]
  },
  {
    "id": "dec-skydrive-suzuki-glydways",
    "scope": "SkyDrive",
    "date": "12.10",
    "category": "品牌传播",
    "region": "日本",
    "topic": "品牌传播",
    "title": "SkyDrive、铃木和 Glydways 联合介绍下一代公共交通方案",
    "summary": "三家公司在日本首次举办联合说明会，介绍电动垂直起降航空器和自动驾驶地面交通的应用设想。",
    "sources": [
      [
        "SkyDrive",
        "12 月 10 日联合活动资料",
        "https://skydrive.co.jp/en/news/73455/"
      ]
    ],
    "details": [
      "SkyDrive 是日本爱知县的 eVTOL 制造商，铃木是总部位于日本静冈县的汽车制造商。总部位于美国加利福尼亚州的 Glydways 开发小型自动驾驶交通系统，负责地面交通方案的介绍。"
    ]
  },
  {
    "id": "dec-inflync-l600-order",
    "scope": "天翎科",
    "date": "12.08",
    "category": "订单与合作",
    "region": "中国／荷兰",
    "topic": "订单与合作",
    "title": "天翎科与荷兰 AAMG 签署 50 架 L600P 付款确认订单",
    "summary": "双方在珠海航展签署 L600P 客运 eVTOL 付款确认订单。天翎科同日披露 L600 已完成大角度转换飞行。",
    "sources": [
      [
        "澎湃新闻",
        "天翎科转换飞行及购机协议",
        "https://www.thepaper.cn/newsDetail_forward_34674396"
      ],
      [
        "经济观察报",
        "12 月 13 日航展采访",
        "https://www.eeo.com.cn/2026/1213/1123886.shtml"
      ],
      [
        "中国航展集团",
        "第十六届中国航展",
        "https://www.airshow.com.cn/category_1205/index.aspx"
      ],
      [
        "证券时报",
        "订单与预付款",
        "https://www.stcn.com/article/detail/4374156.html"
      ]
    ],
    "details": [
      "签约涉及 50 架客运版 L600P。L600 的试飞已验证大角度转换，整机仍需完成后续过渡试验。"
    ]
  },
  {
    "id": "dec-qifei-w280",
    "scope": "齐飞航空",
    "date": "12.08",
    "category": "订单与合作",
    "region": "中国",
    "topic": "订单与合作",
    "title": "齐飞航空展出 W280 并与江苏金租、上海啸翔通航签约",
    "summary": "齐飞在珠海展出 1 名飞行员加 4 名乘员的 W280 纯电载人 eVTOL，并与金融租赁和通航企业签约。",
    "sources": [
      [
        "星动无极",
        "齐飞 W280 航展及签约报道",
        "https://www.unilym.com/articles/qifei-w280-tc-1210m"
      ],
      [
        "低空适航中心",
        "12 月 12 日展品报道",
        "https://pub.laec.com.cn/awc/news/20261212-tech-e.html"
      ],
      [
        "中国航展集团",
        "第十六届中国航展",
        "https://www.airshow.com.cn/category_1205/index.aspx"
      ],
      [
        "鲁网",
        "整机与座舱图片",
        "https://f.sdnews.com.cn/xx/202612/t20261217_5342032.htm"
      ],
      [
        "云翼领航",
        "电驱动供货合同与救生装备合作",
        "https://www.evtol-times.com/web/article/37563"
      ]
    ],
    "details": [
      "W280 的型号合格证申请于 9 月获受理。江苏金租是总部位于南京的金融租赁机构，上海啸翔通航参与通航业务，分别从资金和运行端参与此次合作。",
      "齐飞同日与中车永济电机及其所属的陕西智汇清洁能源科技签署项目合作暨采购与供货合同，首项合作面向 W280 的电驱动系统。中车永济电机是中国中车旗下电驱动企业，陕西智汇聚焦低空电驱技术产业化。",
      "齐飞另与航空救生与机载装备企业航宇救生签署战略合作协议，计划开展救生装备、座椅及座舱内饰的适配与验证。"
    ]
  },
  {
    "id": "dec-govy-aircab-partnerships",
    "scope": "广汽高域",
    "date": "12.08",
    "category": "订单与合作",
    "region": "中国",
    "topic": "订单与合作",
    "title": "广汽高域就 AirCab 签署意向采购和航电配套协议",
    "summary": "广汽高域与天合国际融资租赁签署 AirCab 意向采购协议，并与航电合作方推进适航符合性和系统集成。",
    "sources": [
      [
        "界面新闻",
        "12 月 11 日现场报道",
        "https://www.jiemian.com/article/15433456.html"
      ],
      [
        "中国航展集团",
        "第十六届中国航展",
        "https://www.airshow.com.cn/category_1205/index.aspx"
      ],
      [
        "广州日报",
        "现场签约",
        "https://huacheng.gz-cmc.com/pages/2026/12/08/c9515ee8d0c84af1bada1cddcb5e1e3f.html"
      ]
    ],
    "details": [
      "天合国际融资租赁参与研究 eVTOL 租赁服务。安徽华明航空电子参与航电系统研制，合作涉及符合性方法、系统集成与验证。"
    ]
  },
  {
    "id": "dec-govy-aircab-demonstration",
    "scope": "广汽高域",
    "date": "12.08",
    "category": "试飞进展",
    "region": "中国",
    "topic": "试飞进展",
    "title": "广汽高域 AirCab 在珠海航展完成公开飞行演示",
    "summary": "多旋翼 AirCab 在珠海莲洲展区完成中国航展首次公开飞行演示。另一款复合翼机型 AirJet 在金湾主会场静态展出。",
    "sources": [
      [
        "证券日报",
        "12 月 8 日航展报道",
        "https://field.10jqka.com.cn/20261208/c682669245.shtml"
      ],
      [
        "红星新闻",
        "12 月 9 日航展报道",
        "https://static.cdsb.com/micropub/Articles/202612/7b116cbdaf8c862a661148d647875a76.html"
      ],
      [
        "中国航展集团",
        "第十六届中国航展",
        "https://www.airshow.com.cn/category_1205/index.aspx"
      ]
    ],
    "details": [
      "两款机型分别面向短途出行与较远的城际交通。莲洲现场演示展示了起降与绕场飞行。"
    ]
  },
  {
    "id": "dec-skyla-v30-preorders",
    "scope": "蓝色向量",
    "date": "12.08",
    "category": "订单与合作",
    "region": "中国",
    "topic": "订单与合作",
    "title": "蓝色向量签署逾 100 架 SKYLA V30 预售订单",
    "summary": "蓝色向量在珠海航展发布运行概念白皮书，并与五家通航及航空科技企业签署预售订单。",
    "sources": [
      [
        "蓝色向量",
        "12 月 8 日公司公告",
        "https://www.skyla-aviation.com/LatestUpdates/142"
      ],
      [
        "界面新闻",
        "航展签约报道",
        "https://www.jiemian.com/article/15423627.html"
      ],
      [
        "中国航展集团",
        "第十六届中国航展",
        "https://www.airshow.com.cn/category_1205/index.aspx"
      ],
      [
        "界面新闻",
        "蓝色向量展台与预售进展",
        "https://m.sohu.com/a/1113407687_313745"
      ]
    ],
    "details": [
      "预售涉及 SKYLA V30 六座载人 eVTOL。蓝色向量本届展位在 11 号馆 W30，白皮书介绍了机型拟采用的运行概念。"
    ]
  },
  {
    "id": "dec-yufeng-m1-zhuhai",
    "scope": "御风未来",
    "date": "12.07",
    "category": "品牌传播",
    "region": "中国",
    "topic": "品牌传播",
    "title": "御风未来在珠海航展展示 M1 载人 eVTOL 模型",
    "summary": "御风未来在珠海展示 2 吨级载人 eVTOL M1 的模型。",
    "sources": [
      [
        "易车",
        "12 月 9 日航展报道",
        "https://www.bitauto.com/news/1003115314509.html"
      ],
      [
        "界面新闻",
        "12 月 11 日现场报道",
        "https://www.jiemian.com/article/15433456.html"
      ],
      [
        "中国航展集团",
        "第十六届中国航展",
        "https://www.airshow.com.cn/category_1205/index.aspx"
      ]
    ],
    "details": [
      "M1 是御风未来的载人 eVTOL 机型。该公司在航展介绍了应急救援等场景的合作探索。"
    ]
  },
  {
    "id": "dec-low-altitude-equipment-standards",
    "scope": "国内",
    "date": "12.16–12.17",
    "category": "产业标准",
    "region": "中国",
    "topic": "产业标准",
    "title": "低空装备产业大会发布标准、安全和网联体系成果",
    "summary": "工业和信息化部装备工业发展中心等单位在杭州主办产业大会，现场发布低空装备产业标准体系建设思路、低空智能网联体系参考架构、低空装备安全技术体系架构和产业人才研究报告。",
    "sources": [
      [
        "工业和信息化部装备工业发展中心",
        "12 月 18 日大会通报",
        "https://www.miit-eidc.org.cn/art/2026/12/18/art_1644_13062.html"
      ],
      [
        "杭州网",
        "12 月 18 日现场报道",
        "https://hznews.hangzhou.com.cn/jingji/content/2026-12/18/content_9438826.htm"
      ]
    ],
    "details": [
      "大会由工业和信息化部装备工业发展中心、浙江省经济和信息化厅、杭州市人民政府共同主办，12 月 16 日至 17 日在杭州举行。四项成果分别面向标准、低空智能网联、安全技术和人才体系。",
      "标准体系文件属于研究成果发布，不等同于强制性国家标准或正式监管规章。浙江交通集团同时提出依托省内高速公路和服务区开展低空起降场、廊道及技术验证。"
    ]
  },
  {
    "id": "dec-joby-dubai-vertiport-flight",
    "scope": "Joby",
    "date": "12.14",
    "category": "试飞进展",
    "region": "阿联酋",
    "topic": "试飞进展",
    "title": "Joby 完成迪拜机场至迪拜码头起降场运行验证飞行",
    "summary": "Joby 的有人驾驶电动空中出租车首次在迪拜国际机场与迪拜码头两座已认证垂直起降场之间飞行，航程约 10 分钟，验证充电、地面周转和空管协同。",
    "sources": [
      [
        "迪拜道路与交通管理局",
        "12 月 14 日官方通报",
        "https://rta.ae/wps/portal/rta/ae/home/news-and-media/all-news/NewsDetails/conducting-the-first-operational-test-flight-between-airport-and-dubai-marina-vertiports"
      ],
      [
        "Joby Aviation",
        "12 月 14 日公司公告",
        "https://www.jobyaviation.com/news/joby-brings-dubais-air-taxi-network-to-life-with-first-flights-between-dubai-international-airport-and-marina-vertiports"
      ],
      [
        "Aviation International News",
        "独立行业报道",
        "https://www.ainonline.com/aviation-news/futureflight/2026-12-14/joby-flies-first-evtol-route-between-dubai-vertiports"
      ]
    ],
    "details": [
      "两座起降场由 Skyports Infrastructure 建设，均已取得阿联酋民航总局针对商业 eVTOL 运行的设施认证。这次是运行验证飞行，不是付费客运航线开通。",
      "飞行前完成一周现场测试，涉及乘客流程模拟、地勤周转、高速充电和应急程序。商业载客仍需完成航空器审定及相关运行批准。"
    ]
  },
  {
    "id": "dec-vertical-valo-cdr",
    "scope": "Vertical",
    "date": "12.14",
    "category": "适航与技术",
    "region": "英国",
    "topic": "适航与技术",
    "title": "Vertical 完成 Valo 飞机级关键设计评审",
    "summary": "关键设计评审确认 Valo 的整机设计基线达到进入认证构型飞机制造阶段所需的成熟度，覆盖机体、飞控、航电、电池、电推进和螺旋桨等主要系统。",
    "sources": [
      [
        "Vertical Aerospace",
        "12 月 14 日公司公告",
        "https://vertical-aerospace.com/wp-content/uploads/2026/12/20261214-CDR-Press-Release_v1.pdf"
      ],
      [
        "Aviation International News",
        "独立行业报道",
        "https://www.ainonline.com/aviation-news/futureflight/2026-12-14/vertical-completes-critical-design-review-valo-evtol"
      ]
    ],
    "details": [
      "Vertical 表示将据此于 2027 年在英国科茨沃尔德机场开始制造认证构型飞机。完成关键设计评审是工程成熟度里程碑，不等同于取得型号合格证。",
      "该项目已于 12 月 8 日由英国 CAA 与 EASA 确立联合审定基础，英国 CAA 主导型号审定，EASA 并行验证。"
    ]
  },
  {
    "id": "dec-vertical-ita-mou",
    "scope": "Vertical",
    "date": "12.17",
    "category": "订单与合作",
    "region": "意大利",
    "topic": "订单与合作",
    "title": "Vertical 与 ITA Airways 签署意大利先进空中交通合作备忘录",
    "summary": "双方拟制定联合路线图，评估 Valo 机场至市区接驳和混合动力区域航程，筛选优先区域、客运场景和商业模式。",
    "sources": [
      [
        "Vertical Aerospace",
        "12 月 17 日合作公告",
        "https://vertical-aerospace.com/wp-content/uploads/2026/12/20261207-ITA-MoU-Press-Release_v5.pdf"
      ],
      [
        "路透社",
        "独立报道",
        "https://www.reuters.com/business/aerospace-defense/vertical-aerospace-partners-with-ita-airways-explore-italian-air-taxi-market-2026-12-17/"
      ]
    ],
    "details": [
      "合作文件是探索性质的备忘录，未披露航空器采购承诺。双方计划与监管机构、机场及其他伙伴沟通，并研究端到端旅客行程的试点项目。",
      "ITA Airways 提供航空公司网络、旅客和运营经验。全电 Valo 面向机场至市区连接，混合动力方案用于评估更长的区域航程。"
    ]
  },
  {
    "id": "dec-archer-gans-zee",
    "scope": "Archer",
    "date": "12.16",
    "category": "海外进展",
    "region": "阿联酋",
    "topic": "海外进展",
    "title": "GANS 在阿布扎比试用 Archer 航空空管人工智能模型",
    "summary": "阿联酋空中导航服务商 GANS 启动试点，由管制员和教员在模拟及实际环境中测试 Archer 的 ZEE 模型，用于通信复盘、培训和运行辅助评估。",
    "sources": [
      [
        "Archer Aviation",
        "12 月 16 日公司公告",
        "https://investors.archer.com/news/news-details/2026/UAEs-Leading-Air-Traffic-Control-Provider-GANS-Selects-Archers-ZEE-AI-to-Launch-Pilot-Program-Across-Abu-Dhabi/default.aspx"
      ],
      [
        "Global Air Navigation Services",
        "合作方公告",
        "https://gans.aero/uaes-leading-air-traffic-control-provider-gans-selects-archers-zee-ai-to-launch-pilot-program-across-abu-dhabi/"
      ]
    ],
    "details": [
      "试点评估把管制通话、ADS-B、航空器、天气和导航数据关联起来，重点测试通话转写、回放和训练应用。",
      "GANS 负责阿联酋民用和军用空中交通管理，并参与先进空中交通融入当地空域。ZEE 属于 Archer 的航空运行技术业务。"
    ]
  },
  {
    "id": "dec-ehang-intelligent-financing",
    "scope": "亿航智能",
    "date": "12.11",
    "category": "资本与经营",
    "region": "中国",
    "topic": "资本与经营",
    "title": "亿航智能境内运营主体签署 11.7 亿元增资协议",
    "summary": "上海黑门股权投资基金领投的投资方与亿航管理层拟通过专项载体向亿航智能设备增资 11.7 亿元。交割后，上市公司预计间接持有境内主体 60.07% 的权益并继续并表。",
    "sources": [
      [
        "美国证监会",
        "亿航增资公告原文",
        "https://www.sec.gov/Archives/edgar/data/1759783/000119312526496760/d138481dex992.htm"
      ],
      [
        "亿航智能",
        "12 月 15 日公司公告",
        "https://www.ehang.com/news/1432.html"
      ],
      [
        "亿航投资者关系",
        "公告索引",
        "https://ir.ehang.com/news-releases"
      ],
      [
        "澎湃新闻",
        "独立财经报道",
        "https://m.thepaper.cn/newsDetail_forward_34707051"
      ]
    ],
    "details": [
      "增资协议于 12 月 11 日签署，12 月 15 日对外披露。黑门领投的投资方拟出资 7.7 亿元，管理层投资方拟出资 4 亿元，交割预计在 2027 年 1 月前后完成，仍取决于融资安排等条件。",
      "协议设置三年内合格上市或退出安排。若条件未实现，专项载体可要求通过现金回购或与上市公司股份交换的方式退出。"
    ]
  },
  {
    "id": "dec-ehang-q3-results",
    "scope": "亿航智能",
    "date": "12.15",
    "category": "资本与经营",
    "region": "中国",
    "topic": "资本与经营",
    "title": "亿航智能披露 2026 年第三季度业绩",
    "summary": "第三季度收入 1507.5 万元，同比下降 85.1%；交付 3 架 EH216 系列航空器，归属普通股股东的净亏损为 1.31 亿元。",
    "sources": [
      [
        "美国证监会",
        "亿航第三季度业绩公告原文",
        "https://www.sec.gov/Archives/edgar/data/1759783/000119312526496760/d138481dex991.htm"
      ],
      [
        "亿航投资者关系",
        "12 月 15 日财报",
        "https://ir.ehang.com/news-releases"
      ],
      [
        "澎湃新闻",
        "独立财经报道",
        "https://m.thepaper.cn/newsDetail_forward_34707051"
      ]
    ],
    "details": [
      "公司披露期末现金及现金等价物、短期投资和理财投资合计 8.447 亿元。财报所列收入和交付对应截至 9 月 30 日的季度。",
      "公司在业绩说明中表示，广州和合肥现阶段仍以邀请制试飞、人员培训和常规运行准备为主，面向公众的付费载人服务仍需相应监管批准。"
    ]
  },
  {
    "id": "dec-autoflight-red-chip-restructuring",
    "scope": "峰飞航空",
    "date": "12.17",
    "category": "资本与经营",
    "region": "中国",
    "topic": "资本与经营",
    "title": "峰飞航空拟拆除红筹架构，宁德时代董事会通过重组议案",
    "summary": "峰飞境外控股主体 AutoFlightX 的全体股东拟将权益按原比例转至境内新设的峰飞航空（苏州）股份有限公司。宁德时代拟保留 30.40% 的权益。",
    "sources": [
      [
        "宁德时代",
        "2026-107 号公告原件",
        "https://file.finance.sina.com.cn/211.154.219.97:9494/MRGG/CNSESZ_STOCK/2026/2026-12/2026-12-17/9178ACBFF9-26AADEF73386E2F311FB7D963164AB9E.PDF"
      ],
      [
        "宁德时代",
        "12 月 17 日交易公告",
        "https://vip.stock.finance.sina.com.cn/corp/view/vCB_AllBulletinDetail.php?CompanyCode=80583210&gather=1&id=12768890"
      ],
      [
        "财新",
        "12 月 18 日独立报道",
        "https://companies.caixin.com/2026-12-18/102516863.html"
      ],
      [
        "澎湃新闻",
        "12 月 18 日独立报道",
        "https://www.thepaper.cn/newsDetail_forward_34731481"
      ]
    ],
    "details": [
      "公告列出的步骤包括设立峰飞股份、原股东或关联方增资、峰飞股份收购峰飞香港所持境内运营主体 100% 股权，以及 AutoFlight 回购原股东所持境外股份。",
      "宁德时代目前通过香港时代持有 AutoFlightX 30.40% 股权。按重组方案，宁德时代将改由宁波问鼎持有峰飞股份相同比例的股份。"
    ]
  },
  {
    "id": "dec-ndrc-private-major-projects",
    "scope": "国内",
    "date": "12.03",
    "category": "中央政策",
    "region": "中国",
    "topic": "中央政策",
    "title": "八部门支持民营企业主动谋划低空装备重大项目",
    "summary": "国家发展改革委等八部门印发实施方案，支持民营企业在低空装备等领域主动发起重大项目。符合条件的项目可按程序纳入国家重大项目。",
    "sources": [
      [
        "国家发展改革委",
        "通知原文",
        "https://www.ndrc.gov.cn/xxgk/zcfb/tz/202612/t20261221_1410716.html"
      ],
      [
        "国家发展改革委",
        "实施方案全文",
        "https://www.ndrc.gov.cn/xxgk/zcfb/tz/202612/P020261221328331303661.pdf"
      ]
    ],
    "details": [
      "发改投资〔2026〕1766 号文件于 12 月 3 日印发、12 月 22 日公开。民企可以在人工智能、商业航天、低空装备等领域提出项目建议，申请纳入国家重大项目。该方案未指定具体受资助企业。"
    ]
  },
  {
    "id": "dec-eve-full-transition",
    "scope": "Eve",
    "date": "12.22",
    "category": "试飞进展",
    "region": "巴西",
    "topic": "试飞进展",
    "title": "Eve 工程样机完成全过渡试飞",
    "summary": "Eve 披露全尺寸工程样机完成垂直起飞、持续机翼承载飞行和垂直着陆的转换过程，最后一架次达到85节。",
    "sources": [
      [
        "Eve Air Mobility",
        "公司公告及试飞图片",
        "https://www.prnewswire.com/news-releases/eve-air-mobility-completes-full-evtol-transition-to-wing-borne-flight-302973633.html"
      ],
      [
        "AIN",
        "独立行业报道",
        "https://www.ainonline.com/aviation-news/futureflight/2026-12-22/eve-achieves-full-evtol-wing-borne-transition-flight"
      ]
    ],
    "details": [
      "试飞在巴西进行，使用升力与巡航分离构型的工程样机。八架次逐步扩大验证范围；最后一架次达到85节，约157公里/小时。",
      "Eve 计划于2027年开始组装六架用于符合性验证的样机，由巴西国家民航局主导型号审定；工程样机的试飞不代表已取得型号合格证。"
    ]
  },
  {
    "id": "dec-autoflight-kunshan-park",
    "scope": "峰飞航空",
    "date": "12.21",
    "category": "资本与经营",
    "region": "中国",
    "topic": "资本与经营",
    "title": "峰飞绿色航空产业园在昆山开工",
    "summary": "新园区集研发、试制、测试验证、适航支持与整机制造于一体，全部建成后设计年产能最高2000架航空器。",
    "sources": [
      [
        "峰飞航空",
        "企业公告",
        "https://www.autoflight.com/en/news/duplicate-of-autoflight-unveils-v5000-matrix-19-seat-passenger-evtol-a/"
      ],
      [
        "上海证券报",
        "现场报道",
        "https://www.cnstock.com/commonDetail/845749"
      ],
      [
        "新华财经",
        "12月22日报道",
        "https://www.cnfin.com/gs-lb/detail/20261222/4512149_1.html"
      ]
    ],
    "details": [
      "12月21日，项目在昆山市淀山湖镇开工。园区建筑面积约10.3万平方米，设置复合材料、部件装配、喷涂及总装等制造区域，以及试验设施。",
      "2000架为全部建成后的规划设计产能，并非当期实际产量或交付量。"
    ]
  },
  {
    "id": "dec-ehang-changsha-yueliang",
    "scope": "亿航智能",
    "date": "12.23",
    "category": "试飞进展",
    "region": "中国",
    "topic": "试飞进展",
    "title": "亿航 EH216-S 在长沙月亮岛完成不载人航路验证",
    "summary": "长沙低空集团联合贵旅通航、亿航智能开展设备测试与试验飞行，验证湘江低空公共航路月亮岛约2公里试验段的地面保障协同。",
    "sources": [
      [
        "潇湘晨报",
        "报道转载",
        "https://laernoc.com/newsinfo/2135929021102428160"
      ],
      [
        "圆象低空产业观察",
        "现场验证解读",
        "https://yuanxiangsky.com/N/2514.html"
      ]
    ],
    "details": [
      "测试于12月21至23日在月亮岛城市空中交通示范中心开展，涉及场地、空域、通信、气象及应急处置等保障能力。长沙低空集团是当地低空产业与基础设施推进主体，贵旅通航为通航合作方。",
      "规划中的湘江低空公共航路约117公里，横跨长沙、湘潭、岳阳。此次只验证率先建成的2公里试验段，并非载客航线开通。"
    ]
  },
  {
    "id": "dec-joby-n549jx-hover",
    "scope": "Joby",
    "date": "12.23",
    "category": "试飞进展",
    "region": "美国",
    "topic": "试飞进展",
    "title": "Joby 的 N549JX 完成悬停测试",
    "summary": "这架电动空中出租车在试飞中垂直离地并进入悬停。Joby 计划将其用于早期客运。",
    "sources": [
      [
        "Joby Aviation",
        "12月23日官方社媒原帖",
        "https://x.com/jobyaviation/status/2135804755309916440"
      ],
      [
        "AVweb",
        "12月24日独立报道",
        "https://avweb.com/aviation-news/joby-hover-test-planned-passenger-aircraft/"
      ]
    ],
    "details": [
      "12 月 23 日首次公开的试飞画面显示 N549JX 离地后保持悬停。该机已取得 FAA 特别适航证，客运服务仍需另外获得运行批准。"
    ]
  },
  {
    "id": "dec-vietnam-gialai-pilot",
    "scope": "国际",
    "date": "12.18",
    "category": "地方政策",
    "region": "越南",
    "topic": "地方政策",
    "title": "越南政府要求嘉莱省完善无人驾驶空中出租车试点方案",
    "summary": "越南政府办公厅要求嘉莱省吸收相关部委意见、完善无人驾驶空中出租车试点方案，并明确试点范围、运行条件与监督责任。",
    "sources": [
      [
        "嘉莱省委官方信息网",
        "政府办公厅文件解读",
        "https://gialai.dcs.vn/van-hoa-xa-hoi/-/view-content/710652/gia-lai-duoc-giao-trien-khai-de-an-thi-diem-taxi-bay-khong-nguoi-lai"
      ],
      [
        "越南之声",
        "当地报道",
        "https://english.vov.vn/en/economy/gia-lai-asked-to-complete-pilot-project-for-unmanned-air-taxis-post1360153.vov"
      ]
    ],
    "details": [
      "文件编号13066/VPCP-CN，日期为12月18日。建设部负责专业条件评估；科技部负责标准及受控技术测试指导；国防部门负责空域、飞行许可与监督。",
      "嘉莱省此前提出在归仁及符吉机场周边探索旅游、机场接驳等应用；方案仍需按权限完善和依法组织实施。"
    ]
  },
  {
    "id": "dec-ehang-mexico-aifa",
    "scope": "亿航智能",
    "date": "12.21",
    "category": "海外进展",
    "region": "墨西哥",
    "topic": "海外进展",
    "title": "EH216-S 在墨西哥城费利佩·安赫莱斯国际机场公开展示",
    "summary": "墨西哥运营商 Air Mobility 与 AIFA 机场公开展示 EH216-S，双方拟探索接驳机场、市区和旅游区域的空中交通方案。",
    "sources": [
      [
        "A21",
        "墨西哥当地行业报道",
        "https://a21.com.mx/drones/2026/12/22/exhibe-aifa-dron-electrico-para-pasajeros/"
      ],
      [
        "Mexico Business News",
        "当地报道",
        "https://mexicobusiness.news/es/aerospace/news/movilidad-aerea-apunta-taxis-en-mexico-para-2027"
      ]
    ],
    "details": [
      "Air Mobility 是墨西哥先进空中交通运营方；费利佩·安赫莱斯国际机场位于墨西哥城北部。此次为12月21日的机场静态展示及合作项目介绍。",
      "团队拟探索机场至市区、物流与旅游区域的航路，实际运行仍需基础设施和监管审批。"
    ]
  },
  {
    "id": "dec-hengqin-low-altitude-plan",
    "scope": "国内",
    "date": "12.10",
    "category": "地方政策",
    "region": "中国",
    "topic": "地方政策",
    "title": "横琴发布低空经济高质量发展行动方案",
    "summary": "横琴粤澳深度合作区公布行动方案，提出澳琴跨境、湾区跨域、横琴全岛三类场景，发展新型航空器研发、试验检测认证、运营服务及人才培养。",
    "sources": [
      [
        "横琴粤澳深度合作区发展改革和统计局",
        "12月10日发布会",
        "https://www.hengqin.gov.cn/drs/zwgk/xxgk/xxdt/content/post_3966305.html"
      ],
      [
        "横琴粤澳深度合作区发展改革和统计局",
        "12月21日方案解读",
        "https://www.hengqin.gov.cn/drs/zwgk/xxgk/xxdt/content/post_3968482.html"
      ]
    ],
    "details": [
      "方案于12月10日全空间智能无人体系场景创新发布会亮相，后续正式对外发布。提出到2029年建设管控、通感、航路、气象、起降、数据及海陆空一体化码头等七类基础设施。",
      "相关措施涉及跨境航路、口岸通关、标准互认探索及试验检测认证服务，并非已开通跨境客运航线。"
    ]
  },
  {
    "id": "dec-shenyang-regulation",
    "scope": "国内",
    "date": "12.22",
    "category": "地方政策",
    "region": "中国",
    "topic": "地方政策",
    "title": "沈阳公布低空经济促进条例实施安排",
    "summary": "沈阳市人大常委会召开新闻发布会介绍首部低空经济综合性地方法规，涵盖产业发展、基础设施、应用场景和安全保障等，将于2027年1月1日起施行。",
    "sources": [
      [
        "沈阳市人民政府",
        "12月23日政务信息",
        "https://www.shenyang.gov.cn/zwgk/zwdt/bmdt/202612/t20261223_5137133.html"
      ],
      [
        "新华社",
        "12月22日发布会报道",
        "https://www1.xinhuanet.com/20261222/556794307f704646a92e689eba2fb3fe/c.html"
      ]
    ],
    "details": [
      "条例共七章四十六条，明确低空空域与航空器监管及飞行活动安全要求，统筹基础设施建设和运营。",
      "应用场景包括交通运输、医疗救护、应急救援及文旅消费，强调以安全为前提，推动市场化和规模化应用。"
    ]
  },
  {
    "id": "dec-aerofugia-ae200-stage4",
    "scope": "沃飞长空",
    "date": "12.22",
    "category": "适航与技术",
    "region": "中国",
    "topic": "适航与技术",
    "title": "沃飞长空披露 AE200-100 已进入型号审定第四阶段",
    "summary": "公开报道显示 AE200-100 已进入型号合格证审定第四阶段，企业力争2027年完成取证；后续年度回访披露已转入常态化全包线试飞。",
    "sources": [
      [
        "红星新闻网",
        "12月22日报道",
        "https://news.chengdu.cn/2026/1222/6b2a286673acf671f89bb19c.shtml"
      ],
      [
        "中国经济时报",
        "12月24日年度回访",
        "https://kandian.sina.cn/article_1749604875_6848da0b01901s08m.html"
      ]
    ],
    "details": [
      "第四阶段为符合性验证相关阶段，不等同于已经完成所有符合性试验或取得型号合格证。费岚在12月24日回访中将2027年取证列为首要任务。"
    ]
  },
  {
    "id": "dec-aerofugia-konglian-order",
    "scope": "沃飞长空",
    "date": "12.09",
    "category": "订单与合作",
    "region": "中国",
    "topic": "订单与合作",
    "title": "沃飞长空与空联捷行签署增购及授权服务中心协议",
    "summary": "双方在珠海航展签署 AE200 系列飞机增购协议及 ASF 授权协议，拟在高邮开展航空器销售、运营、维修保障和培训。",
    "sources": [
      [
        "财联社",
        "航展独立报道",
        "https://api3.cls.cn/share/article/2558960?app=&os=CailianpressWeb&sv=843"
      ],
      [
        "红星新闻",
        "现场报道",
        "https://static.cdsb.com/micropub/Articles/202612/3a90ce113d978a8da19bc041841d3f7e.html"
      ]
    ],
    "details": [
      "空联捷行／天辰航空科技是低空运营及服务合作方，此次增购继2025年11月亚洲通航展首次认购后达成。授权服务中心合作涉及销售、运营、维修及备件支持。",
      "各方同时探索跨城市低空运营布局，尚未公布增购数量和常态化航线开通时间。"
    ]
  },
  {
    "id": "dec-aerofugia-factory-update",
    "scope": "沃飞长空",
    "date": "12.09",
    "category": "资本与经营",
    "region": "中国",
    "topic": "资本与经营",
    "title": "沃飞长空披露成都工厂一期完工并进入设备调试",
    "summary": "公司首席市场官费岚介绍，成都 eVTOL 工厂一期工程已完工，正在设备调试和量产机型预生产，预计2027年投产后可实现年产50架。",
    "sources": [
      [
        "证券时报",
        "12月9日采访",
        "https://www.stcn.com/article/detail/4373786.html"
      ]
    ],
    "details": [
      "该信息在珠海航展期间披露。50架为2027年投产后预计的年产能力，不代表现有产量。"
    ]
  },
  {
    "id": "dec-aerofugia-eo-top10",
    "scope": "沃飞长空",
    "date": "12.18",
    "category": "品牌传播",
    "region": "中国",
    "topic": "品牌传播",
    "title": "沃飞长空入选亿欧年度低空经济领军企业 TOP10",
    "summary": "亿欧在上海数智经济赋能未来城市活动发布2026中国低空经济领军企业 TOP10，沃飞长空入选。",
    "sources": [
      [
        "红星新闻网",
        "12月22日报道",
        "https://news.chengdu.cn/2026/1222/6b2a286673acf671f89bb19c.shtml"
      ],
      [
        "飞象网",
        "同届榜单发布报道",
        "https://www.cctime.com/html/2026-12-22/1748806.htm"
      ]
    ],
    "details": [
      "榜单由行业信息和智库平台亿欧发布，持续观察技术、商业落地和成长性等维度，同届同类入选企业包括华羽先翔。"
    ]
  },
  {
    "id": "dec-huayu-eo-top10",
    "scope": "华羽先翔",
    "date": "12.18",
    "category": "品牌传播",
    "region": "中国",
    "topic": "品牌传播",
    "title": "华羽先翔入选亿欧低空经济领军企业 TOP10",
    "summary": "亿欧发布2026中国低空经济领军企业 TOP10，华羽先翔入选，并获 WIA 2026年度创新奖。",
    "sources": [
      [
        "飞象网",
        "企业获奖报道",
        "https://www.cctime.com/html/2026-12-22/1748806.htm"
      ],
      [
        "红星新闻网",
        "同届榜单报道",
        "https://news.chengdu.cn/2026/1222/6b2a286673acf671f89bb19c.shtml"
      ]
    ],
    "details": [
      "亿欧是产业信息和智库平台，本届榜单于12月18日在上海发布。同届同类入选企业包括沃飞长空。WIA 年度创新奖为另一个奖项。"
    ]
  },
  {
    "id": "dec-tcab-eo-top10",
    "scope": "时的科技",
    "date": "12.18",
    "category": "品牌传播",
    "region": "中国",
    "topic": "品牌传播",
    "title": "时的科技入选亿欧年度低空经济领军企业 TOP10",
    "summary": "亿欧在上海发布2026中国低空经济领军企业 TOP10，时的科技列入榜单。",
    "sources": [
      [
        "红星新闻网",
        "同届榜单完整图片",
        "https://news.chengdu.cn/2026/1222/6b2a286673acf671f89bb19c.shtml"
      ],
      [
        "飞象网",
        "12月18日榜单发布时间",
        "https://www.cctime.com/html/2026-12-22/1748806.htm"
      ]
    ],
    "details": [
      "榜单由产业信息与智库平台亿欧发布，从技术成熟度、市场落地、品牌及成长等维度观察企业。完整同届名单包括时的科技、峰飞航空、沃飞长空、沃兰特、华羽先翔、零重力、齐飞航空、尚飞航空、御风未来及云圣智能；排名不分先后。"
    ]
  },
  {
    "id": "dec-autoflight-eo-top10",
    "scope": "峰飞航空",
    "date": "12.18",
    "category": "品牌传播",
    "region": "中国",
    "topic": "品牌传播",
    "title": "峰飞航空入选亿欧年度低空经济领军企业 TOP10",
    "summary": "亿欧在上海发布2026中国低空经济领军企业 TOP10，峰飞航空列入榜单。",
    "sources": [
      [
        "红星新闻网",
        "同届榜单完整图片",
        "https://news.chengdu.cn/2026/1222/6b2a286673acf671f89bb19c.shtml"
      ],
      [
        "飞象网",
        "12月18日榜单发布时间",
        "https://www.cctime.com/html/2026-12-22/1748806.htm"
      ]
    ],
    "details": [
      "榜单由产业信息与智库平台亿欧发布，从技术成熟度、市场落地、品牌及成长等维度观察企业。完整同届名单包括时的科技、峰飞航空、沃飞长空、沃兰特、华羽先翔、零重力、齐飞航空、尚飞航空、御风未来及云圣智能；排名不分先后。"
    ]
  },
  {
    "id": "dec-volant-eo-top10",
    "scope": "沃兰特",
    "date": "12.18",
    "category": "品牌传播",
    "region": "中国",
    "topic": "品牌传播",
    "title": "沃兰特入选亿欧年度低空经济领军企业 TOP10",
    "summary": "亿欧在上海发布2026中国低空经济领军企业 TOP10，沃兰特列入榜单。",
    "sources": [
      [
        "红星新闻网",
        "同届榜单完整图片",
        "https://news.chengdu.cn/2026/1222/6b2a286673acf671f89bb19c.shtml"
      ],
      [
        "飞象网",
        "12月18日榜单发布时间",
        "https://www.cctime.com/html/2026-12-22/1748806.htm"
      ]
    ],
    "details": [
      "榜单由产业信息与智库平台亿欧发布，从技术成熟度、市场落地、品牌及成长等维度观察企业。完整同届名单包括时的科技、峰飞航空、沃飞长空、沃兰特、华羽先翔、零重力、齐飞航空、尚飞航空、御风未来及云圣智能；排名不分先后。"
    ]
  },
  {
    "id": "dec-zero-eo-top10",
    "scope": "零重力",
    "date": "12.18",
    "category": "品牌传播",
    "region": "中国",
    "topic": "品牌传播",
    "title": "零重力入选亿欧年度低空经济领军企业 TOP10",
    "summary": "亿欧在上海发布2026中国低空经济领军企业 TOP10，零重力列入榜单。",
    "sources": [
      [
        "红星新闻网",
        "同届榜单完整图片",
        "https://news.chengdu.cn/2026/1222/6b2a286673acf671f89bb19c.shtml"
      ],
      [
        "飞象网",
        "12月18日榜单发布时间",
        "https://www.cctime.com/html/2026-12-22/1748806.htm"
      ]
    ],
    "details": [
      "榜单由产业信息与智库平台亿欧发布，从技术成熟度、市场落地、品牌及成长等维度观察企业。完整同届名单包括时的科技、峰飞航空、沃飞长空、沃兰特、华羽先翔、零重力、齐飞航空、尚飞航空、御风未来及云圣智能；排名不分先后。"
    ]
  },
  {
    "id": "dec-qifei-eo-top10",
    "scope": "齐飞航空",
    "date": "12.18",
    "category": "品牌传播",
    "region": "中国",
    "topic": "品牌传播",
    "title": "齐飞航空入选亿欧年度低空经济领军企业 TOP10",
    "summary": "亿欧在上海发布2026中国低空经济领军企业 TOP10，齐飞航空列入榜单。",
    "sources": [
      [
        "红星新闻网",
        "同届榜单完整图片",
        "https://news.chengdu.cn/2026/1222/6b2a286673acf671f89bb19c.shtml"
      ],
      [
        "飞象网",
        "12月18日榜单发布时间",
        "https://www.cctime.com/html/2026-12-22/1748806.htm"
      ]
    ],
    "details": [
      "榜单由产业信息与智库平台亿欧发布，从技术成熟度、市场落地、品牌及成长等维度观察企业。完整同届名单包括时的科技、峰飞航空、沃飞长空、沃兰特、华羽先翔、零重力、齐飞航空、尚飞航空、御风未来及云圣智能；排名不分先后。"
    ]
  },
  {
    "id": "dec-shangfei-eo-top10",
    "scope": "尚飞航空",
    "date": "12.18",
    "category": "品牌传播",
    "region": "中国",
    "topic": "品牌传播",
    "title": "尚飞航空入选亿欧年度低空经济领军企业 TOP10",
    "summary": "亿欧在上海发布2026中国低空经济领军企业 TOP10，尚飞航空列入榜单。",
    "sources": [
      [
        "红星新闻网",
        "同届榜单完整图片",
        "https://news.chengdu.cn/2026/1222/6b2a286673acf671f89bb19c.shtml"
      ],
      [
        "飞象网",
        "12月18日榜单发布时间",
        "https://www.cctime.com/html/2026-12-22/1748806.htm"
      ]
    ],
    "details": [
      "榜单由产业信息与智库平台亿欧发布，从技术成熟度、市场落地、品牌及成长等维度观察企业。完整同届名单包括时的科技、峰飞航空、沃飞长空、沃兰特、华羽先翔、零重力、齐飞航空、尚飞航空、御风未来及云圣智能；排名不分先后。"
    ]
  },
  {
    "id": "dec-yufeng-eo-top10",
    "scope": "御风未来",
    "date": "12.18",
    "category": "品牌传播",
    "region": "中国",
    "topic": "品牌传播",
    "title": "御风未来入选亿欧年度低空经济领军企业 TOP10",
    "summary": "亿欧在上海发布2026中国低空经济领军企业 TOP10，御风未来列入榜单。",
    "sources": [
      [
        "红星新闻网",
        "同届榜单完整图片",
        "https://news.chengdu.cn/2026/1222/6b2a286673acf671f89bb19c.shtml"
      ],
      [
        "飞象网",
        "12月18日榜单发布时间",
        "https://www.cctime.com/html/2026-12-22/1748806.htm"
      ]
    ],
    "details": [
      "榜单由产业信息与智库平台亿欧发布，从技术成熟度、市场落地、品牌及成长等维度观察企业。完整同届名单包括时的科技、峰飞航空、沃飞长空、沃兰特、华羽先翔、零重力、齐飞航空、尚飞航空、御风未来及云圣智能；排名不分先后。"
    ]
  },
  {
    "id": "dec-avic-ga-airworthiness-service",
    "scope": "国内",
    "date": "12.08",
    "category": "产业基础设施",
    "region": "中国",
    "topic": "产业基础设施",
    "title": "航空工业通飞低空装备适航服务中心揭牌运营",
    "summary": "航空工业通飞低空装备适航服务中心在珠海航展揭牌，落地横琴粤澳深度合作区，提供覆盖低空装备全生命周期的一站式适航服务。",
    "sources": [
      [
        "珠海市人民政府",
        "揭牌及签约报道",
        "https://www.zhuhai.gov.cn/xw/xwzx/zhyw/content/post_3966171.html"
      ],
      [
        "粤港澳大湾区门户网",
        "服务中心报道",
        "https://www.cnbayarea.org.cn/news/special/platform/content/mpost_1346222.html"
      ]
    ],
    "details": [
      "中心面向航空器研发设计、生产制造、试验验证和适航支持等环节，并与珠海市低空产业投资运营有限公司、亿维特等单位签约。",
      "航空工业通飞依托通用航空器研发制造及适航取证实践搭建专业服务平台，中心不替代民航主管部门的审定职权。"
    ]
  },
  {
    "id": "dec-dream-df3000-collaboration",
    "scope": "追梦空天",
    "date": "12.08",
    "category": "订单与合作",
    "region": "中国",
    "topic": "订单与合作",
    "title": "追梦空天启动 DF3000 航电联合概念设计并推进采购合作",
    "summary": "追梦空天与昂际智航、柘飞航空启动 DF3000 机载电子系统联合概念设计，另与零界航空就两款机型达成采购合作。",
    "sources": [
      [
        "经济参考报",
        "12月8日联合设计项目报道",
        "https://www.jjckb.cn/20261210/a9f505024ce14a97bd1550830a04dc19/c.html"
      ],
      [
        "零界航空",
        "合作公告转载",
        "https://www.laernoc.com/newsinfo/2132310227444436992"
      ],
      [
        "上海证券报",
        "联合设计范围",
        "https://www.cnstock.com/commonDetail/842014"
      ],
      [
        "泰伯网",
        "采购合作",
        "https://www.taibo.cn/newsflashes/33451272"
      ]
    ],
    "details": [
      "联合概念设计针对 DF3000 适航构型，合作从首飞阶段的飞控软件支持延伸到机载电子系统设计。",
      "追梦空天与零界航空于 12 月 8 日签署战略合作协议，采购合作涉及 20 架 DF600 和 10 架 DF3000。"
    ]
  },
  {
    "id": "dec-joby-n549jx-sac",
    "scope": "Joby",
    "date": "12.15",
    "region": "美国",
    "category": "适航与技术",
    "topic": "适航与技术",
    "title": "Joby 的 N549JX 获 FAA 特别适航证",
    "summary": "美国联邦航空局为这架 JAS4-1 电动空中出租车颁发单机特别适航证。该证书不代表整个型号已获批准。",
    "sources": [
      [
        "Joby Aviation",
        "12 月 15 日公告",
        "https://x.com/jobyaviation/status/2132888910305079606"
      ],
      [
        "AVweb",
        "特别适航证与试飞进度",
        "https://avweb.com/aviation-news/joby-hover-test-planned-passenger-aircraft/"
      ],
      [
        "FlyingCars.report",
        "机型与注册信息",
        "https://flyingcars.report/news/2026-12-23-joby-n549jx-hover-video/"
      ]
    ],
    "details": [
      "Joby 于 12 月 15 日披露获证进展，12 月 23 日公布同一架飞机的悬停测试画面。特别适航证针对特定航空器，型号合格审定则要验证整个型号设计是否符合适航要求。"
    ]
  },
  {
    "id": "dec-zhefei-avionics",
    "scope": "国内",
    "date": "12.07",
    "region": "中国",
    "category": "供应链",
    "topic": "供应链",
    "title": "柘飞航空完成数千万元融资，推进飞控和飞管系统适航验证",
    "summary": "中网投领投本轮融资。柘飞航空为多款载人 eVTOL 提供飞控技术，参与览翌 LE200 和追梦空天 DF3000 的研发。",
    "sources": [
      [
        "北京商报",
        "融资及资金用途",
        "https://www.bbtnews.com.cn/2026/1207/613364.shtml"
      ],
      [
        "投资界",
        "融资与企业背景",
        "https://news.pedaily.cn/202612/572873.shtml"
      ],
      [
        "上海证券报",
        "两款机型合作进展",
        "https://www.cnstock.com/commonDetail/842014"
      ]
    ],
    "details": [
      "12 月 7 日披露的本轮融资将用于飞控、飞行管理系统的适航验证和核心产品研发。顺为资本、白云金控和浦东创投等参与跟投。",
      "柘飞航空曾为 DF3000 混动模式首飞提供飞控软件支持，并参与 LE200 转换试飞。两款机型随后分别推进机载电子系统概念设计和飞控电子系统适航协作。"
    ]
  },
  {
    "id": "dec-australia-national-aam",
    "date": "12.21",
    "region": "澳大利亚",
    "scope": "国际",
    "category": "国家战略",
    "topic": "国家战略",
    "title": "澳大利亚发布首份国家先进空中交通战略",
    "summary": "澳大利亚政府提出改善区域与城市间交通、发展本土产业、统筹市场和基础设施规划三项重点。",
    "details": [
      "战略列出医疗转运、偏远地区运输和灾害响应等应用方向。联邦政府计划在 2027 年与各州、领地政府及行业机构共同制定行动计划，明确分工。"
    ],
    "sources": [
      [
        "澳大利亚基础设施与交通部",
        "12 月 21 日公告",
        "https://www.infrastructure.gov.au/department/media/news/preparing-australia-future-aviation"
      ],
      [
        "澳大利亚政府",
        "国家战略全文",
        "https://www.drones.gov.au/sites/default/files/documents/National%20Advanced%20Air%20Mobility%20Strategy%C2%A0Dec%202026.pdf"
      ],
      [
        "澳大利亚政府",
        "战略及行动计划",
        "https://www.drones.gov.au/policies-and-initiatives/policies/advanced-air-mobility"
      ]
    ]
  },
  {
    "id": "dec-huayu-as300-prototype",
    "scope": "华羽先翔",
    "region": "中国",
    "topic": "试飞进展",
    "category": "试飞进展",
    "date": "12.23",
    "title": "华羽先翔鸿鹄 AS300 新一代样机完成首飞",
    "summary": "新一代全倾转旋翼样机完成垂直起飞、空中飞行和着陆，验证总体设计优化后动力、飞控与能源系统的协同工作。",
    "details": [
      "早期验证机先后完成离地和旋翼倾转验证。新一代样机将此前分别验证的技术集成到同一架飞机上，下一步计划扩展飞行包线、开展多科目试飞。"
    ],
    "sources": [
      [
        "证券时报·人民财讯",
        "12 月 23 日首飞消息",
        "https://stcn.com/article/detail/4392237.html"
      ],
      [
        "环球网",
        "12 月 24 日试飞科目与照片",
        "https://finance.sina.com.cn/roll/2026-12-24/doc-inkffsni7538876.shtml"
      ],
      [
        "中国经营报",
        "12 月 27 日研发进展",
        "https://kandian.sina.cn/article_6248544856_174713a5802003zxz8.html?from=mil"
      ]
    ]
  },
  {
    "id": "dec-yivtol-uae-szero",
    "scope": "YIVTOL",
    "date": "12.23",
    "region": "阿联酋",
    "category": "海外进展",
    "topic": "海外进展",
    "title": "YIVTOL 在阿联酋完成 S-ZERO 首次交付及首飞",
    "summary": "深圳厂商 YIVTOL 将首架当地交付的单座超轻型 S-ZERO 交给 LOOTAH Robotics，并完成当地首飞和操作培训。",
    "details": [
      "双方签署独家经销协议，拟设立展厅，并就超轻型 eVTOL 的安全和监管要求与阿联酋民航主管部门沟通。"
    ],
    "sources": [
      [
        "YIVTOL",
        "企业公告及签约照片",
        "https://www.yivtol.com/newsinfo/yivtol-lootah-robotics-uae-s-zero-delivery-maiden-flight.html"
      ]
    ]
  },
  {
    "id": "dec-autoflight-mui-wo-trial",
    "scope": "峰飞航空",
    "date": "12.29",
    "region": "中国香港",
    "category": "试飞进展",
    "topic": "试飞进展",
    "title": "峰飞 V2000CG 在香港梅窝完成沙盒公开演示",
    "summary": "两吨级货运型 V2000CG 凯瑞鸥在香港低空经济「监管沙盒 X」试点中完成公开演示，项目面向跨境低空物流验证。",
    "details": [
      "该机型最大商载为 400 公斤。峰飞 6 月入选首批试点，12 月 9 日起在梅窝分阶段试飞。香港特区政府透过沙盒测试复杂空域及大载荷应用。"
    ],
    "sources": [
      [
        "香港特区政府运输及物流局",
        "12 月 29 日活动致辞",
        "https://www.info.gov.hk/gia/general/202612/29/P2026122900567.htm"
      ],
      [
        "新华财经",
        "演示及阶段进展",
        "https://www.cnfin.com/gs-lb/detail/20261229/4515494_1.html"
      ],
      [
        "证券时报",
        "飞行演示报道",
        "https://www.stcn.com/article/detail/4400837.html"
      ]
    ]
  },
  {
    "id": "dec-aerofugia-langzhong-ae200",
    "scope": "沃飞长空",
    "date": "12.30",
    "region": "中国",
    "category": "试飞进展",
    "topic": "试飞进展",
    "title": "沃飞 AE200 在阆中完成开放空域航线验证",
    "summary": "AE200 在阆中古城至嘉陵江一带试飞，以人机协同方式验证复杂航线飞行能力。",
    "details": [
      "这是 AE200 首次在开放空域完成此类人机协同试飞，验证了航空器在复杂航线上的飞行能力。"
    ],
    "sources": [
      [
        "四川日报",
        "现场报道及试飞照片",
        "https://4g.scdaily.cn/wap/scrb/20261231/1098298.html"
      ],
      [
        "中国青年报",
        "12 月 30 日报道",
        "https://kandian.sina.cn/article_1726918143_66eeadff02001yji7.html"
      ]
    ]
  },
  {
    "id": "dec-ehang-sri-lanka-aoc",
    "scope": "亿航智能",
    "date": "12.30",
    "region": "斯里兰卡",
    "category": "海外进展",
    "topic": "海外进展",
    "title": "亿航斯里兰卡运营实体获商业运行许可",
    "summary": "斯里兰卡民航局向 EHANG LANKA 颁发航空运营人证书（AOC），授权其使用 EH216-S 开展当地商业载客等业务。颁证当天进行了付费载客飞行。",
    "details": [
      "斯里兰卡民航局负责当地民航监管。EHANG LANKA 是亿航在斯里兰卡的运营实体和证书持有人。当地在 11 月 11 日完成首次正式载人演示。AOC 授权运营人按批准范围运行。",
      "项目首个运行点设在斯里兰卡民航局总部，锡吉里耶等后续地点仍处于筹划阶段。"
    ],
    "sources": [
      [
        "亿航智能",
        "12 月 30 日公司公告及颁证照片",
        "https://www.globenewswire.com/news-release/2026/12/30/3428549/0/en/ehang-obtains-first-evtol-air-operator-certificate-outside-china-in-sri-lanka-advancing-commercial-operations-of-its-global-fast-track-program.html"
      ],
      [
        "Daily Mirror",
        "当地独立报道",
        "https://www.dailymirror.lk/latest-news/EHang-wins-historic-drone-flight-approval/342-358311"
      ],
      [
        "斯里兰卡民航局",
        "11 月首次载人演示公告",
        "https://www.caa.lk/en/news/710-sri-lanka-marks-a-historic-milestone-with-first-official-demonstration-of-an-evtol-passenger-aircraft"
      ]
    ]
  },
  {
    "id": "dec-mot-ccar135-revision",
    "scope": "国内",
    "date": "12.16",
    "category": "运行监管",
    "region": "中国",
    "topic": "运行监管",
    "title": "交通运输部公布修订后的 CCAR-135 运行合格审定规则",
    "summary": "修订后的规则将旅客座位数 9 座及以下的特殊类别航空器纳入定期和不定期载客或载货运行条款。",
    "sources": [
      [
        "交通运输部",
        "第 25 号令原文",
        "https://xxgk.mot.gov.cn/jigou/fgs/202612/t20261216_4229982.html"
      ],
      [
        "交通运输部",
        "政策解读",
        "https://www.mot.gov.cn/gongkai/zcjd/202612/t20261217_4230037.html"
      ],
      [
        "中国民航局",
        "规则全文",
        "https://www.caac.gov.cn/xxgk/fdzdgknr/mhgz/art/2026/art_fc8044876229460c8292eb0059628c63.html"
      ]
    ],
    "details": [
      "新版自 2027 年 1 月 1 日起施行。第 135.3 条规定适用范围，并将空中游览交由《商业非运输运营人运行合格审定规则》管理。",
      "此项修订明确小型商业运输运营人的运行审定依据。航空器型号审定与运营人获准开展商业飞行仍是两个审批环节。"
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
 const highlightIds=["dec-vertical-valo-cri","dec-icao-bangkok","dec-joby-dubai-vertiport-flight","dec-ehang-sri-lanka-aoc","dec-mot-ccar135-revision","dec-caac-height-consultation","dec-low-altitude-equipment-standards","dec-autoflight-v5000-cabin"];
 const voiceMentions=[
  [
    "时的科技",
    "E20 安全设计专题以时的科技为单一研究对象，讨论飞控冗余、动力和电池配置以及工程验证。珠海航展横向报道也将时的科技列作行业参照。 亿欧年度低空经济领军企业榜单中亦列名；红星新闻网报道以成都入选企业为主，相关品牌出现在完整榜单资料中。",
    [
      [
        "挖贝网｜E20 安全设计专题",
        "https://www.wabei.cn/Home/APPNews/370537"
      ],
      [
        "21世纪经济报道｜珠海航展观察",
        "https://finance.eastmoney.com/news/11134,202612113953458629.html"
      ],
      [
        "红星新闻网｜亿欧领军企业榜单（名单提及）",
        "https://news.chengdu.cn/2026/1222/6b2a286673acf671f89bb19c.shtml"
      ]
    ]
  ],
  [
    "沃飞长空",
    "AE200 的集中签约获独立报道，媒体按量产配套、模拟训练和维修保障拆解合作。珠海航展横向报道将其作为供应链协同的案例。 年末独立报道还跟进型号审定阶段、工厂量产准备、增购与运营配套；中国经济时报以费岚年度回访反映2027年取证规划。",
    [
      [
        "21世纪经济报道｜AE200 供应链签约",
        "https://m.21jingji.com/article/20261210/herald/3303c2f22ada1f8f031136841b10bbd2.html"
      ],
      [
        "21世纪经济报道｜珠海航展观察",
        "https://finance.eastmoney.com/news/11134,202612113953458629.html"
      ],
      [
        "红星新闻｜低空经济领军企业榜单及审定进展",
        "https://news.chengdu.cn/2026/1222/6b2a286673acf671f89bb19c.shtml"
      ],
      [
        "中国经济时报｜年度回访",
        "https://kandian.sina.cn/article_1749604875_6848da0b01901s08m.html"
      ],
      [
        "证券时报｜工厂一期与产能规划",
        "https://www.stcn.com/article/detail/4373786.html"
      ],
      [
        "财联社｜增购及运营配套",
        "https://api3.cls.cn/share/article/2558960?app=&os=CailianpressWeb&sv=843"
      ]
    ]
  ],
  [
    "峰飞航空",
    "V5000 的 1+9 座构型发布形成单独报道。随后独立财经媒体围绕峰飞红筹架构重组、股东权益平移和境内经营数据分别成稿。 昆山产业园开工获上海证券报和新华财经独立跟进，关注研发制造能力及未来设计产能。 亿欧年度低空经济领军企业榜单中亦列名；红星新闻网报道以成都入选企业为主，相关品牌出现在完整榜单资料中。",
    [
      [
        "证券时报｜V5000 载人构型",
        "https://www.stcn.com/article/detail/4372075.html"
      ],
      [
        "交汇点新闻｜天际龙现场发布",
        "https://jsnews.jschina.com.cn/jsyw/202612/t20261208_s6b17a750e4b0024bc6f1722b.shtml"
      ],
      [
        "界面新闻｜珠海航展签约",
        "https://www.jiemian.com/article/15433456.html"
      ],
      [
        "财新｜峰飞航空红筹架构重组",
        "https://companies.caixin.com/2026-12-18/102516863.html"
      ],
      [
        "澎湃新闻｜峰飞航空股权重组",
        "https://www.thepaper.cn/newsDetail_forward_34731481"
      ],
      [
        "上海证券报｜昆山绿色航空产业园开工",
        "https://www.cnstock.com/commonDetail/845749"
      ],
      [
        "新华财经｜昆山智造基地",
        "https://www.cnfin.com/gs-lb/detail/20261222/4512149_1.html"
      ],
      [
        "红星新闻网｜亿欧领军企业榜单（名单提及）",
        "https://news.chengdu.cn/2026/1222/6b2a286673acf671f89bb19c.shtml"
      ]
    ]
  ],
  [
    "沃兰特",
    "自贡网和上海证券报围绕 VE25-100 有人驾驶五边航线试飞单独报道。 亿欧年度低空经济领军企业榜单中亦列名；红星新闻网报道以成都入选企业为主，相关品牌出现在完整榜单资料中。",
    [
      [
        "自贡网｜自贡五边航线试飞",
        "https://www.zgm.cn/content/6b0eb5d4076e1"
      ],
      [
        "上海证券报｜试飞进展",
        "https://www.cnstock.com/commonDetail/837601"
      ],
      [
        "21世纪经济报道｜珠海航展观察",
        "https://finance.eastmoney.com/news/11134,202612113953458629.html"
      ],
      [
        "红星新闻网｜亿欧领军企业榜单（名单提及）",
        "https://news.chengdu.cn/2026/1222/6b2a286673acf671f89bb19c.shtml"
      ]
    ]
  ]
];
 const media=[
  [
    "时的科技",
    [
      [
        "挖贝网｜E20 安全设计专题",
        "https://www.wabei.cn/Home/APPNews/370537"
      ],
      [
        "21世纪经济报道｜珠海航展观察",
        "https://finance.eastmoney.com/news/11134,202612113953458629.html"
      ],
      [
        "红星新闻网｜亿欧领军企业榜单（名单提及）",
        "https://news.chengdu.cn/2026/1222/6b2a286673acf671f89bb19c.shtml"
      ]
    ],
    "E20 安全设计专题以时的科技为单一研究对象，讨论飞控冗余、动力和电池配置以及工程验证。珠海航展横向报道也将时的科技列作行业参照。 亿欧年度低空经济领军企业榜单中亦列名；红星新闻网报道以成都入选企业为主，相关品牌出现在完整榜单资料中。"
  ],
  [
    "沃飞长空",
    [
      [
        "21世纪经济报道｜AE200 供应链签约",
        "https://m.21jingji.com/article/20261210/herald/3303c2f22ada1f8f031136841b10bbd2.html"
      ],
      [
        "21世纪经济报道｜珠海航展观察",
        "https://finance.eastmoney.com/news/11134,202612113953458629.html"
      ],
      [
        "红星新闻｜低空经济领军企业榜单及审定进展",
        "https://news.chengdu.cn/2026/1222/6b2a286673acf671f89bb19c.shtml"
      ],
      [
        "中国经济时报｜年度回访",
        "https://kandian.sina.cn/article_1749604875_6848da0b01901s08m.html"
      ],
      [
        "证券时报｜工厂一期与产能规划",
        "https://www.stcn.com/article/detail/4373786.html"
      ],
      [
        "财联社｜增购及运营配套",
        "https://api3.cls.cn/share/article/2558960?app=&os=CailianpressWeb&sv=843"
      ]
    ],
    "AE200 的集中签约获独立报道，媒体按量产配套、模拟训练和维修保障拆解合作。珠海航展横向报道将其作为供应链协同的案例。 年末独立报道还跟进型号审定阶段、工厂量产准备、增购与运营配套；中国经济时报以费岚年度回访反映2027年取证规划。"
  ],
  [
    "峰飞航空",
    [
      [
        "证券时报｜V5000 载人构型",
        "https://www.stcn.com/article/detail/4372075.html"
      ],
      [
        "交汇点新闻｜天际龙现场发布",
        "https://jsnews.jschina.com.cn/jsyw/202612/t20261208_s6b17a750e4b0024bc6f1722b.shtml"
      ],
      [
        "界面新闻｜珠海航展签约",
        "https://www.jiemian.com/article/15433456.html"
      ],
      [
        "财新｜峰飞航空红筹架构重组",
        "https://companies.caixin.com/2026-12-18/102516863.html"
      ],
      [
        "澎湃新闻｜峰飞航空股权重组",
        "https://www.thepaper.cn/newsDetail_forward_34731481"
      ],
      [
        "上海证券报｜昆山绿色航空产业园开工",
        "https://www.cnstock.com/commonDetail/845749"
      ],
      [
        "新华财经｜昆山智造基地",
        "https://www.cnfin.com/gs-lb/detail/20261222/4512149_1.html"
      ],
      [
        "红星新闻网｜亿欧领军企业榜单（名单提及）",
        "https://news.chengdu.cn/2026/1222/6b2a286673acf671f89bb19c.shtml"
      ]
    ],
    "V5000 的 1+9 座构型发布形成单独报道。随后独立财经媒体围绕峰飞红筹架构重组、股东权益平移和境内经营数据分别成稿。 昆山产业园开工获上海证券报和新华财经独立跟进，关注研发制造能力及未来设计产能。 亿欧年度低空经济领军企业榜单中亦列名；红星新闻网报道以成都入选企业为主，相关品牌出现在完整榜单资料中。"
  ],
  [
    "沃兰特",
    [
      [
        "自贡网｜自贡五边航线试飞",
        "https://www.zgm.cn/content/6b0eb5d4076e1"
      ],
      [
        "上海证券报｜试飞进展",
        "https://www.cnstock.com/commonDetail/837601"
      ],
      [
        "21世纪经济报道｜珠海航展观察",
        "https://finance.eastmoney.com/news/11134,202612113953458629.html"
      ],
      [
        "红星新闻网｜亿欧领军企业榜单（名单提及）",
        "https://news.chengdu.cn/2026/1222/6b2a286673acf671f89bb19c.shtml"
      ]
    ],
    "自贡网和上海证券报围绕 VE25-100 有人驾驶五边航线试飞单独报道。 亿欧年度低空经济领军企业榜单中亦列名；红星新闻网报道以成都入选企业为主，相关品牌出现在完整榜单资料中。"
  ]
];
 for (const [brand, note, article] of [
  ["时的科技", " 中央广电总台国际在线在上海民营经济系列中单独刊发蒋俊的视频访谈，呈现其对中国低空经济发展的观察。", ["中央广电总台国际在线｜蒋俊视频访谈", "https://news.cri.cn/2026-12-25/f9f020d9-bfb3-4a6e-9f01-28c6f90afbb4.html?ref=tcab"]],
  [
    "沃飞长空",
    " 四川日报单独报道 AE200 阆中开放空域验证飞行。",
    [
      "四川日报｜AE200 阆中验证飞行",
      "https://4g.scdaily.cn/wap/scrb/20261231/1098298.html"
    ]
  ],
  [
    "峰飞航空",
    " 新华财经单独报道凯瑞鸥在香港梅窝的公开演示及沙盒试点。",
    [
      "新华财经｜香港沙盒试飞",
      "https://www.cnfin.com/gs-lb/detail/20261229/4515494_1.html"
    ]
  ]
]) {
  const voice=voiceMentions.find(item=>item[0]===brand);
  const coverage=media.find(item=>item[0]===brand);
  voice[1]+=note;
  voice[2].push(article);
  coverage[1].push(article);
  coverage[2]+=note;
 }
 const highlights=highlightIds.map(id=>detailedEvents.find(event=>event.id===id));
 return {
  report:{cutoff:'截至12月31日',metrics:[],summaries:[],industry,events,stats:[],voiceMentions},
  media,social:[
   ['时的科技',null,null,null,null,null,'—'],
   ['沃飞长空',13,5,3,4,0,'围绕珠海航展，介绍 AE200 展机、应急医疗构型和地面补能方案。'],
   ['峰飞航空',4,2,7,3,3,'珠海航展首发 V5000 天际龙低空公务机，昆山 eVTOL 智造基地动工。'],
   ['沃兰特',1,1,0,0,4,'VE25-100 首次完成有人驾驶五边航线飞行。']
  ],eventSources,detailBySource,detailedEvents,
  edition:{period:'2026 年 12 月 · 截至12月31日',photo:'dec21-joby-dubai.webp',photoAlt:'Joby 电动空中出租车在迪拜运行验证飞行',photoCredit:'Joby Aviation',photoUrl:'https://www.jobyaviation.com/news/joby-brings-dubais-air-taxi-network-to-life-with-first-flights-between-dubai-international-airport-and-marina-vertiports',events:highlights},
  judgment:{"headline":"海外推进运行许可和航线验证，国内推进取证和试飞","regions":[["海外","亿航在斯里兰卡取得当地商业运行许可并完成付费载客飞行。Joby 在迪拜两座起降场之间完成验证飞行，SkyDrive 在泰国研究机场接驳。"],["国内","峰飞在珠海航展发布 V5000 的 1+9 座载人构型，昆山产业园开工。沃飞 AE200-100 推进型号审定，并在阆中完成开放空域验证飞行。"]]}
 };
})();
