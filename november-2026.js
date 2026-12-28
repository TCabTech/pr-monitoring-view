'use strict';

const november2026 = (() => {
 const links = {
  easa:'https://www.easa.europa.eu/en/document-library/product-certification-consultations/special-condition-vtol',
  thailand:'https://www.caat.or.th/caat-media/221899/',
  australia:'https://www.casa.gov.au/about-us/news-media-releases-and-speeches/review-draft-guidance-powered-lift-aircraft-certification',
  dubai:'https://www.rta.ae/wps/portal/rta/ae/home/news-and-media/all-news/NewsDetails/completion-of-the-dubai-marina-vertiport-with-a-gcaa-certification',
  shenzhen:'https://www.sz.gov.cn/cn/xxgk/zfxxgj/zwdt/content/post_13053144.html',
  batteryLab:'https://www.catl.com/news/10367.html',
  caac:'https://www.caac.gov.cn/PHONE/HDJL/YJZJ/202611/t20261113_232065.html',
  dalian:'https://dikongjie.com/11522.html',
  chengdu:'https://news.ifeng.com/c/8yK7i853SYW',
  orlando:'https://fdot.gov/info/co/news/2026/11042026/',
  joby:'https://www.jobyaviation.com/news/joby-reports-third-quarter-2026-financial-results',
  archer:'https://investors.archer.com/news/news-details/2026/Archer-Announces-Q3-2026-Results-Receives-FAA-Market-Survey-Certificate-Unlocking-LA-Operations-and-Boeing-Deal-Close-Imminent/default.aspx',
  jobyLetter:'https://www.sec.gov/Archives/edgar/data/1819848/000181984826000531/joby-8kx20261104xexx99_2.htm',
  archerLetter:'https://www.sec.gov/Archives/edgar/data/1824502/000182450226000087/archerlettertoshareholde.htm',
  archerCall:'https://s206.q4cdn.com/823642595/files/doc_financials/2026/q3/Transcript_ACHR_Q32026.pdf',
  marketSurveyRule:'https://www.ecfr.gov/current/title-14/chapter-I/subchapter-C/part-21/subpart-H/section-21.195',
  betaMarketSurvey:'https://www.faa.gov/newsroom/trumps-transportation-secretary-sean-p-duffy-announces-first-ever-special-airworthiness',
  betaRelease:'https://investors.beta.team/news-events/press-releases/detail/121/beta-becomes-first-company-to-secure-landmark-faa-authorization-to-conduct-flight-operations-with-prospective-customers-in-electric-vtol-aircraft',
  betaEarnings:'https://www.sec.gov/Archives/edgar/data/1784570/000162828026069120/q32026earningsrelease.htm',
  f1:'https://www.investors.archer.com/news/news-details/2026/Archer-Partners-with-Formula-1/default.aspx',
  skydrive:'https://skydrive.co.jp/en/news/73279/',
  ascendance:'https://www.ainonline.com/aviation-news/futureflight/2026-11-20/ascendance-rolls-out-atea-hybrid-electric-vtol-aircraft',
  vertical:'https://vertical-aerospace.com/wp-content/uploads/2026/11/20261120-Powertrain-Centre-Press-Release_v2.pdf',
  selangor:'https://mediaselangor.com/en/2026/11/407641',
  aerofugia:'https://cbgc.scol.com.cn/news/8114157',
  ae200:'https://zhikeji.pconline.com.cn/article/1675198',
  formation:'https://www.autoflight.com/en/news/autoflight-completes-worlds-first-5-evtol-mixed-fleet-formation-flight/',
  zeroCarbon:'https://www.chinanews.com/sh/2026/11-21/10735870.shtml',
  volant:'https://sc.people.com.cn/n2/2026/1112/c345167-41749007.html',
  fire:'https://www.ehang.com/cn/news/1413.html',
  ehangApec:'https://www.iicnet.cn/article/11267',
  rescue:'https://www.ehang.com/cn/news/1415.html',
  sriLanka:'https://www.ehang.com/cn/news/1417.html',
  yamanashi:'https://masc-jp.com/secretariat/news/8587/',
  blue:'https://www.catl.com/news/10349.html',
  eivto:'https://www.catl.com/news/10368.html',
  vertax:'https://www.cnstock.com/commonDetail/825927',
  aridge:'https://finance.eastmoney.com/a/202611103927292697.html',
  aridgeExpoPhoto:'https://www.thepaper.cn/newsDetail_forward_34412497',
  aridgeExpoOriginal:'https://mp.weixin.qq.com/s/RPAmORbaXdqfbLwDDr4isg',
  aridgeTransitionOriginal:'https://mp.weixin.qq.com/s/KocnY3diLFzOD42pOCrR5g',
  aridgeTransition:'https://www.chinanews.com/gn/2026/11-22/10736018.shtml',
 };

 const industry = [
  ['11.05','国际','监管标准','<strong>欧洲航空安全局（EASA）</strong>发布第五批 VTOL 适航符合性方法最终版，涉及结构载荷、鸟撞后飞行能力、应急着陆及电传飞控。','欧洲航空安全局',links.easa],
  ['11.09','国际','监管准备','<strong>泰国民航局</strong>公布先进空中交通监管准备工作，涉及航空器安全、运行管理及配套基础设施。','泰国民航局',links.thailand],
  ['11.17','国际','监管标准','<strong>澳大利亚民航安全局</strong>就动力升力航空器型号合格审定指南征求意见，提出基于性能的审定路径。','澳大利亚民航安全局',links.australia],
  ['11.18','国际','基础设施','<strong>迪拜 Marina 垂直起降场完工并获阿联酋民航总局（GCAA）认证</strong>，为迪拜空中出租车网络第二个完工获证站点。','迪拜道路与交通管理局',links.dubai],
  ['11.13','国内','中央政策','中国民航局公开征集<strong>民航规章立改废建议</strong>，涵盖低空、适航、通航、机场及空管。','中国民航局',links.caac],
  ['11.03','国内','地方政策','深圳发布<strong>低空飞行临时管控</strong>通告，分阶段覆盖福田、南山及全市区域（不含深汕特别合作区）。','深圳市人民政府',links.shenzhen],
  ['11.16','国内','地方政策','大连市发改委公告<strong>废止《大连市推动低空经济高质量发展若干政策措施》</strong>，原措施涉及技术改造、场景及基础设施等扶持。','公告原件图文',links.dalian],
  ['11.24','国内','地方政策','成都发布<strong>航空航天产业建圈强链重点举措</strong>，覆盖低空等四个领域，提出到 2029 年航空航天产业规模突破 <strong>2,800 亿元</strong>。','红星新闻',links.chengdu],
  ['11.11','国内','供应链','中国民航大学与宁德时代签约<strong>共建航空电池适航技术创新联合实验室</strong>，开展安全测试、适航标准及符合性验证方法研究，覆盖纯电和混合动力系统。','宁德时代',links.batteryLab]
 ];

 const events = {
  Joby:[
   ['11.04','试飞进展','Joby 与佛罗里达州交通部门及奥兰多国际机场完成验证飞行，<strong>首次使用奥兰多国际机场专用垂直起降区</strong>。','佛罗里达州交通部',links.orlando],
   ['11.04','资本与经营','<strong>Joby 发布 2026 年第三季度财报</strong>，营收 5,510 万美元，净亏损 2.118 亿美元，并更新 Blade 业务、FAA 审定和航空器生产进展。','Joby Aviation',links.joby]
  ],
  Archer:[
   ['11.09','适航与技术','Archer 披露 <strong>Midnight 的常规起降（CTOL）构型获 FAA 市场调研特别适航证</strong>，将用于在洛杉矶开展有人驾驶市场调研飞行。','Archer Aviation',links.archer],
   ['11.09','资本与经营','<strong>Archer 发布 2026 年第三季度财报</strong>，营收 510 万美元，净亏损 2.746 亿美元，并更新 Midnight 型号审定及波音资产收购进度。','Archer Aviation',links.archer],
   ['11.12','品牌传播','Archer 与 <strong>Formula 1</strong> 公布多年合作，将在部分大奖赛开展品牌活动，并探索赛事接驳服务。','Archer Aviation',links.f1]
  ],
  BETA:[
   ['11.03','资本与经营','<strong>BETA Technologies 发布 2026 年第三季度财报</strong>，营收 1,770 万美元，同比增长 98%，净亏损 1.191 亿美元，并上调全年营收指引。','BETA Technologies 财报公告',links.betaEarnings]
  ],
  Vertical:[['11.23','适航与技术','英国布里斯托尔<strong>新动力中心完工</strong>，将承担动力系统集成、电池测试与生产，服务适航试验机和早期量产。','Vertical Aerospace',links.vertical]],
  SkyDrive:[['11.17','海外进展','与<strong>澳大利亚黄金海岸市</strong>签署谅解备忘录，研究起降场选址、示范飞行与本地运行条件，目标于 2028 年启动商业服务。','SkyDrive',links.skydrive]],
  Ascendance:[['11.19','适航与技术','在法国图卢兹发布首架<strong>全尺寸 ATEA 混合动力垂直起降样机</strong>，展示与自研 Sterna 系统的整机集成。','Aviation International News',links.ascendance]],
  '时的科技':[
   ['11.09','品牌传播','时的科技参与 <strong>UniKL MIAT 和 JobGiga</strong> 联办的航空职业交流，与学生探讨航空行业机会和职业发展。',''],
   ['11.23','品牌传播','时的科技以云顶高原、梳邦机场、吉隆坡国际机场和马六甲为例，展示 <strong>E20 在马来西亚的潜在机场接驳和文旅出行场景</strong>。','']
  ],
  '沃飞长空':[
   ['11.03','品牌传播','CEO 兼首席科学家郭亮获<strong>四川省杰出青年科学技术创新奖</strong>。','川观新闻',links.aerofugia],
   ['11.05–11.10','品牌传播','<strong>AE200 系列亮相第九届进博会中国馆</strong>，展示倾转旋翼 eVTOL 的产品构型。','太平洋科技',links.ae200],
   ['11.18','品牌传播','沃飞长空参与<strong>清华大学产教融合交流</strong>，围绕航空行业实践和人才培养展开讨论。','']
  ],
  '峰飞航空':[
   ['11.01','试飞进展','峰飞在昆山完成<strong>跨吨级、跨机型的五机自主编队演示</strong>，由 1 架 5 吨级和 4 架 2 吨级航空器组成，涵盖三种机型。编队飞行<strong>47 分钟、超过 133 公里</strong>。','峰飞航空',links.formation],
   ['11.21','品牌传播','峰飞以<strong>《联手宁德时代，点亮零碳未来》</strong>为主题，介绍在宁德举行的全国大学生零碳科技创新大赛总决赛。','中新网',links.zeroCarbon]
  ],
  '沃兰特':[['11.12','品牌传播','<strong>沃兰特自贡研发团队</strong>介绍了天行 VE25-100 的研制工作。','人民网四川频道',links.volant]],
  '亿航智能':[
   ['11.03–11.05','品牌传播','<strong>EH216-S</strong>亮相巴塞罗那全球智慧城市大会，展示城市空中交通应用。',''],
   ['11.04','适航与技术','亿航发布<strong>EH216-EK 大载重消防 eVTOL</strong>，首批航空器在浙江文成完成组装下线，并开展现场消防演示。','亿航智能',links.fire],
   ['11.06','订单与合作','亿航披露与<strong>环天国际救援</strong>签署框架协议，探索 eVTOL、直升机与地面医疗资源协同。','亿航智能',links.rescue],
   ['11.11','试飞进展','<strong>EH216-S</strong>在斯里兰卡科伦坡港口城完成当地首次载人演示飞行。','亿航智能',links.sriLanka],
   ['11.17–11.18','品牌传播','亿航团队参加深圳<strong>APEC 工商领导人峰会</strong>，与亚太政商界代表交流低空科技创新与合作。','亿航智能参会报道',links.ehangApec],
   ['11.20','试飞进展','<strong>EH216-S</strong>在日本山梨县完成载人与空载演示，载人飞行约 380 米，空载飞行约 1,800 米。','日本一般社团法人 MASC',links.yamanashi]
  ],
  '蓝色向量':[['11.02','订单与合作','宁德时代宣布与蓝色向量合作，将为 <strong>SKYLA V30</strong>定制航空动力电池，并担任独家电池合作伙伴。','宁德时代',links.blue]],
  '亿维特':[['11.12','订单与合作','亿维特与宁德时代达成<strong>独家航空动力电池合作</strong>，覆盖载人及载物 eVTOL。','宁德时代',links.eivto]],
  '御风未来':[['11.05–11.10','品牌传播','<strong>M1 载人 eVTOL 真机</strong>亮相进博会，展示航空器构型与低空出行场景。','上海证券报·中国证券网',links.vertax]],
  '小鹏汇天':[['11.05–11.10','品牌传播','<strong>「陆地航母」</strong>亮相进博会，展示分体式飞行汽车方案。','华夏时报',links.aridge],
   ['11.22','试飞进展','小鹏汇天披露<strong>A868 完成全倾转过渡试飞</strong>，样机由垂直起降状态转换至高速平飞。','中国新闻网',links.aridgeTransition]]
 };

 const media = [
  ['时的科技',[
   ['36氪','https://www.36kr.com/p/4087446248831617'],
   ['东方日报','https://www.orientaldaily.com.my/news/central/2026/11/18/863890'],
   ['Media Selangor',links.selangor],
   ['星洲日报','https://pocketimes.sinchew.com.my/news/20261109/pocketimes/8050446']
  ],'东方日报和 Media Selangor 报道雪兰莪州行政议员介绍与时的科技的合作，聚焦 E20 商业化探索和东南亚业务布局。'],
  ['沃飞长空',[
   ['36氪','https://www.36kr.com/p/4087446248831617'],
   ['川观新闻',links.aerofugia],
   ['华夏时报','https://news.sohu.com/a/1101259437_122438197'],
   ['科学网','https://news.sciencenet.cn/htmlnews/2026/11/575359.shtm']
  ],'川观新闻报道郭亮获四川省杰出青年科学技术创新奖，并介绍 AE200 研发和试飞进展。进博会低空专题报道提及沃飞长空参展。'],
  ['峰飞航空',[
   ['36氪','https://www.36kr.com/p/4087446248831617'],
   ['央视网（11.09）','https://5g.cctv.com/2026/11/09/ARTI8oZ5DbFIIRqLh5KxXAOh261109.shtml'],
   ['中国证券报','https://www.cs.com.cn/ssgs/01/2026/11/04/detail_2026110410049804.html'],
   ['中国交通报','https://www.zgjtb.com/m/2026-11/06/content_543850.html'],
   ['Aviation International News','https://www.ainonline.com/aviation-news/futureflight/2026-11-05/five-evtol-formation-flight-autoflight'],
   ['新浪财经（11.20，谢嘉发言）','https://finance.sina.com.cn/jjxw/2026-11-20/doc-inizkyww7116448.shtml'],
   ['中国经营网','http://www.cb.com.cn/index/show/jr/cv/cv135278482418'],
   ['上海证券报（东方财富转载）','https://finance.eastmoney.com/a/202611043921923029.html'],
   ['新浪科技','https://finance.sina.com.cn/tech/shenji/2026-11-05/doc-inixsezu8876804.shtml']
  ],'央视网、财经媒体和航空专业媒体报道昆山五机编队，关注多机型、跨吨级协同飞行。另有报道聚焦峰飞航空谢嘉谈大型 eVTOL 和全球化布局。'],
  ['沃兰特',[
   ['36氪','https://www.36kr.com/p/4087446248831617'],
   ['人民网四川频道',links.volant]
  ],'人物报道聚焦天行 VE25-100 和沃兰特自贡研发团队。']
 ];

 const social = [
  ['时的科技',0,4,4,4,null,'E20 马来西亚展示回顾、UniKL MIAT 航空职业交流、E20 区域出行场景。'],
  ['沃飞长空',5,5,null,4,null,'四川省科技奖、AE200 亮相进博会、《飞行试验室》科普、清华产教融合。'],
  ['峰飞航空',2,1,2,2,null,'五机编队及斯坦福校友参访、零碳科技活动、宁德时代在 APEC 讨论亚太 eVTOL 出行潜力。'],
  ['沃兰特',0,0,null,0,null,'—']
 ];

 const judgment = {
  headline:'海外推进适航与运营准备，国内补齐低空飞行保障',
  regions:[
   ['海外','欧洲和澳大利亚继续明确适航验证要求。迪拜 Marina 起降场获设施认证，SkyDrive 在韩国推进运营、维修和培训准备，在日本推进零部件量产合作。'],
   ['国内','低空气象与通信部署细化到起降场、公共航路和重点区域。整机方面，小鹏汇天验证全倾转过渡，亿航发布消防机型，易飞智造完成 EF7 首架机总装。']
  ]
 };

 const reviewedHighlights = [
  {
   id:'nov-easa', scope:'国际', category:'监管标准', date:'11.05', region:'欧洲', topic:'适航标准',
   title:'EASA 发布第五批 VTOL 适航符合性方法最终版',
   summary:'更新结构载荷、应急着陆、电传飞控和鸟撞后飞行能力等验证要求。',
   details:[
    '欧洲航空安全局（EASA）此前以 VTOL 专用条件（SC-VTOL）规定这类航空器的安全目标。符合性方法（MoC）进一步说明，制造商可以用哪些分析、试验和验证材料来证明设计满足这些目标。',
    '第五批文件初稿于 2025 年 7 月至 10 月公开征求意见。EASA 于 2026 年 11 月 5 日发布 Issue 2 最终版，并公布意见回应文件。这一批的方法涉及结构载荷、鸟撞后保持飞行的能力、应急着陆及电传飞控系统等项目。'
   ],
   sources:[['欧洲航空安全局','监管文件',links.easa]],
  },
  {
   id:'nov-archer', scope:'Archer', category:'适航与技术', date:'11.09', region:'美国', topic:'适航进展',
   title:'Archer 披露 Midnight 获 FAA 市场调研特别适航证',
   summary:'许可范围限于 Midnight 的常规起降（CTOL）构型。Archer 当时计划在 2026 年底前完成有人驾驶过渡飞行。',
   details:[
    'FAA 的市场调研特别适航证属于实验类许可。按美国联邦航空规章，这类许可可用于市场调研、销售演示或客户机组训练，实际可执行的活动以证书和运行限制为准。Archer 于 11 月 9 日披露获证，并在财报电话会上确认，本次许可仅适用于 Midnight 的常规起降（CTOL）构型，即像固定翼飞机一样在跑道上滑跑起降。',
    'Midnight 当时仍在进行有人驾驶过渡飞行试验，也就是由旋翼支撑的垂直起飞或悬停，转入依靠机翼提供升力的前飞。公司目标是在 2026 年底前完成这一里程碑。据管理层披露，垂直起降构型对应一项单独的市场调研许可申请，须有该构型的飞行数据作为依据。',
    '在此之前，BETA Technologies 的 ALIA 固定翼构型已取得同类授权。FAA 于 10 月 21 日进一步宣布向 BETA 的 ALIA A250 颁发首张面向电动垂直起降航空器的市场调研特别适航证。这一案例对应垂直起降构型，Archer 此次取得的许可对应常规起降构型。'
   ],
   sources:[['Archer Aviation 第三季度财报电话会','公司原始披露',links.archerCall],['Archer Aviation 股东信','SEC 披露',links.archerLetter],['美国联邦航空规章 § 21.195','法规原文',links.marketSurveyRule],['FAA 关于 BETA A250 的公告','监管公告',links.betaMarketSurvey],['BETA Technologies','企业公告',links.betaRelease]],
  },
  {
   id:'nov-dubai', scope:'国际', category:'基础设施', date:'11.18', region:'阿联酋', topic:'基础设施',
   title:'迪拜 Marina 垂直起降场完工并获 GCAA 认证',
   summary:'迪拜空中出租车网络已有两个完工获证站点。Marina 站设计年吞吐量最高 8.4 万人次。',
   details:[
    '迪拜道路与交通管理局与 Skyports 宣布，Marina 站完工并通过阿联酋民航总局（GCAA）的商业 eVTOL 起降场认证。它是继迪拜国际机场站之后，迪拜空中出租车网络第二个完工获证的站点。',
    '站点位于迪拜美国大学附近，可步行接驳地铁。场内设有高架起降区、充电设施和旅客航站空间，设计年容量约 2.1 万次降落，旅客吞吐量最高 8.4 万人次。',
    '迪拜市中心与朱美拉棕榈岛两站仍在开发，Joby 拟运营该网络。此次进展落在地面设施，航空器和商业运营还各有相应准备与审批环节。'
   ],
   sources:[['迪拜道路与交通管理局','官方公告',links.dubai]],
  },
  {
   id:'nov-battery-lab', scope:'国内', category:'供应链', date:'11.11', region:'中国', topic:'供应链',
   title:'中国民航大学与宁德时代签约共建航空电池适航实验室',
   summary:'联合开展航空电池安全测试、适航标准和符合性验证方法研究，覆盖纯电及混合动力系统。',
   details:[
    '中国民航大学与宁德时代于 11 月 11 日在福建宁德签约，拟共建航空电池适航技术创新联合实验室。研究范围包括航空纯电、混合动力能源系统及相应低空应用场景。',
    '双方将搭建测试验证平台，研究航空电池安全测试与符合性验证方法，并联合参与相关民航技术标准和团体标准的编制、修订。合作也包括电动航空方向的校企课程和人才培养。'
   ],
   sources:[['宁德时代','企业公告',links.batteryLab]],
  },
  {
   id:'nov-formation', scope:'峰飞航空', category:'试飞进展', date:'11.01', region:'中国', topic:'试飞进展',
   title:'峰飞完成跨吨级、跨机型的五机自主编队演示',
   summary:'1 架 5 吨级与 4 架 2 吨级航空器参与昆山演示，编队飞行 47 分钟、超过 133 公里。',
   details:[
    '峰飞在昆山于 10 月 31 日和 11 月 1 日进行编队演示。一架 5 吨级 V5000 天际龙领飞，四架 2 吨级航空器参与，包含 V2000CG 货运型及 V2000CGF 消防型。',
    '五机编队自主飞行 47 分钟，领飞机飞行超过 133 公里。不同吨级和任务构型对速度、航迹与机间间隔的要求有差异，这次演示把这些约束放在一次协同飞行中验证。'
   ],
   sources:[['峰飞航空','企业公告',links.formation],['中国交通报','航空交通媒体','https://www.zgjtb.com/m/2026-11/06/content_543850.html']],
  },
  {
   id:'nov-ehang-fire', scope:'亿航智能', category:'适航与技术', date:'11.04', region:'中国', topic:'新机型发布',
   title:'亿航发布 EH216-EK 消防 eVTOL，首批在浙江文成下线',
   summary:'新机型面向森林草原初期火情、工业园和仓储物流等场景，配备独立电控抛投系统。',
   details:[
    '亿航在浙江文成发布 EH216-EK 大载重无人驾驶消防 eVTOL，并完成现场消防演示。该机沿用 EH216 系列的多旋翼平台，配备多通道独立电控抛投系统，面向森林草原初期火情、工业园区和仓储等场景。',
    '首批 EH216-EK 在文成新质智造中心完成组装下线。该基地规划覆盖组装、测试交付与维修服务，首批航空器将用于推进后续产品验证、应用开发和业务合作。'
   ],
   sources:[['亿航智能','企业公告',links.fire],['温州日报','媒体报道','https://news.66wz.com/system/2026/11/05/105866999.shtml']],
  },
  {
   id:'nov-aridge-a868-transition', scope:'小鹏汇天', category:'试飞进展', date:'11.22', region:'中国', topic:'试飞进展',
   title:'小鹏汇天 A868 完成全倾转过渡试飞',
   summary:'全尺寸样机由垂直起降状态转换至高速平飞，完成全倾转构型的关键飞行验证。',
   details:[
    '小鹏汇天于 11 月 22 日公布，A868 全尺寸样机近日成功完成倾转过渡试飞，从垂直起降状态完整转换至高速平飞。该机于 2025 年 11 月完成首次起降试飞，此次验证把试飞范围推进到了两种飞行状态之间的转换。',
    'A868 采用全倾转构型，全部旋翼均可转动，分别为垂直起降和水平飞行提供所需动力。过渡阶段需要倾转机构与飞控协同工作，以维持航空器姿态和升力。',
    'A868 面向多人、中长途商务出行，与面向个人飞行体验的分体式「陆地航母」对应不同应用场景。本次试飞验证的是倾转过渡，试验性质处于型号研制阶段。'
   ],
   sources:[['中国新闻网','媒体报道',links.aridgeTransition],['汇天飞行汽车','微信原文',links.aridgeTransitionOriginal],['科技日报','媒体报道','https://www.ncsti.gov.cn/kjdt/kjrd/qtrd_kjrd/202611/t20261124_265185.html']]
  }
 ];

 const earnings = [
  {
   id:'nov-beta-q3', scope:'BETA', category:'资本与经营', date:'11.03', region:'美国', topic:'第三季度财报',
   title:'BETA Technologies 发布 2026 年第三季度财报',
   summary:'三季度营收 1,770 万美元，同比增长 98%，净亏损 1.191 亿美元。公司上调全年营收指引至 5,200 万至 5,700 万美元。',
   details:[
    'BETA 于 11 月 3 日发布三季度业绩，营收 1,770 万美元，创季度新高。其中产品收入 520 万美元，服务收入 1,250 万美元。季度净亏损 1.191 亿美元，经调整 EBITDA 亏损 9,740 万美元，期末现金及现金等价物约 13.43 亿美元。',
    'BETA 更新了 ALIA A250 的适航与运营进展。该机 10 月获得 FAA 市场调研特别适航证，可在型号审定完成前按许可开展搭载潜在客户的演示飞行。BETA 机队累计飞行超过 25 万海里，已启动其参与的 7 项 eIPP 试点中的 6 项。',
    '企业披露商用飞机在手订单金额超过 40 亿美元，涵盖 1,040 架确认订单及选择权订单。全年营收指引上调至 5,200 万至 5,700 万美元。'
   ],
   sources:[['BETA Technologies 财报公告','SEC 披露',links.betaEarnings]]
  },
  {
   id:'nov-joby-q3', scope:'Joby', category:'资本与经营', date:'11.04', region:'美国', topic:'第三季度财报',
   title:'Joby 发布 2026 年第三季度财报',
   summary:'三季度营收 5,510 万美元，净亏损 2.118 亿美元。公司上调全年营收指引，并报告 17 架航空器在产。',
   details:[
    'Joby 于 11 月 4 日公布截至 9 月 30 日的三季度业绩。营收为 5,510 万美元，主要来自 Blade 业务。季度净亏损为 2.118 亿美元，期末现金、现金等价物及可交易证券投资约 22 亿美元。全年营收指引由公司上调至 1.35 亿至 1.4 亿美元。',
    'Blade 三季度运送超过 4.4 万名乘客，创下该业务季度新高。纽约机场接驳服务乘客量同比增长 61%。这部分业务已有实际客运收入，Joby 自研电动空中出租车仍处于适航与试点阶段。',
    '公司披露已有 17 架航空器在产，并完成机身、螺旋桨桨毂、尾翼和倾转作动器等多项可计入 FAA 型号审定的测试。公司预计 2027 年上半年开展 FAA 飞行员培训及 Joby 自身相关飞行测试，为型号检查授权（TIA）飞行测试做准备。'
   ],
   sources:[['Joby Aviation 财报公告','公司原始披露',links.joby],['Joby Aviation 股东信','SEC 披露',links.jobyLetter]]
  },
  {
   id:'nov-archer-q3', scope:'Archer', category:'资本与经营', date:'11.09', region:'美国', topic:'第三季度财报',
   title:'Archer 发布 2026 年第三季度财报',
   summary:'三季度营收 510 万美元，净亏损 2.746 亿美元。公司同步更新 Midnight 的适航试验和波音资产收购。',
   details:[
    'Archer 于 11 月 9 日公布截至 9 月 30 日的三季度业绩。营收 510 万美元，净亏损 2.746 亿美元，调整后 EBITDA 亏损 1.785 亿美元。期末现金、现金等价物及短期投资约 13.54 亿美元。',
    'Midnight 处于 FAA 型号合格审定的第四阶段，即按已商定的符合性方法和试验计划开展验证。公司在财报中披露常规起降构型获得市场调研特别适航证，并将年底前完成有人驾驶过渡飞行列为目标。',
    '公司同时更新拟从波音收购 Wisk、Insitu 和 SkyGrid 的进度。披露时交割仍待完成。管理层将 Wisk 和 SkyGrid 的相关能力与空中出租车的研发、商业化和规模化联系起来。'
   ],
   sources:[['Archer Aviation 财报公告','公司原始披露',links.archer],['Archer Aviation 股东信','SEC 披露',links.archerLetter],['Archer Aviation 财报电话会','公司原始披露',links.archerCall]]
  }
 ];

 const otherDetails = [
  {"id":"nov-zero-boundary-funding","scope":"零界航空","category":"资本与经营","date":"11.10","region":"中国","topic":"融资","title":"零界航空完成千万元天使轮融资","summary":"上海互翔独家投资，资金主要用于验证基地建设、运行体系和主机厂合作。","details":["安徽天泽零界航空完成千万元天使轮融资，由上海互翔投资管理有限公司独家投资。资金主要用于推进验证基地建设和运营、完善运行体系、拓展主机厂合作，并建设数字化平台和专业团队。","零界航空提供 eVTOL 交易与运力服务，通过融资租赁对接整机厂、金融机构和使用方，并推动航空器在高时效物流等场景运行。此前，零界航空于 9 月与峰飞航空及皖江金租达成 30 架凯瑞鸥货运 eVTOL 的采购及融资租赁合作。"],"funding":[["2026 年 11 月 10 日","天使轮","千万元","上海互翔投资管理有限公司（独家）","https://www.36kr.com/p/4063336242549893"]],"sources":[["36氪","首发报道","https://www.36kr.com/p/4063336242549893"]]},
  {
   id:'nov-ascendance', scope:'Ascendance', category:'适航与技术', date:'11.19', region:'法国', topic:'样机发布',
   title:'Ascendance 发布全尺寸 ATEA 混合动力垂直起降样机',
   summary:'首架全尺寸样机在图卢兹亮相，展示 ATEA 与 Sterna 混合动力系统的整机集成。',
   details:[
    '法国 Ascendance 于 11 月 19 日在图卢兹展示首架全尺寸 ATEA。其自研 Sterna 混合动力系统把机载发电、储能和电力管理整合在一起，企业希望让这套系统也能用于其他航空器。',
    '发布时，首架全尺寸样机已开始地面测试。公司接下来拟申请 EASA 试飞许可，取得许可后再开展有人飞行测试。Sterna 的生产扩充计划从 2027 年推进，既支持 ATEA 项目，也面向潜在产业伙伴。'
   ],
   sources:[['Ascendance','企业公告','https://www.ascendance-ft.com/resources/news/ascendance-joins-choose-france-2026'],['Aviation International News','航空媒体报道',links.ascendance]],
  },
  {
   id:'nov-aridge-expo', scope:'小鹏汇天', category:'品牌传播', date:'11.05–11.10', region:'中国', topic:'展会展示',
   title:'小鹏汇天「陆地航母」亮相第九届进博会',
   summary:'分体式飞行汽车在中国馆展出，展示陆行体与独立双座飞行器的组合方案。',
   details:[
    '小鹏汇天在第九届进博会中国馆展示分体式「陆地航母」。产品由可在地面行驶的陆行体和一架独立双座飞行器组成，飞行器可收纳于车内并通过车载机构分离和结合。',
    '这次展示聚焦个人飞行体验，面向公众呈现从地面行驶到飞行的使用流程。'
   ],
   sources:[['华夏时报','媒体报道',links.aridge],['澎湃新闻','展会现场图片',links.aridgeExpoPhoto],['微信链接','',links.aridgeExpoOriginal]]
  },
  {
   id:'nov-ehang-apec', scope:'亿航智能', category:'品牌传播', date:'11.17–11.18', region:'中国', topic:'国际产业交流',
   title:'亿航智能参加深圳 APEC 工商领导人峰会',
   summary:'亿航团队与亚太政商界代表交流低空科技合作，EH216-S 出现在峰会主宣传片中。',
   details:[
    '2026 年 APEC 工商领导人峰会于 11 月 17 日至 18 日在深圳前海国际会议中心举行。亿航智能中国区总经理李晓娜率队参会，与亚太政商界代表交流低空科技发展与跨区域合作。',
    '亿航 EH216-S 载人 eVTOL 出现在峰会主宣传片中。峰会的粤港澳大湾区专题研讨也以亿航为案例，讨论低空交通在文旅与出行场景中的应用。'
   ],
   sources:[['亿航智能参会报道','活动报道',links.ehangApec]]
  }
 ];

 const monthEndDetails = [
 {
  "id": "nov-caam-lae-consultation",
  "scope": "国际",
  "date": "11.24",
  "category": "监管标准",
  "region": "马来西亚",
  "title": "马来西亚民航局公布低空经济框架公众咨询报告",
  "summary": "报告汇总了 54 家相关方的反馈，民航局将据此完善风险分级监管、航空器登记识别及低空空域管理安排。",
  "details": [
   "马来西亚民航局（CAAM）于 11 月 24 日发布咨询报告，汇总政府机构、行业组织、企业及学界等相关方对拟议框架的意见。",
   "民航局拟保留框架的总体方向，并细化监管要求及实施安排。框架仍在完善。"
  ],
  "sources": [
   [
    "马来西亚民航局",
    "监管公告",
    "https://www.caam.gov.my/wp-content/uploads/2026/11/AI-15_2026-Public-Consultation-Report-on-the-Proposed-Malaysia-Low-Altitude-Economy-LAE-Framework.pdf"
   ]
  ],
  "topic": "监管进展"
 },
 {
  "id": "nov-archer-la-piloted-flight",
  "scope": "Archer",
  "date": "11.21",
  "category": "试飞进展",
  "region": "美国",
  "title": "Archer Midnight 在洛杉矶完成当地首次有人驾驶试飞",
  "summary": "洛杉矶试飞由此启动，Archer 计划继续从霍索恩机场飞往周边机场。",
  "details": [
   "Midnight 原型机于 11 月 21 日在霍索恩市立机场飞行，Archer 于 11 月 30 日公告。公司将后续在洛杉矶地区的试飞用于筹备当地空中出租车网络，包括为 2028 年洛杉矶奥运会做准备。"
  ],
  "sources": [
   [
    "Archer Aviation",
    "企业公告",
    "https://www.investors.archer.com/news/news-details/2026/Archers-Midnight-Electric-Air-Taxi-Begins-Flying-in-Los-Angeles/default.aspx"
   ],
   ["Aviation International News", "11 月 21 日实际飞行日期", "https://www.ainonline.com/aviation-news/futureflight/2026-12-01/archers-midnight-evtol-makes-first-flight-la"]
  ],
  "topic": "试飞进展"
 },
 {
  "id": "nov-eve-flybis",
  "scope": "Eve",
  "date": "11.04",
  "category": "订单与合作",
  "region": "巴西",
  "title": "Eve 与 FlyBIS 签署含 2 架确认订单的协议",
  "summary": "协议还包括 10 架额外购机权，拟用于巴西南部空中交通。",
  "details": [
   "双方于 2022 年签署意向书，11 月 4 日披露具约束力的协议。FlyBIS 初步计划在圣卡塔琳娜州和南里奥格兰德州部署航空器。"
  ],
  "sources": [
   [
    "Eve Air Mobility",
    "企业公告",
    "https://ir.eveairmobility.com/news-events/press-releases/detail/121/eve-air-mobility-and-flybis-sign-binding-agreement-for-up"
   ]
  ],
  "topic": "订单与合作"
 },
 {
  "id": "nov-skydrive-goyang",
  "scope": "SkyDrive",
  "date": "11.04",
  "category": "海外进展",
  "region": "韩国",
  "title": "SkyDrive 与高阳市、Verty 签署三方备忘录",
  "summary": "三方拟在高阳推进起降设施、试飞及商业运行准备。",
  "details": [
   "签署仪式在高阳市 KINTEX 举办的 DRONE-UAM EXPO 2026 期间举行。高阳是韩国首都圈城市空中交通示范基础设施的筹备地之一。"
  ],
  "sources": [
   [
    "SkyDrive",
    "企业公告",
    "https://skydrive.co.jp/en/news/73213/"
   ]
  ],
  "topic": "海外进展"
 },
 {
  "id": "nov-skydrive-tobu",
  "scope": "SkyDrive",
  "date": "11.12",
  "category": "资本与经营",
  "region": "日本",
  "title": "SkyDrive 获东武铁道、东武 Top Tours 投资",
  "summary": "两家东武集团企业认购 SkyDrive 定向增发股份，推进日本关东地区 eVTOL 商业化准备。",
  "details": [
   "东武铁道和东武 Top Tours 将利用关东地区交通及旅游资源探索起降设施和运营合作，之后也参与支付、保险和身份核验配套合作。"
  ],
  "sources": [
   [
    "SkyDrive",
    "企业公告",
    "https://skydrive.co.jp/en/news/73149/"
   ]
  ],
  "topic": "资本与经营"
 },
 {
  "id": "nov-skydrive-kyushu",
  "scope": "SkyDrive",
  "date": "11.18",
  "category": "订单与合作",
  "region": "日本",
  "title": "SkyDrive 与九州电力签署综合合作协议",
  "summary": "双方拟研究 eVTOL 在城市开发和新出行服务中的应用。",
  "details": [
   "九州电力是日本九州地区的电力企业，在项目中参与研究城市开发、新出行服务和相关业务机会，SkyDrive 提供航空器与应用方案。"
  ],
  "sources": [
   [
    "SkyDrive",
    "企业公告",
    "https://skydrive.co.jp/news/72523/"
   ]
  ],
  "topic": "订单与合作"
 },
 {
  "id": "nov-skydrive-platform",
  "scope": "SkyDrive",
  "date": "11.26",
  "category": "订单与合作",
  "region": "日本",
  "title": "SkyDrive 与日本合作方探索 eVTOL 运营配套平台",
  "summary": "五方研究整合运营方与起降场对接、支付、保险和身份核验。",
  "details": [
   "东武 Top Tours、东武铁道、GMO Internet Group 和东京海上日动火灾保险分别参与对接、身份核验、支付和保险方案的研究。"
  ],
  "sources": [
   [
    "SkyDrive",
    "企业公告",
    "https://skydrive.co.jp/en/news/72894/"
   ]
  ],
  "topic": "订单与合作"
 },
 {
  "id": "nov-skydrive-gmo",
  "scope": "SkyDrive",
  "date": "11.26",
  "category": "资本与经营",
  "region": "日本",
  "title": "SkyDrive 获 GMO Internet Group 投资",
  "summary": "日本 GMO Internet Group 认购 SkyDrive 定向增发股份。",
  "details": [
   "同日公布的运营配套合作还涉及把 GMO 的支付服务接入 eVTOL 运营流程。"
  ],
  "sources": [
   [
    "SkyDrive",
    "企业公告",
    "https://skydrive.co.jp/en/news/73160/"
   ]
  ],
  "topic": "资本与经营"
 },
 {
  "id": "nov-skydrive-korea",
  "scope": "SkyDrive",
  "date": "11.27",
  "category": "海外进展",
  "region": "韩国",
  "title": "SkyDrive 签署韩国 eVTOL 运行、维修与培训备忘录",
  "summary": "HeliKorea 和 Verty 将与 SkyDrive 筹备飞行演示、维修保障和人员培训。",
  "details": [
   "在 11 月初高阳市起降场和试飞合作基础上，三方把准备工作延伸至运行、维修与大修，以及飞行员和维修技术人员培训。"
  ],
  "sources": [
   [
    "SkyDrive",
    "企业公告",
    "https://skydrive.co.jp/en/news/73341/"
   ],
   [
    "高阳市三方备忘录",
    "前期合作",
    "https://skydrive.co.jp/en/news/73213/"
   ]
  ],
  "topic": "海外进展"
 },
 {
  "id": "nov-skydrive-ryobi",
  "scope": "SkyDrive",
  "date": "11.30",
  "category": "资本与经营",
  "region": "日本",
  "title": "SkyDrive 与 Ryobi 达成资本及业务合作",
  "summary": "Ryobi 将认购定向增发股份，双方拟用压铸技术开发更轻且适合量产的机体部件。",
  "details": [
   "双方于 11 月 30 日公布投资和技术合作协议。Ryobi 拟派遣技术人员，双方共同开展部件选型、工艺评估、设计和原型验证。"
  ],
  "sources": [
   [
    "SkyDrive 与 Ryobi",
    "联合公告",
    "https://prtimes.jp/main/html/rd/p/000000265.000038857.html"
   ],
   [
    "SkyDrive",
    "企业公告",
    "https://skydrive.co.jp/news/72618/"
   ]
  ],
  "topic": "资本与量产"
 },
 {
  "id": "nov-shenzhen-ports",
  "scope": "国内",
  "date": "11.11",
  "category": "地方政策",
  "region": "中国",
  "title": "深圳口岸规划布局跨境低空物流试点",
  "summary": "深圳拟在蛇口港、深圳湾、文锦渡等口岸及河套合作区探索无人机跨境物流。",
  "details": [
   "深圳市口岸办与市发展改革委于 11 月 11 日印发规划，低空部分也包括应急物资运输和深港澳联合搜救场景。"
  ],
  "sources": [
   [
    "深圳市人民政府",
    "规划原文",
    "https://www.sz.gov.cn/szzt2010/wgkzl/jcgk/jchgk/content/mpost_13074917.html"
   ],
   [
    "河套深圳园区发展署",
    "规划解读",
    "https://www.sz.gov.cn/hdjl/ywzsk/htfzs/zczc/content/mpost_13085086.html"
   ]
  ],
  "topic": "地方政策"
 },
 {
  "id": "nov-hunan",
  "scope": "国内",
  "date": "11.25",
  "category": "地方政策",
  "region": "中国",
  "title": "湖南公布「十五五」低空经济发展规划",
  "summary": "湖南力争到 2030 年实现低空经济规模超过 600 亿元，建设超过 500 公里低空公共航路。",
  "details": [
   "湖南省工信厅于 11 月 25 日披露规划，按「三纵五横」布局公共航路，提出 82 个重要起降设施和 700 万小时低空航空器年飞行总量目标。"
  ],
  "sources": [
   [
    "湖南省工业和信息化厅",
    "官方解读",
    "https://gxt.hunan.gov.cn/gxt/xxgk_71033/gzdt/rdjj/202611/t20261125_34111306.html"
   ]
  ],
  "topic": "地方政策"
 },
 {
  "id": "nov-caac-operator",
  "scope": "国内",
  "date": "11.25",
  "category": "中央政策",
  "region": "中国",
  "title": "民航局就民用无人驾驶航空器操控员管理规定征求意见",
  "summary": "草案拟完善操控员资质管理以及分级分类管理。",
  "details": [
   "民航局低空安全司 11 月 25 日发布通知，相关草案聚焦操控人员资质管理，征求意见截至 12 月 8 日。"
  ],
  "sources": [
   [
    "中国民航局",
    "公告及征求意见稿",
    "https://app.caac.gov.cn/HDJL/YJZJ/202611/t20261126_232134.html"
   ]
  ],
  "topic": "中央政策"
 },
 {
  "id": "nov-weather",
  "scope": "国内",
  "date": "11.26",
  "category": "基础设施",
  "region": "中国",
  "title": "中国气象局发布低空气象基础设施指导意见",
  "summary": "70 个重点城市将围绕起降场、公共航路和示范场景按需加密观测设施。",
  "details": [
   "中国气象局于 11 月 26 日在深圳同步发布基础设施指导意见、2026 年版低空经济气象标准体系和低空气象保障产品体系。指导意见涵盖观测、数据共享及预报预警，服务起降场、公共航路、公共飞行区域及示范场景。"
  ],
  "sources": [
   [
    "深圳市气象局",
    "发布现场及图源",
    "https://www.sz.gov.cn/szzt2010/szdkjj/dkzx/content/post_13085070.html"
   ],
   [
    "新华社",
    "指导意见报道",
    "https://www3.xinhuanet.com/20261126/dffe515f64284f86afd937d4515fcbb2/c.html"
   ]
  ],
  "topic": "飞行保障"
 },
 {
  "id": "nov-longhua",
  "scope": "国内",
  "date": "11.27",
  "category": "地方政策",
  "region": "中国",
  "title": "深圳龙华推出全区低空产业支持举措",
  "summary": "措施涵盖产业空间、基金、基础设施、应用场景和产业协作。",
  "details": [
   "龙华区于 11 月 27 日公布举措，11 月 30 日披露详细安排。当地产业基金已扩募至 30 亿元，龙华机场、大浪低空综合起降场和低空智联网底座正在推进建设。"
  ],
  "sources": [
   [
    "深圳市人民政府",
    "区级措施及现场图",
    "https://www.sz.gov.cn/cn/xxgk/zfxxgj/gqdt/content/post_13089172.html"
   ]
  ],
  "topic": "地方政策"
 },
 {
  "id": "nov-minhang-evtol-policy",
  "scope": "国内",
  "date": "11.27",
  "category": "地方政策",
  "keySuffix": "闵行",
  "region": "中国",
  "title": "上海闵行就民用航空（低空经济）支持政策公开征求意见",
  "summary": "征求意见稿将 eVTOL 新型气动构型列入关键技术攻关方向，拟按研发投入的 30% 给予支持，最高 3,000 万元。",
  "details": [
   "闵行区经委于 11 月 27 日公布征求意见稿，意见征集至 12 月 27 日。草案还将飞行控制系统、混合电推进与氢燃料动力纳入关键技术攻关方向。",
   "草案拟对使用测试设施开展适航符合性验证、试飞测试等活动的企业，按项目给予 30% 支持，单个企业每年最高 100 万元。取证前试飞保险、产品责任险等拟按项目给予 50% 支持，最高 100 万元。",
   "对建成后实际运营的低空基础设施，草案拟按项目给予 30% 支持，最高 1,000 万元，覆盖起降场、测试场以及充换电等设施。"
  ],
  "sources": [
   [
    "上海市闵行区经济委员会",
    "征求意见稿原文",
    "https://zwgk.shmh.gov.cn/mh-xxgk-cms/website/mh_xxgk/qzfgfxwj_wjca/content/a75edc0d-7fca-46a0-a8f2-d771a9e1a462.htm"
   ],
   [
    "上海市闵行区经济委员会",
    "征求意见公告",
    "https://zwgk.shmh.gov.cn/mh-xxgk-cms/website/mh_xxgk/qzfgfxwj_wjca/content/0bc37a36-a651-4dd3-8071-6f3ef5dd5fde.htm"
   ]
  ],
  "topic": "地方政策"
 },
 {
  "id": "nov-aerofugia-forum",
  "scope": "沃飞长空",
  "date": "11.18–11.20",
  "category": "品牌传播",
  "region": "中国",
  "title": "沃飞长空承办第二届 eVTOL 适航与运行技术论坛",
  "summary": "论坛在成都举行，围绕试飞验证、运行安全和人才培养开展交流。",
  "details": [
   "论坛由中国民用航空飞行学院主办，沃飞长空承办，覆盖载人 eVTOL 的审定、制造、运行和培训，并安排试飞验证及运行安全专题研讨。"
  ],
  "sources": [
   [
    "沃飞长空",
    "企业原文转载及现场图",
    "https://www.zidonghua.com.cn/news/exhibition/416690.html"
   ]
  ],
  "topic": "品牌传播"
 },
 {
  "id": "nov-aerofugia-deyang",
  "scope": "沃飞长空",
  "date": "11.25",
  "category": "品牌传播",
  "region": "中国",
  "title": "沃飞长空郭亮在德阳无人机创新应用大会分享低空出行观点",
  "summary": "郭亮在大会主旨环节围绕低空出行发表演讲。",
  "details": [
   "第三届大会由国家无线电监测中心、四川省经济和信息化厅及德阳市人民政府共同主办。主旨环节还包括中国科学院院士李应红、中国工程院院士付梦印的报告。"
  ],
  "sources": [
   [
    "四川省贸促会",
    "大会纪要",
    "https://www.ccpit-sichuan.org/newshow.aspx?id=18211&mid=18"
   ],
   [
    "科学网",
    "独立媒体报道",
    "https://news.sciencenet.cn/htmlnews/2026/11/575359.shtm"
   ]
  ],
  "topic": "品牌传播"
 },
 {
  "id": "nov-ef7",
  "scope": "易飞智造",
  "date": "11.27",
  "category": "适航与技术",
  "region": "中国",
  "title": "易飞智造 EF7 首架机完成总装下线",
  "summary": "该机将进入整机调试和后续试飞验证。",
  "details": [
   "EF7 于 7 月进入生产试制，11 月初机体结构和成品齐套后交付总装，11 月 27 日完成首架机总装下线。"
  ],
  "sources": [
   [
    "财联社",
    "独立媒体报道",
    "https://finance.eastmoney.com/a/202611273941587518.html"
   ],
   [
    "IT之家",
    "报道及图源",
    "https://www.ithome.com/1/033/353.htm"
   ]
  ],
  "topic": "适航与技术"
 },
 {
  "id": "nov-wise-0",
  "scope": "时的科技",
  "date": "11.30",
  "category": "品牌传播",
  "region": "中国",
  "title": "时的科技入选 WISE2026 低空经济领航企业名册",
  "summary": "36氪将时的科技列入年度空天产业创新企业名册的低空经济「领航企业」类别。",
  "details": [
   "WISE2026「商业之王」年度空天产业创新企业名册由 36氪发布，分为商业航天和低空经济两个板块。本届从技术、商业和产业生态等方面考察企业。",
   "同类别还有沃飞长空、峰飞航空、沃兰特。"
  ],
  "sources": [
   [
    "36氪",
    "名册原文及图源",
    "https://www.36kr.com/p/4087446248831617"
   ]
  ],
  "topic": "年度名册"
 },
 {
  "id": "nov-wise-1",
  "scope": "沃飞长空",
  "date": "11.30",
  "category": "品牌传播",
  "region": "中国",
  "title": "沃飞长空入选 WISE2026 低空经济领航企业名册",
  "summary": "36氪将沃飞长空列入年度空天产业创新企业名册的低空经济「领航企业」类别。",
  "details": [
   "WISE2026「商业之王」年度空天产业创新企业名册由 36氪发布，分为商业航天和低空经济两个板块。本届从技术、商业和产业生态等方面考察企业。",
   "同类别还有时的科技、峰飞航空、沃兰特。"
  ],
  "sources": [
   [
    "36氪",
    "名册原文及图源",
    "https://www.36kr.com/p/4087446248831617"
   ]
  ],
  "topic": "年度名册"
 },
 {
  "id": "nov-wise-2",
  "scope": "峰飞航空",
  "date": "11.30",
  "category": "品牌传播",
  "region": "中国",
  "title": "峰飞航空入选 WISE2026 低空经济领航企业名册",
  "summary": "36氪将峰飞航空列入年度空天产业创新企业名册的低空经济「领航企业」类别。",
  "details": [
   "WISE2026「商业之王」年度空天产业创新企业名册由 36氪发布，分为商业航天和低空经济两个板块。本届从技术、商业和产业生态等方面考察企业。",
   "同类别还有时的科技、沃飞长空、沃兰特。"
  ],
  "sources": [
   [
    "36氪",
    "名册原文及图源",
    "https://www.36kr.com/p/4087446248831617"
   ]
  ],
  "topic": "年度名册"
 },
 {
  "id": "nov-wise-3",
  "scope": "沃兰特",
  "date": "11.30",
  "category": "品牌传播",
  "region": "中国",
  "title": "沃兰特入选 WISE2026 低空经济领航企业名册",
  "summary": "36氪将沃兰特列入年度空天产业创新企业名册的低空经济「领航企业」类别。",
  "details": [
   "WISE2026「商业之王」年度空天产业创新企业名册由 36氪发布，分为商业航天和低空经济两个板块。本届从技术、商业和产业生态等方面考察企业。",
   "同类别还有时的科技、沃飞长空、峰飞航空。"
  ],
  "sources": [
   [
    "36氪",
    "名册原文及图源",
    "https://www.36kr.com/p/4087446248831617"
   ]
  ],
  "topic": "年度名册"
 },
 {
  "id": "nov-wise-4",
  "scope": "亿航智能",
  "date": "11.30",
  "category": "品牌传播",
  "region": "中国",
  "title": "亿航智能入选 WISE2026 低空经济领航企业名册",
  "summary": "36氪将亿航智能列入年度空天产业创新企业名册的低空经济「领航企业」类别。",
  "details": [
   "WISE2026「商业之王」年度空天产业创新企业名册由 36氪发布，分为商业航天和低空经济两个板块。本届从技术、商业和产业生态等方面考察企业。",
   "同类别还有时的科技、沃飞长空、峰飞航空。"
  ],
  "sources": [
   [
    "36氪",
    "名册原文及图源",
    "https://www.36kr.com/p/4087446248831617"
   ]
  ],
  "topic": "年度名册"
 },
 {
  "id": "nov-tcab-ip-shortlist",
  "scope": "时的科技",
  "date": "11.30",
  "category": "资本与经营",
  "region": "中国",
  "title": "时的科技列入上海知识产权国际竞争力提升项目拟入围名单",
  "summary": "上海市知识产权局公示 70 家拟入围单位，上海时的科技有限公司位列其中。",
  "details": [
   "项目由上海市知识产权局组织，评审涵盖专利工作基础、专利信息分析利用、海外专利布局和维权。公示期为 11 月 30 日至 12 月 4 日。"
  ],
  "sources": [
   [
    "上海市知识产权局",
    "公示原文",
    "https://sipa.sh.gov.cn/tzgg/20261130/8e576873eadd460aa9f313300c7a8d17.html"
   ],
   [
    "上海市知识产权局",
    "拟入围名单",
    "https://sipa.sh.gov.cn/cmsres/18/18bae008fb28449fbb12eb57659e059a/f5f8d67d3894dcfab144eba9207dde73.docx"
   ],
   [
    "上海市人民政府",
    "申报及评审规则",
    "https://www.shanghai.gov.cn/zscqsj/20260814/99ae8a43185542d9b509a15e0bba655b.html"
   ]
  ],
  "topic": "项目公示"
 }
];
 for (const event of monthEndDetails) {
  const {scope,date,category,title,summary,sources,keySuffix}=event;
  const [label,,url]=sources[0];
  const copy='<strong>'+title+'</strong>。'+summary;
  if(scope==='国内'||scope==='国际') industry.push([date,scope,category,copy,label,url,keySuffix]);
  else (events[scope]??=[]).push([date,category,copy,label,url]);
 }
 const lateNovember = [
  {
    "id": "nov-ccar21-r6",
    "scope": "国内",
    "date": "11.11",
    "category": "中央政策",
    "region": "中国",
    "topic": "中央政策",
    "title": "交通运输部修订民用航空产品和零部件合格审定规定",
    "summary": "修订明确生产许可申请人的设施条件，调整适航证有效期与续期程序，并规范特许飞行证申请及监督要求。",
    "sources": [
      [
        "交通运输部",
        "第 22 号部令",
        "https://xxgk.mot.gov.cn/jigou/fgs/202611/t20261130_4228946.html"
      ],
      [
        "交通运输部法制司",
        "政策解读",
        "https://www.mot.gov.cn/gongkai/zcjd/202611/t20261130_4228947.html"
      ]
    ],
    "details": [
      "第 22 号令于 11 月 11 日签署， 11 月 30 日公开，2027 年 1 月 1 日起施行。适航证有效期调整至签发次年的 12 月 31 日。实行适航许可的中型和大型民用无人驾驶航空器同时纳入相关监督规定。"
    ]
  },
  {
    "id": "nov-inflync-bangkok-forum",
    "scope": "天翎科",
    "date": "11.30",
    "category": "海外进展",
    "region": "泰国",
    "topic": "海外进展",
    "title": "天翎科联合创始人列入曼谷先进空中交通论坛议程",
    "summary": "主办方列出天翎科联合创始人兼首席营销官 Louise Lu，拟参与 APAC AAM Dialogue 的行业人才圆桌。",
    "sources": [
      [
        "NexAvian",
        "主办方议程",
        "https://nexavian.com/apac-aam-dialogue-bangkok-2026"
      ]
    ],
    "details": [
      "APAC AAM Dialogue 由 NexAvian 在曼谷组织，围绕东南亚先进空中交通发展展开。该场圆桌讨论女性从业者面临的机会和挑战。"
    ]
  },
  {
    "id": "nov-yifei-ef20-zhuhai",
    "scope": "易飞智造",
    "date": "11.27",
    "category": "品牌传播",
    "region": "中国",
    "topic": "品牌传播",
    "title": "易飞智造计划在珠海航展展出六座载人 eVTOL EF20",
    "summary": "易飞智造拟在第十六届中国航展展示 EF20。该机采用混合动力全倾转方案，面向城际出行和空港接驳。",
    "sources": [
      [
        "IT之家",
        "企业展品计划报道",
        "https://www.ithome.com/1/033/353.htm"
      ],
      [
        "低小空",
        "展商名录与展位",
        "https://dixiaokong.cn/airshow-2026"
      ]
    ],
    "details": [
      "公开展商资料列示易飞智造展位为 12 号馆 H12W6。EF20 是展出计划中的载人机型，与同日总装下线的 EF7 是两个型号。"
    ]
  },
  {
    "id": "nov-faa-helicopter-separation",
    "scope": "国际",
    "date": "11.24",
    "category": "空管间隔",
    "region": "美国",
    "topic": "空管间隔",
    "title": "FAA 发布直升机及动力升力航空器空管间隔程序修订",
    "summary": "FAA 发布 JO 7110.808 通告，将临时航空器间隔程序纳入空中交通管制指令，涉及繁忙机场进离场路径相交时的雷达间隔要求。",
    "sources": [
      [
        "FAA",
        "通告原文及发布日期",
        "https://www.faa.gov/regulations_policies/orders_notices/index.cfm/go/document.information/documentID/1046097"
      ],
      [
        "FAA",
        "文件全文",
        "https://www.faa.gov/documentLibrary/media/Notice/2026-09-17_Notice_7110.808_7-2-1_Helicopter_Separation_Procedures_FINAL.pdf"
      ],
      [
        "The eVTOL Times",
        "12月23日实施报道",
        "https://evtoltimes.com/faas-radar-separation-rule-for-helicopters-and-powered-lift-becomes-permanent-december-24/"
      ]
    ],
    "details": [
      "通告于11月24日发布，相关修订12月24日起实施。其适用范围涉及B、C类空域及终端雷达服务区域，覆盖直升机及动力升力航空器。",
      "规定涉及空中交通管制间隔程序，可能影响未来机场接驳航线的运行规划，并不构成任何 eVTOL 型号认证进展。"
    ]
  },
  {
    "id": "nov-cafuc-flight-test-training",
    "scope": "国内",
    "date": "11.27",
    "category": "产业基础设施",
    "region": "中国",
    "topic": "产业基础设施",
    "title": "中飞院介绍载人 eVTOL 试飞人才培养计划",
    "summary": "中国民用航空飞行学院将依托民航试飞学院和低空人才培训中心，推进 eVTOL 试飞员规模化培养、试验验证和标准研究。",
    "sources": [
      [
        "中国民用航空飞行学院",
        "12 月 1 日校方纪要",
        "https://news.cafuc.edu.cn/info/1012/80940.htm"
      ],
      [
        "人民网四川频道",
        "论坛报道",
        "https://sc.people.com.cn/n2/2026/1203/c345167-41769078.html"
      ]
    ],
    "details": [
      "11 月 27 日，人民网在北京举办 2026 大学校长论坛。中飞院在高校特色发展交流环节介绍低空人才培养布局。",
      "中飞院已于 2025 年 4 月开展首期 eVTOL 试飞员培训。课程涉及理论、实操、报告和考核，学院拟利用现有机场与训练体系继续推进。"
    ]
  },
  {
    "id": "nov-mot-ccar135-136",
    "scope": "国内",
    "date": "11.25",
    "category": "运行规则",
    "region": "中国",
    "topic": "运行规则",
    "title": "交通运输部修订小型商业运输与商业非运输运行审定规则",
    "summary": "修订后的第135部将旅客座位数9座及以下特殊类别航空器的定期及不定期载客、载货飞行纳入相关条款，空中游览规则调整至第136部。",
    "sources": [
      [
        "交通运输部",
        "第25号令（CCAR-135）",
        "https://xxgk.mot.gov.cn/jigou/fgs/202612/t20261216_4229982.html"
      ],
      [
        "交通运输部",
        "第26号令（CCAR-136）",
        "https://xxgk.mot.gov.cn/jigou/fgs/202612/t20261216_4229983.html"
      ],
      [
        "交通运输部法制司",
        "第25号令政策解读",
        "https://www.mot.gov.cn/gongkai/zcjd/202612/t20261217_4230037.html"
      ]
    ],
    "details": [
      "交通运输部于 11 月 25 日签署第 25、26 号令，12 月 16 日在官网公开，2027 年 1 月 1 日起施行。第 135.23 条将安全管理体系要求扩展至全部商业载客许可证持有人。",
      "第135.3条同时明确民用无人驾驶航空器的经营性通用航空飞行不适用本规则，按相关无人驾驶航空器运行规定管理。此次修订为部分有人驾驶载人 eVTOL 未来运行审定提供制度衔接，不代表机型已取证或航线获准。"
    ]
  }
];
 for (const {scope,date,category,title,summary,sources} of lateNovember) {
  const [label,,url]=sources[0];
  const copy='<strong>'+title+'</strong>。'+summary;
  if(scope==='国内'||scope==='国际') industry.push([date,scope,category,copy,label,url]);
  else (events[scope]??=[]).push([date,category,copy,label,url]);
 }
 const detailedEvents = [...reviewedHighlights,...earnings,...otherDetails,...monthEndDetails,...lateNovember];
 const highlights = [
  'nov-dubai','nov-caam-lae-consultation','nov-minhang-evtol-policy','nov-archer',
  'nov-formation','nov-ehang-fire','nov-zero-boundary-funding','nov-battery-lab'
 ].map(id=>detailedEvents.find(event=>event.id===id));
 function eventKey(scope,date,category,keySuffix) {
  const fields=['2026-11',scope,date,category];
  if(keySuffix)fields.push(keySuffix);
  return fields.join('|');
 }
 const detailBySource = Object.fromEntries(detailedEvents.map(event=>[
  eventKey(event.scope,event.date,event.category,event.keySuffix),event.id
 ]));

 const eventSources = {};
 for (const [date, region, category, , label, url, keySuffix] of industry) {
  eventSources[eventKey(region,date,category,keySuffix)] = {label,url};
 }
 for (const [brand, rows] of Object.entries(events)) {
  for (const [date, category, , label, url] of rows) {
   eventSources[`2026-11|${brand}|${date}|${category}`] = {label,url};
  }
 }

 const count = new Intl.NumberFormat('en-US');
 const volume = [
  ['时的科技',1457,857,212,18+62],
  ['沃飞长空',6089,2299,1751,15+129],
  ['峰飞航空',7407,2806,1730,31+137],
  ['沃兰特',2651,1379,540,27+139],
 ];
 const total = volume.reduce((sum,[,amount])=>sum+amount,0);
 const stats = volume.map(([brand,amount,merged,mediaCount,flagged])=>[
  brand,count.format(amount),count.format(merged),'—',(amount/total*100).toFixed(2)+'%',
  count.format(mediaCount),count.format(flagged)
 ]);
 const [brand,amount,,,share,mediaCount,flagged] = stats[0];
 return {
  report:{
   homepagePerformance:{volume:"1,457",media:"212",engagement:894306,influence:48396000},
   keywordCloud:"event-photos/november-2026-tcab-keyword-cloud.webp",
   metrics:[['国内品牌声量',amount,''],['品牌声量占比',share,'','时的、沃飞、峰飞、沃兰特'],
    ['媒体报道数量',mediaCount,''],['中性及敏感信息量',flagged,'']],
   voiceSummary:'11 月峰飞航空声量居首，沃飞长空次之。'+brand+'录得 <strong>'+amount+' 条</strong>，声量份额 <strong>'+share+'</strong>，媒体内容量 '+mediaCount+' 条。',
   voiceMentions:[["时的科技","时的科技被纳入适航对比、芜湖产业和中国 eVTOL 出海报道。马来西亚当地媒体围绕雪兰莪与时的科技的合作单独成稿，36氪将其列入年度低空经济领航企业。",[["东方日报｜雪兰莪与时的科技合作","https://www.orientaldaily.com.my/news/central/2026/11/18/863890"],["Media Selangor｜马来西亚合作","https://mediaselangor.com/en/2026/11/407641"]]],
    ['峰飞航空','昆山五机编队带来财经和航空媒体集中跟进。中证网、中国交通报和 Aviation International News 分别跟进，聚焦跨吨级、多机型协同。另有《中国经营报》以谢嘉对大型 eVTOL 商业化的判断为主线做专题报道。',[
     ['中证网｜五机编队','https://www.cs.com.cn/ssgs/01/2026/11/04/detail_2026110410049804.html'],
     ['中国经营报｜谢嘉专题','https://kandian.sina.cn/article_1650111241_625ab30902001ibs7.html?from=mil']
    ]],
    ['沃飞长空','既有郭亮获奖后的人物报道，也出现在区域产业和创投报道里。德阳无人机创新应用大会的报道记录郭亮的低空出行主旨发言。另有创投稿以华控基金募资为主线，在投资案例中提及沃飞。',[
     ['川观新闻｜郭亮人物报道',links.aerofugia],
     ['科学网｜德阳大会','https://news.sciencenet.cn/htmlnews/2026/11/575359.shtm'],
     ['投资界｜华控基金募资','https://news.pedaily.cn/202611/572556.shtml']
    ]],
    ['沃兰特','沃兰特在行业和区域报道中作为技术路线、适航进度和整机制造案例出现，也入选 36氪年度低空企业名册。人民网四川则以杨苑斐和自贡团队为主角，单独报道天行 VE25-100 的制造与试飞。',[
     ['36氪｜年度低空名册','https://www.36kr.com/p/4087446248831617'],
     ['人民网四川｜研发团队',links.volant]
    ]]
   ],
   summaries:judgment.regions.map(([region,copy])=>[region,region==='海外'?'industry':'competitorEvents',[['',copy]]]),
   industry, events, stats
  },
  media,social,judgment,highlights,earnings,detailedEvents,detailBySource,eventSources,
  edition:{
   period:'2026 年 11 月',photo:'november-dubai.webp',photoAlt:'迪拜 Marina 垂直起降场',photoCredit:'迪拜道路与交通管理局',photoUrl:links.dubai,
   events:highlights
  }
 };
})();
