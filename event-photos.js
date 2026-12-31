'use strict';

// Verified images from reporting on the corresponding event.
const eventPhotos = {
 "2026-10|时的科技|10.09|海外进展": {
  "file": "event-photos/event-00.webp",
  "article": "https://www.tcabtech.com/e20-evtol-malaysia-debut-tcab-tech-southeast-asia-regional-business-center/"
 },
 "2026-10|峰飞航空|10.14|品牌传播": {
  "file": "event-photos/event-03.webp",
  "article": "https://www.dikongjingji.com.cn/tt/7083.html"
 },
 "2026-10|峰飞航空|10月|海外进展": {
  "file": "event-photos/event-05.webp",
  "article": "https://www.sunway.com.my/media/press-release/sunway-eyes-autonomous-transport-electric-aviation-in-malaysia/"
 },
 "2026-10|沃飞长空|10.14|品牌传播": {
  "file": "event-photos/event-06.webp",
  "article": "https://www.zidonghua.com.cn/CECTF/ShowInME/377466.html"
 },
 "2026-10|沃飞长空|10.22|品牌传播": {
  "file": "event-photos/event-07.webp",
  "article": "https://static.cdsb.com/micropub/Articles/202610/d69c7cae9cf1eb031695ec1cb217912b.html"
 },
 "2026-10|亿航智能|10月上旬|品牌传播": {
  "file": "event-photos/event-09.webp",
  "article": "https://www.ehang.com/news/1406.html"
 },
 "2026-10|亿航智能|10.20–21|海外进展": {
  "file": "event-photos/event-10.webp",
  "article": "https://www.ehang.com/news/1408.html"
 },
 "2026-10|BETA|10.20–21|适航与技术": {
  "file": "event-photos/event-11.webp",
  "article": "https://beta.team/stories/beta-becomes-first-company-to-secure-landmark-faa-authorization-to-conduct-flight-operations-with-prospective-customers-in-electric-vtol-aircraft"
 },
 "2026-10|BETA|10.07|试飞进展": {
  "file": "event-photos/event-12.webp",
  "article": "https://beta.team/stories/beta-completes-utah-eipp-operations-to-support-the-future-of-radiopharmaceutical-delivery-and-treatment"
 },
 "2026-10|Joby|10.30|试飞进展": {
  "file": "event-photos/event-13.webp",
  "article": "https://www.jobyaviation.com/news/joby-brings-its-vertical-takeoff-and-landing-air-taxi-to-florida"
 },
 "2026-10|Joby|10月|品牌传播": {
  "file": "event-photos/event-14.webp",
  "article": "https://santacruzworks.squarespace.com/news/joby-aviation-named-one-of-times-best-inventions-of-2026"
 },
 "2026-10|Archer|10月|试飞进展": {
  "file": "event-photos/event-15.webp",
  "article": "https://www.investors.archer.com/news/news-details/2026/Archer-Completes-Historic-Electric-Air-Taxi-Flights-Over-San-Francisco-Bay/default.aspx"
 },
 "2026-10|Archer|10.06|品牌传播": {
  "file": "event-photos/event-16.webp",
  "article": "https://www.fastcompany.com/91612660/transportation-next-big-things-in-tech-2026"
 },
 "2026-10|Archer|10月下旬|品牌传播": {
  "file": "event-photos/event-17.webp",
  "article": "https://www.investors.archer.com/news/news-details/2026/Archer-Unveils-Texas-Air-Taxi-Networks-Across-Houston-Dallas-and-Austin/default.aspx"
 },
 "2026-10|Archer|10.29|海外进展": {
  "file": "event-photos/event-18.webp",
  "article": "https://investors.archer.com/news/news-details/2026/Archer-and-ITA-Airways-Partner-on-the-Development-of-Air-Taxi-Services-in-Italy/default.aspx"
 },
 "2026-10|小鹏汇天|10月|海外进展": {
  "file": "event-photos/event-21.webp",
  "article": "https://www.ecns.cn/cns-wire/2026-10-21/detail-ihfmiwhm0738291.shtml"
 },
 "2026-10|齐飞航空|10月|资本与经营": {
  "file": "event-photos/event-23.webp",
  "article": "https://www.36kr.com/p/4018318436110215"
 },
 "2026-10|零重力|10.10|订单与合作": {
  "file": "event-photos/event-24.webp",
  "article": "https://www.lzlair.com/news/165.html"
 },
 "2026-10|零重力|10.22|品牌传播": {
  "file": "event-photos/event-25.webp",
  "article": "https://www.lzlair.com/news/166.html"
 },
 "2026-10|御风未来|10月 · 工博会|品牌传播": {
  "file": "event-photos/event-27.webp",
  "article": "https://caifuhao.eastmoney.com/news/20261013163226726954910"
 },
 "2026-09|时的科技|09.03–05|品牌传播": {
  "file": "event-photos/event-28.webp",
  "article": "https://www.tcabtech.com/tcab-tech-e20-evtol-factory-layout/"
 },
 "2026-09|时的科技|09.23|品牌传播": {
  "file": "event-photos/event-29.webp",
  "article": "https://www.tcabtech.com/e20-evtol-structural-strength-and-validation/"
 },
 "2026-09|亿航智能|09.29|海外进展": {
  "file": "event-photos/event-32.webp",
  "article": "https://www.ehang.com/news/1403.html"
 },
 "2026-09|亿航智能|09.07–11|海外进展": {
  "file": "event-photos/event-33.webp",
  "article": "https://www.ehang.com/news/1396.html"
 },
 "2026-09|亿航智能|09.09|品牌传播": {
  "file": "event-photos/event-34.webp",
  "article": "https://www.ehang.com/news/1398.html"
 },
 "2026-09|亿航智能|09.14|订单与合作": {
  "file": "event-photos/event-35.webp",
  "article": "https://www.ehang.com/news/1401.html"
 },
 "2026-09|BETA|09.24|试飞进展": {
  "file": "event-photos/event-37.webp",
  "article": "https://beta.team/stories/metro-aviation-beta-technologies-and-washington-county-ems-fly-electric-aircraft-in-texas-emergency-response-demonstration"
 },
 "2026-09|Joby|09.10|试飞进展": {
  "file": "event-photos/event-39.webp",
  "article": "https://www.jobyaviation.com/news/joby-launches-eipp-flights-in-texas"
 },
 "2026-09|Joby|09.18|试飞进展": {
  "file": "event-photos/event-40.webp",
  "article": "https://www.jobyaviation.com/news/joby-completes-first-ever-fully-autonomous-flight-across-the-united-states"
 },
 "2026-09|零重力|09.03–05|品牌传播": {
  "file": "event-photos/event-47.webp",
  "article": "https://www.lzlair.com/news/156.html"
 },
 "2026-09|零重力|09.19|订单与合作": {
  "file": "event-photos/event-48.webp",
  "article": "https://www.lzlair.com/news/161.html"
 },
 "2026-09|零重力|9月下旬|品牌传播": {
  "file": "event-photos/event-49.webp",
  "article": "https://www.lzlair.com/news/164.html"
 },
 "2026-09|零重力|09.23|订单与合作": {
  "file": "event-photos/event-50.webp",
  "article": "https://www.lzlair.com/news/162.html"
 },
 "2026-10|沃兰特|10.14|订单与合作": {
  "file": "event-photos/event-60.webp",
  "article": "https://www.volantaerotech.com/news/inner/id/36.html"
 },
 "2026-10|沃兰特|10月|适航与技术": {
  "file": "event-photos/event-61.webp",
  "article": "https://www.feiauto.com/xx/1885.html"
 },
 "2026-10|峰飞航空|10.15|订单与合作": {
  "file": "event-photos/event-62.webp",
  "article": "https://huacheng.gz-cmc.com/pages/2026/10/15/ffd3121b301d41a694ab934544a88d20.html"
 },
 "2026-09|小鹏汇天|9月|海外进展": {
  "file": "event-photos/event-66.webp",
  "article": "https://www.rakta.gov.ae/news/ras-alkhaimah-transport-authority-ras-al-khaimah-civil-aviation-department-and-aridge-sign-strategic-partnership-to-enhance-the-advanced-air-mobility-ecosystem-in-the-emirate/"
 },
 "2026-09|华羽先翔|9月|品牌传播": {
  "file": "event-photos/event-67.webp",
  "article": "https://www.hunantoday.cn/news/xhn/202609/33771885.html"
 },
 "2026-10|峰飞航空|10月中旬|品牌传播": {
  "file": "event-photos/event-71.webp",
  "article": "https://www.dikongjingji.com.cn/tt/7083.html"
 },
 "2026-09|Vertical|09.25|海外进展": {
  "file": "event-photos/event-72.webp",
  "article": "https://www.adsadvance.co.uk/vertical-aerospace-valo-uk-manufacturing/"
 },
 "2026-09|峰飞航空|09.10|订单与合作": {
  "file": "event-photos/event-73.webp",
  "article": "https://huacheng.gz-cmc.com/pages/2026/09/11/958b5bbbccec4dd29e1ecea2ff51f470.html"
 },
 "2026-12|Eve|12.22|试飞进展": {"file":"event-photos/dec28-eve-transition.webp","article":"https://www.ainonline.com/aviation-news/futureflight/2026-12-22/eve-achieves-full-evtol-wing-borne-transition-flight","alt":"Eve 工程样机全过渡试飞"},
 "2026-12|Joby|12.23|试飞进展": {"file":"event-photos/dec28-joby-n549jx.webp","article":"https://avweb.com/aviation-news/joby-hover-test-planned-passenger-aircraft/","alt":"Joby N549JX 悬停画面"},
 "2026-12|亿航智能|12.23|试飞进展": {"file":"event-photos/dec28-ehang-yueliang.webp","article":"https://laernoc.com/newsinfo/2135929021102428160","alt":"月亮岛 EH216-S 试验现场"},
 "2026-12|亿航智能|12.21|海外进展": {"file":"event-photos/dec28-ehang-mexico-aifa.webp","article":"https://a21.com.mx/drones/2026/12/22/exhibe-aifa-dron-electrico-para-pasajeros/","alt":"墨西哥 AIFA 机场 EH216-S 展示"},
 "2026-12|时的科技|12.18|品牌传播": {"file":"event-photos/dec28-eo-top10.webp","article":"https://news.chengdu.cn/2026/1222/6b2a286673acf671f89bb19c.shtml","alt":"亿欧2026中国低空经济领军企业 TOP10 榜单"},
 "2026-12|峰飞航空|12.18|品牌传播": {"file":"event-photos/dec28-eo-top10.webp","article":"https://news.chengdu.cn/2026/1222/6b2a286673acf671f89bb19c.shtml","alt":"亿欧2026中国低空经济领军企业 TOP10 榜单"},
 "2026-12|沃飞长空|12.18|品牌传播": {"file":"event-photos/dec28-eo-top10.webp","article":"https://news.chengdu.cn/2026/1222/6b2a286673acf671f89bb19c.shtml","alt":"亿欧2026中国低空经济领军企业 TOP10 榜单"},
 "2026-12|沃兰特|12.18|品牌传播": {"file":"event-photos/dec28-eo-top10.webp","article":"https://news.chengdu.cn/2026/1222/6b2a286673acf671f89bb19c.shtml","alt":"亿欧2026中国低空经济领军企业 TOP10 榜单"},
 "2026-12|华羽先翔|12.18|品牌传播": {"file":"event-photos/dec28-eo-top10.webp","article":"https://news.chengdu.cn/2026/1222/6b2a286673acf671f89bb19c.shtml","alt":"亿欧2026中国低空经济领军企业 TOP10 榜单"},
 "2026-12|零重力|12.18|品牌传播": {"file":"event-photos/dec28-eo-top10.webp","article":"https://news.chengdu.cn/2026/1222/6b2a286673acf671f89bb19c.shtml","alt":"亿欧2026中国低空经济领军企业 TOP10 榜单"},
 "2026-12|齐飞航空|12.18|品牌传播": {"file":"event-photos/dec28-eo-top10.webp","article":"https://news.chengdu.cn/2026/1222/6b2a286673acf671f89bb19c.shtml","alt":"亿欧2026中国低空经济领军企业 TOP10 榜单"},
 "2026-12|尚飞航空|12.18|品牌传播": {"file":"event-photos/dec28-eo-top10.webp","article":"https://news.chengdu.cn/2026/1222/6b2a286673acf671f89bb19c.shtml","alt":"亿欧2026中国低空经济领军企业 TOP10 榜单"},
 "2026-12|御风未来|12.18|品牌传播": {"file":"event-photos/dec28-eo-top10.webp","article":"https://news.chengdu.cn/2026/1222/6b2a286673acf671f89bb19c.shtml","alt":"亿欧2026中国低空经济领军企业 TOP10 榜单"}
};
// Verified images from the associated articles and event records.
Object.assign(eventPhotos, {
 "2026-11|Joby|11.04|试飞进展": {
  "file": "event-photos/article-094-01.webp",
  "article": "https://flymco.com/media/press-releases/item/mco-hosts-joby-demonstration-flight-at-new-vertipad/"
 },
 "2026-11|Joby|11.04|资本与经营": {
  "file": "event-photos/article-037-03.webp",
  "article": "https://www.jobyaviation.com/news/joby-reports-third-quarter-2026-financial-results"
 },
 "2026-11|Archer|11.09|适航与技术": {
  "file": "event-photos/article-038-00.webp",
  "article": "https://investors.archer.com/news/news-details/2026/Archer-Announces-Q3-2026-Results-Receives-FAA-Market-Survey-Certificate-Unlocking-LA-Operations-and-Boeing-Deal-Close-Imminent/default.aspx"
 },
 "2026-11|Archer|11.09|资本与经营": {
  "file": "event-photos/article-038-00.webp",
  "article": "https://investors.archer.com/news/news-details/2026/Archer-Announces-Q3-2026-Results-Receives-FAA-Market-Survey-Certificate-Unlocking-LA-Operations-and-Boeing-Deal-Close-Imminent/default.aspx"
 },
 "2026-11|Archer|11.12|品牌传播": {
  "file": "event-photos/article-040-00.webp",
  "article": "https://www.investors.archer.com/news/news-details/2026/Archer-Partners-with-Formula-1/default.aspx"
 },
 "2026-11|SkyDrive|11.17|海外进展": {
  "file": "event-photos/article-042-01.webp",
  "article": "https://skydrive.co.jp/en/news/73279/"
 },
 "2026-11|沃飞长空|11.03|品牌传播": {
  "file": "event-photos/article-046-25.webp",
  "article": "https://cbgc.scol.com.cn/news/8114157"
 },
 "2026-11|沃飞长空|11.05–11.10|品牌传播": {
  "file": "event-photos/article-047-02.webp",
  "article": "https://zhikeji.pconline.com.cn/article/1675198"
 },
 "2026-11|峰飞航空|11.21|品牌传播": {
  "file": "event-photos/article-050-13.webp",
  "article": "https://www.chinanews.com/sh/2026/11-21/10735870.shtml"
 },
 "2026-11|亿航智能|11.06|订单与合作": {
  "file": "event-photos/article-055-02.webp",
  "article": "https://www.ehang.com/cn/news/1415.html"
 },
 "2026-11|亿航智能|11.11|试飞进展": {
  "file": "event-photos/article-056-00.webp",
  "article": "https://www.ehang.com/cn/news/1417.html"
 },
 "2026-11|亿航智能|11.20|试飞进展": {
  "file": "event-photos/article-096-00.webp",
  "article": "https://www.euronews.com/video/2026/11/21/japan-autonomous-air-taxi-completes-passenger-flight-without-a-pilot"
 },
 "2026-11|蓝色向量|11.02|订单与合作": {
  "file": "event-photos/article-059-06.webp",
  "article": "https://www.catl.com/news/10349.html"
 },
 "2026-11|亿维特|11.12|订单与合作": {
  "file": "event-photos/article-060-06.webp",
  "article": "https://www.catl.com/news/10368.html"
 },
 "2026-11|御风未来|11.05–11.10|品牌传播": {
  "file": "event-photos/article-062-00.webp",
  "article": "https://finance.eastmoney.com/a/202611103927292697.html"
 },
 "2026-09|BETA|09.25–28|品牌传播": {
  "file": "event-photos/article-073-01.webp",
  "article": "https://www.dvidshub.net/video/1024616/americas-air-show-2026-day-2-beta-alia-cx300"
 },
 "2026-09|Joby|09.29|资本与经营": {
  "file": "event-photos/article-077-00.webp",
  "article": "https://www.reuters.com/legal/litigation/archer-says-us-court-narrows-joby-aero-lawsuit-claims-2026-10-02/"
 },
 "2026-09|Vertical|09.28|品牌传播": {
  "file": "event-photos/article-080-00.webp",
  "article": "https://finance.yahoo.com/video/vertical-aerospace-ceo-stuart-simpson-184405048.html"
 },
 "2026-09|亿维特|09.23–27|订单与合作": {
  "file": "event-photos/article-092-02.webp",
  "article": "https://finance.eastmoney.com/a/202609263884382526.html"
 },
 "2026-11|国内|11.11|供应链": {
  "file": "event-photos/article-097-06.webp",
  "article": "https://www.catl.com/news/10367.html"
 },
 "2026-11|时的科技|11.09|品牌传播": {
  "file": "event-photos/article-tcab-talent.webp"
 },
 "2026-11|时的科技|11.23|品牌传播": {
  "file": "event-photos/article-tcab-routes.webp"
 },
 "2026-11|沃飞长空|11.18|品牌传播": {
  "file": "event-photos/article-aerofugia-wechat.webp"
 },
 "2026-11|亿航智能|11.03–11.05|品牌传播": {
  "file": "event-photos/article-ehang-barcelona.webp"
 },
 "2026-11|Vertical|11.23|适航与技术": {
  "file": "event-photos/article-vertical-powercentre.webp",
  "article": "https://aviationweek.com/aerospace/advanced-air-mobility/vertical-aerospace-completes-bristol-powertrain-facility"
 },
 "2026-11|BETA|11.03|资本与经营": {
  "file": "event-photos/november-beta-q3.webp",
  "article": "https://investors.beta.team/"
 },
 "2026-11|小鹏汇天|11.05–11.10|品牌传播": {
  "file": "event-photos/november-aridge-expo.webp",
  "article": "https://www.thepaper.cn/newsDetail_forward_34412497"
 },
 "2026-11|亿航智能|11.17–11.18|品牌传播": {
  "file": "event-photos/november-ehang-apec.webp",
  "article": "https://www.iicnet.cn/article/11267"
 },
 "2026-11|零界航空|11.10|资本与经营": {
  "file": "event-photos/november-zero-boundary.webp",
  "article": "https://www.36kr.com/p/4063336242549893"
 },
 "2026-11|小鹏汇天|11.22|试飞进展": {
  "file": "event-photos/november-aridge-a868.webp",
  "article": "https://www.ithome.com/1/030/561.htm"
 },
 "2026-11|国际|11.05|监管标准": {
  "file": "event-photos/november-easa-moc.webp",
  "article": "https://www.easa.europa.eu/en/document-library/product-certification-consultations/special-condition-vtol",
  "alt": "EASA 第五批 VTOL 适航符合性方法文件首页"
 }
});

Object.assign(eventPhotos, {
 "2026-10|Vertical|10.15|品牌传播": {"file": "event-photos/vertical-cranfield-lecture.webp", "article": "https://www.youtube.com/watch?v=J04kweM5ue8", "alt": "英国皇家航空学会 Handley Page 讲座官方录像封面"},
 "2026-10|Vertical|10.15–16|订单与合作": {"file": "event-photos/vertical-valo-suppliers.webp", "article": "https://www.airframer.com/news/release/vertical-aerospace-strengthens-supplier-network-with-anh-structure-and-northrop", "alt": "Vertical 供应协议公告所配的 Valo 飞机"},
 "2026-10|Vertical|10.21|适航与技术": {"file": "event-photos/vertical-design-review.webp", "article": "https://verticalmag.com/news/vertical-aerospaces-next-moves-ceo-stuart-simpson-on-certification-growth-and-strategic-partners/", "alt": "Vertical Aerospace 原型机资料图"},
 "2026-10|Vertical|10.22|试飞进展": {"file": "event-photos/vertical-bristow-valo.webp", "article": "https://www.bristowgroup.com/news-media/press-releases/detail/587/vertical-aerospace-to-launch-uks-first-electric-air-taxi", "alt": "Bristow 与 Vertical 合作公告中的 Valo 机型资料图"},
 "2026-11|国内|11.24|地方政策": {"file": "event-photos/cover-chengdu-aerospace.webp", "article": "https://news.ifeng.com/c/8yK7i853SYW", "alt": "成都航空航天产业建圈强链发布活动"},
 "2026-11|国际|11.09|监管准备": {"file": "event-photos/cover-thailand-caat.webp", "article": "https://www.caat.or.th/caat-media/221899/", "alt": "泰国民航局先进空中交通资料图"},
 "2026-10|国际|10.22|监管标准": {"file": "event-photos/cover-us-dot.webp", "article": "https://www.faa.gov/newsroom/faa-releases-draft-design-standards-vertical-flight-facilities", "alt": "美国交通部标识"},
 "2026-09|国内|09.08|地方政策": {"file": "event-photos/cover-hangzhou-policy.webp", "article": "https://www.thepaper.cn/newsDetail_forward_34103463", "alt": "杭州低空经济政策征求意见公告截图"},
 "2026-09|沃飞长空|09.15|品牌传播": {"article": "https://mp.weixin.qq.com/s/3JEnWb65-nnvV8rlGwj1zg"},
 "2026-09|追梦空天|09.03|资本与经营": {"file": "event-photos/cover-dreamfly-df600.webp", "article": "https://www.parkworld.net/Post/8ddcc814b9cb3bd", "alt": "追梦空天 DF600 系列机型资料图"},
 "2026-09|蓝色向量|9月 · 数贸会|订单与合作": {"file": "event-photos/cover-skyla-v30.webp", "article": "https://www.ceweekly.cn/finance/macro/2026/0924/500793.html", "alt": "第五届数贸会上的 SKYLA V30"},
 "2026-09|Joby|09.25|品牌传播": {"file": "event-photos/event-40.webp", "article": "https://www.jobyaviation.com/news/joby-completes-first-ever-fully-autonomous-flight-across-the-united-states", "alt": "Joby J208 跨美国自主飞行资料图"},
 "2026-09|览翌航空|09.04|资本与经营": {"file": "event-photos/cover-lanyii-le200.webp", "article": "https://www.tkww.hk/a/202503/24/AP67e129abe4b0fbda9a167d57.html", "alt": "览翌航空 LE200 机型资料图"},
 "2026-09|广汽高域|9月|资本与经营": {"file": "event-photos/cover-govy-airjet.webp", "article": "https://k.sina.com.cn/article_6152752301_16ebb8cad00101abvg.html", "alt": "广汽高域 GOVY AirJet 机型资料图"},
 "2026-09|国际|09.21|国际合作": {"file": "event-photos/september-note-03.webp", "alt": "国际合作资料卡", "article": "https://www.caac.gov.cn/XWZX/MHYW/202609/t20260921_231764.html"},
 "2026-09|国际|09.02|监管试点": {"file": "event-photos/september-note-04.webp", "alt": "监管试点资料卡", "article": "https://elroyair.com/company/news/press-releases/elroy-air-completes-first-autonomous-and-uncrewed-flights-under-eIPP/"},
 "2026-09|国内|09.28|产业政策": {"file": "event-photos/september-note-05.webp", "alt": "产业政策资料卡", "article": "https://www.miit.gov.cn/zwgk/zcwj/wjfb/tz/art/2026/art_255ea93df118460fa105c46c2f546d9a.html"},
 "2026-09|国内|09.24|地方政策": {"file": "event-photos/september-note-06.webp", "alt": "地方政策资料卡", "article": "https://www.thnet.gov.cn/thdt/tzgg/qtgg/content/post_11019713.html"},
 "2026-09|国内|09.11|地方政策": {"file": "event-photos/september-note-07.webp", "alt": "地方政策资料卡", "article": "https://gaj.beijing.gov.cn/wsgs/2024zcwj/zcfg/202609/t20260914_4862705.html"},
 "2026-09|国内|09.28起|地方政策": {"file": "event-photos/september-note-08.webp", "alt": "地方政策资料卡", "article": "https://www.longyan.gov.cn/gk/flgk/gg/202609/t20260928_2316053.htm"},
 "2026-10|峰飞航空|10月|品牌传播": {"file": "event-photos/september-note-09.webp", "alt": "品牌传播资料卡", "article": "https://de.linkedin.com/company/autoflight-official"},
 "2026-09|亿航智能|09.24|品牌传播": {"file": "event-photos/september-note-10.webp", "alt": "品牌传播资料卡", "article": "https://g.pconline.com.cn/x/2182/21827901.html"},
 "2026-09|Archer|09.22|试飞进展": {"file": "event-photos/archer-salinas-midnight.webp", "alt": "Archer 公布的 Midnight 在萨利纳斯飞行的资料图", "article": "https://investors.archer.com/news/news-details/2026/Archer-to-Showcase-Midnight-Flights-at-2026-California-International-Air-Show-as-Part-of-Its-No-Roads-Flight-Tour/default.aspx"},
 "2026-09|齐飞航空|09.01|适航与技术": {"file": "event-photos/september-note-12.webp", "alt": "适航与技术资料卡", "article": "https://www.ne-time.cn/web/article/39594"}
});

Object.assign(eventPhotos, {
 "2026-11|SkyDrive|11.04|海外进展": {
  "file": "event-photos/november-month-end-goyang.webp",
  "alt": "三方签署备忘录",
  "article": "https://skydrive.co.jp/en/news/73213/"
 },
 "2026-11|SkyDrive|11.26|订单与合作": {
  "file": "event-photos/november-month-end-platform.webp",
  "alt": "运营配套平台示意资料图",
  "article": "https://skydrive.co.jp/en/news/72894/"
 },
 "2026-11|SkyDrive|11.27|海外进展": {
  "file": "event-photos/november-month-end-korea.webp",
  "alt": "韩国运行、维修与培训合作签约",
  "article": "https://skydrive.co.jp/en/news/73341/"
 },
 "2026-11|SkyDrive|11.30|资本与经营": {
  "file": "event-photos/november-month-end-ryobi.webp",
  "alt": "SkyDrive 飞行测试资料图",
  "article": "https://prtimes.jp/main/html/rd/p/000000265.000038857.html"
 },
 "2026-11|国内|11.26|基础设施": {
  "file": "event-photos/november-month-end-weather.webp",
  "alt": "低空气象工作现场会",
  "article": "https://www.sz.gov.cn/szzt2010/szdkjj/dkzx/content/post_13085070.html"
 },
 "2026-11|国内|11.27|地方政策": {
  "file": "event-photos/november-month-end-longhua.webp",
  "alt": "深圳龙华发布会现场",
  "article": "https://www.sz.gov.cn/cn/xxgk/zfxxgj/gqdt/content/post_13089172.html"
 },
 "2026-11|国内|11.27|地方政策|闵行": {
  "file": "event-photos/november-minhang-evtol-policy.webp",
  "alt": "上海闵行低空经济产业政策征求意见资料图",
  "article": "https://zwgk.shmh.gov.cn/mh-xxgk-cms/website/mh_xxgk/qzfgfxwj_wjca/content/a75edc0d-7fca-46a0-a8f2-d771a9e1a462.htm"
 },
 "2026-11|沃飞长空|11.18–11.20|品牌传播": {
  "file": "event-photos/november-month-end-aerofugia-forum.webp",
  "alt": "第二届 eVTOL 适航与运行技术论坛合影",
  "article": "https://www.zidonghua.com.cn/news/exhibition/416690.html"
 },
 "2026-11|易飞智造|11.27|适航与技术": {
  "file": "event-photos/november-month-end-ef7.webp",
  "alt": "EF7 渲染资料图",
  "article": "https://www.ithome.com/1/033/353.htm"
 },
 "2026-11|时的科技|11.30|品牌传播": {
  "file": "event-photos/november-month-end-wise.webp",
  "alt": "36氪低空经济领航企业名册节选",
  "article": "https://www.36kr.com/p/4087446248831617"
 },
 "2026-11|沃飞长空|11.30|品牌传播": {
  "file": "event-photos/november-month-end-wise.webp",
  "alt": "36氪低空经济领航企业名册节选",
  "article": "https://www.36kr.com/p/4087446248831617"
 },
 "2026-11|峰飞航空|11.30|品牌传播": {
  "file": "event-photos/november-month-end-wise.webp",
  "alt": "36氪低空经济领航企业名册节选",
  "article": "https://www.36kr.com/p/4087446248831617"
 },
 "2026-11|沃兰特|11.30|品牌传播": {
  "file": "event-photos/november-month-end-wise.webp",
  "alt": "36氪低空经济领航企业名册节选",
  "article": "https://www.36kr.com/p/4087446248831617"
 },
 "2026-11|亿航智能|11.30|品牌传播": {
  "file": "event-photos/november-month-end-wise.webp",
  "alt": "36氪低空经济领航企业名册节选",
  "article": "https://www.36kr.com/p/4087446248831617"
 }
});

Object.assign(eventPhotos, {
  "2026-12|小鹏汇天|12.03|海外进展": {
    "file": "event-photos/december-aridge-bali.webp",
    "alt": "小鹏汇天在巴厘岛展示飞行",
    "article": "https://www.antarafoto.com/view/2921303/demonstration-of-evtol-aircraft"
  },
  "2026-12|沃兰特|12.01|试飞进展": {
    "file": "event-photos/december-volant-piloted-circuit.webp",
    "alt": "沃兰特 VE25-100 在自贡试飞",
    "article": "https://www.zgm.cn/content/6b0eb5d4076e1"
  },
  "2026-12|亿航智能|12.01–12.03|品牌传播": {
    "file": "event-photos/december-ehang-vt35-bangkok.webp",
    "alt": "亿航 VT35 在曼谷研讨会静态展示",
    "article": "https://www.ehang.com/cn/news/1422.html"
  },
  "2026-12|亿航智能|12.02|试飞进展": {
    "file": "event-photos/december-ehang-eh216-bangkok.webp",
    "alt": "EH216-S 曼谷演示的现场观摩",
    "article": "https://www.ehang.com/cn/news/1422.html"
  },
  "2026-12|亿航智能|12.03|试飞进展": {
    "file": "event-photos/december-ehang-alaire-spain.webp",
    "alt": "亿航参与西班牙 ALAIRE 演练",
    "article": "https://www.ehang.com/news/1427.html"
  },
  "2026-12|SkyDrive|12.01–12.03|订单与合作": {
    "file": "event-photos/december-skydrive-lodd.webp",
    "alt": "SkyDrive 与 LODD 在曼谷签署备忘录",
    "article": "https://skydrive.co.jp/en/news/73380/"
  },
  "2026-12|SkyDrive|12.02|订单与合作": {
    "file": "event-photos/december-skydrive-dusit.webp",
    "alt": "SkyDrive 与都喜集团签约合影",
    "article": "https://skydrive.co.jp/en/news/73392/"
  },
  "2026-12|LODD Autonomous|12.03|适航与技术": {
    "file": "event-photos/december-lodd-hili.webp",
    "alt": "LODD Hili 航空器资料图",
    "article": "https://gulfnews.com/business/aviation/uaes-homegrown-cargo-drone-moves-closer-to-take-off-as-lodd-secures-key-aviation-approval-1.500771171"
  }
});

Object.assign(eventPhotos, {
  "2026-12|SkyDrive|12.03|海外进展": {
    "file": "event-photos/december-skydrive-samui.webp",
    "alt": "SkyDrive 与曼谷航空在 ICAO 先进空中交通研讨会现场合影",
    "article": "https://skydrive.co.jp/en/news/73403/"
  },
  "2026-12|SkyDrive|12.04|海外进展": {
    "file": "event-photos/december-skydrive-miami.webp",
    "alt": "SkyDrive 迈阿密观光飞行概念示意资料图",
    "article": "https://skydrive.co.jp/en/news/73423/"
  }
});

Object.assign(eventPhotos, {
  "2026-12|国内|12.11|监管标准": {
    "file": "event-photos/dec14-caac.webp",
    "alt": "民航局《低空飞行高度描述与转换规范》征求意见稿封面截图",
    "article": "https://www.caac.gov.cn/HDJL/YJZJ/202612/P020261211619988680137.pdf"
  },
  "2026-12|峰飞航空|12.08|适航与技术": {
    "file": "event-photos/dec14-v5000.webp",
    "alt": "珠海航展现场的 V5000 天际龙载人构型",
    "article": "https://jsnews.jschina.com.cn/jsyw/202612/t20261208_s6b17a750e4b0024bc6f1722b.shtml"
  },
  "2026-12|天翎科|12.08|订单与合作": {
    "file": "event-photos/dec14-inflync-photo.webp",
    "alt": "天翎科珠海航展现场的 L600",
    "article": "https://www.thepaper.cn/newsDetail_forward_34674396"
  },
  "2026-12|零重力|12.08|订单与合作": {
    "file": "event-photos/dec14-zero.webp",
    "alt": "零重力珠海展台的 ZG-T6",
    "article": "https://huacheng.gz-cmc.com/pages/2026/12/12/c7d23867d68243f9afb69d16fa416f11.html"
  },
  "2026-12|小鹏汇天|12.09|订单与合作": {
    "file": "event-photos/dec14-aridge.webp",
    "alt": "小鹏汇天与南航通航在珠海签约",
    "article": "https://huacheng.gz-cmc.com/pages/2026/12/10/46cd3e19a3d84e0ea66048761cc9bc6c.html"
  },
  "2026-12|SkyDrive|12.10|品牌传播": {
    "file": "event-photos/dec14-suzuki.webp",
    "alt": "SkyDrive、铃木和 Glydways 联合说明会现场",
    "article": "https://skydrive.co.jp/en/news/73455/"
  }
});

Object.assign(eventPhotos, {
  "2026-12|国内|12.16–12.17|产业标准": {
    "file": "event-photos/dec21-low-altitude-conference.webp",
    "alt": "2026 低空装备产业创新发展大会现场",
    "article": "https://www.miit-eidc.org.cn/art/2026/12/18/art_1644_13062.html"
  },
  "2026-12|Joby|12.14|试飞进展": {
    "file": "event-photos/dec21-joby-dubai.webp",
    "alt": "Joby 电动空中出租车在迪拜运行验证飞行",
    "article": "https://www.jobyaviation.com/news/joby-brings-dubais-air-taxi-network-to-life-with-first-flights-between-dubai-international-airport-and-marina-vertiports"
  },
  "2026-12|Vertical|12.14|适航与技术": {
    "file": "event-photos/vertical-design-review.webp",
    "alt": "Vertical Valo 原型机资料图",
    "article": "https://www.ainonline.com/aviation-news/futureflight/2026-12-14/vertical-completes-critical-design-review-valo-evtol"
  }
});

Object.assign(eventPhotos,{
  "2026-12|国内|12.01|场景开放": {
    "file": "event-photos/dec-chengdu-scenes-21.webp",
    "alt": "成都应用场景机会清单发布现场",
    "article": "https://www.nbd.com.cn/articles/2026-12-01/4664493.html"
  },
  "2026-12|零重力|12.01|品牌传播": {
    "file": "event-photos/dec-zero-gravity-zhuhai-21.webp",
    "alt": "零重力 ZG-ONE 珠海展品资料图",
    "article": "https://m.x-techcon.com/article/217801.html"
  },
  "2026-12|Archer|12.01|订单与合作": {
    "file": "event-photos/dec-archer-midwest-zee-21.webp",
    "alt": "Midwest ATC 合作公告中的机场跑道资料图",
    "article": "https://www.atctower.com/news/midwest-atc-archer-zee-ai"
  },
  "2026-12|国内|12.04|产业基础设施": {
    "file": "event-photos/dec-shunde-verification-fund-21.webp",
    "alt": "顺德超低空飞行器产业合作推进会",
    "article": "https://m.21jingji.com/article/20261204/herald/39fe6c888cf3f3c0bac9b357d8a2d4dc.html"
  },
  "2026-11|国内|11.27|产业基础设施": {
    "file": "event-photos/nov-cafuc-flight-test-training-21.webp",
    "alt": "人民网 2026 大学校长论坛交流现场",
    "article": "https://news.cafuc.edu.cn/info/1012/80940.htm"
  },
  "2026-12|沃飞长空|12.07|品牌传播": {
    "file": "event-photos/dec-aerofugia-zhuhai-booth-21.webp",
    "alt": "沃飞长空珠海展台的 AE200 与应急医疗舱段",
    "article": "https://m.x-techcon.com/article/217801.html"
  },
  "2026-12|览翌航空|12.07|品牌传播": {
    "file": "event-photos/dec-lanyy-zhuhai-booth-21.webp",
    "alt": "览翌航空在珠海航展展出的 LE200",
    "article": "https://m.x-techcon.com/article/217801.html"
  },
  "2026-12|天翎科|12.07|品牌传播": {
    "file": "event-photos/dec-inflync-zhuhai-booth-21.webp",
    "alt": "珠海航展天翎科 L600 展示机",
    "article": "https://www.thepaper.cn/newsDetail_forward_34674396"
  },
  "2026-12|Archer|12.01|适航与技术": {
    "file": "event-photos/dec-archer-gcaa-doa-21.webp",
    "alt": "Archer 设计组织批准公告截图",
    "article": "https://s206.q4cdn.com/823642595/files/doc_news/Archer-Receives-First-of-its-kind-Design-Organization-Approval-from-the-GCAA-the-UAEs-Aviation-Regulator-2026.pdf"
  },
  "2026-12|Eve|12.08|试飞进展": {
    "file": "event-photos/dec-eve-bndes-test-21.webp",
    "alt": "巴西国家开发银行代表与 Eve 工程样机",
    "article": "https://www.luftfahrtmagazin.de/en/drones/eve-air-mobility-showcases-evtol-prototype-during-bndes-visit-in-brazil-296367.html"
  },
  "2026-12|沃飞长空|12.08|订单与合作": {
    "file": "event-photos/dec-aerofugia-ae200-supply-21.webp",
    "alt": "沃飞长空与机载设备供应商签约现场",
    "article": "https://www.aerofugia.com/news/2131232121675882498"
  },
  "2026-12|览翌航空|12.07|订单与合作": {
    "file": "event-photos/dec-lanyii-le200-purchase-21.webp",
    "alt": "珠海航展览翌航空 LE200 展台",
    "article": "https://www.dikongjingji.com.cn/expo/7548.html"
  },
  "2026-12|追梦空天|12.08|适航与技术": {
    "file": "event-photos/dec-dream-df3000-21.webp",
    "alt": "追梦空天 DF3000 旗舰概念机",
    "article": "https://m.sfccn.com/2026/12-11/0MMDE0MDdfMjMzNTE0Mg.html"
  },
  "2026-12|华羽先翔|12.07|品牌传播": {
    "file": "event-photos/dec-huayu-honghu-21.webp",
    "alt": "鸿鹄 AS300 倾转旋翼组件",
    "article": "https://www.cndkw.com/qiye/2728/"
  },
  "2026-12|天翎科|12.08|订单与合作": {
    "file": "event-photos/dec-inflync-l600-order-21.webp",
    "alt": "天翎科与荷兰 AAMG 在珠海签约",
    "article": "https://www.thepaper.cn/newsDetail_forward_34674396"
  },
  "2026-12|齐飞航空|12.08|订单与合作": {
    "file": "event-photos/dec-qifei-w280-21.webp",
    "alt": "齐飞航空珠海展台 W280",
    "article": "https://f.sdnews.com.cn/xx/202612/t20261217_5342032.htm"
  },
  "2026-12|广汽高域|12.08|订单与合作": {
    "file": "event-photos/dec-govy-aircab-partnerships-21.webp",
    "alt": "广汽高域珠海航展签约活动",
    "article": "https://huacheng.gz-cmc.com/pages/2026/12/08/c9515ee8d0c84af1bada1cddcb5e1e3f.html"
  },
  "2026-12|广汽高域|12.08|试飞进展": {
    "file": "event-photos/dec-govy-aircab-demonstration-21.webp",
    "alt": "高域 AirCab 在珠海莲洲公开飞行演示",
    "article": "https://static.cdsb.com/micropub/Articles/202612/7b116cbdaf8c862a661148d647875a76.html"
  },
  "2026-12|蓝色向量|12.08|订单与合作": {
    "file": "event-photos/dec-skyla-v30-preorders-21.webp",
    "alt": "蓝色向量 SKYLA V30 珠海航展展台",
    "article": "https://m.sohu.com/a/1113407687_313745"
  },
  "2026-12|御风未来|12.07|品牌传播": {
    "file": "event-photos/article-062-00.webp",
    "alt": "御风未来 M1 上海进博会资料图",
    "article": "https://finance.eastmoney.com/a/202611103927292697.html"
  },
  "2026-12|Vertical|12.17|订单与合作": {
    "file": "event-photos/vertical-valo-suppliers.webp",
    "alt": "Vertical Valo 机型资料图",
    "article": "https://www.airframer.com/news/release/vertical-aerospace-strengthens-supplier-network-with-anh-structure-and-northrop"
  },
  "2026-12|Archer|12.16|海外进展": {
    "file": "event-photos/dec-archer-gans-zee-21.webp",
    "alt": "GANS 与 Archer 阿布扎比合作现场",
    "article": "https://gans.aero/uaes-leading-air-traffic-control-provider-gans-selects-archers-zee-ai-to-launch-pilot-program-across-abu-dhabi/"
  },
  "2026-12|亿航智能|12.11|资本与经营": {
    "file": "event-photos/dec-ehang-intelligent-financing-21.webp",
    "alt": "亿航智能设备增资协议公告截图",
    "article": "https://www.sec.gov/Archives/edgar/data/1759783/000119312526496760/d138481dex992.htm"
  },
  "2026-12|亿航智能|12.15|资本与经营": {
    "file": "event-photos/dec-ehang-q3-results-21.webp",
    "alt": "亿航第三季度财报收入表截图",
    "article": "https://m.thepaper.cn/newsDetail_forward_34707051"
  },
  "2026-12|峰飞航空|12.17|资本与经营": {
    "file": "event-photos/dec-autoflight-red-chip-restructuring-21.webp",
    "alt": "宁德时代关于参股公司股权重组暨关联交易的公告截图",
    "article": "https://file.finance.sina.com.cn/211.154.219.97:9494/MRGG/CNSESZ_STOCK/2026/2026-12/2026-12-17/9178ACBFF9-26AADEF73386E2F311FB7D963164AB9E.PDF"
  }
});

eventPhotos['2026-12|Joby|12.15|适航与技术']={file:'event-photos/dec28-joby-n549jx.webp',alt:'N549JX 悬停试飞资料图',article:'https://avweb.com/aviation-news/joby-hover-test-planned-passenger-aircraft/'};

Object.assign(eventPhotos,{"2026-12|国际|12.21|国家战略": {"file": "event-photos/australia-aam-2026.webp", "alt": "澳大利亚国家先进空中交通战略封面", "article": "https://www.drones.gov.au/sites/default/files/documents/National%20Advanced%20Air%20Mobility%20Strategy%C2%A0Dec%202026.pdf"}, "2026-12|华羽先翔|12.23|试飞进展": {"file": "event-photos/honghu-as300-dec23.jpg", "alt": "鸿鹄 AS300 新一代样机首飞", "article": "https://finance.sina.com.cn/roll/2026-12-24/doc-inkffsni7538876.shtml"}});

Object.assign(eventPhotos, {
  "2026-12|YIVTOL|12.23|海外进展": {
    "file": "event-photos/dec-yivtol-uae-szero.webp",
    "alt": "YIVTOL 与 LOOTAH Robotics 签约现场",
    "article": "https://www.yivtol.com/newsinfo/yivtol-lootah-robotics-uae-s-zero-delivery-maiden-flight.html"
  },
  "2026-12|峰飞航空|12.29|试飞进展": {
    "file": "event-photos/dec-autoflight-mui-wo-trial.webp",
    "alt": "峰飞 V2000CG 在香港梅窝进行飞行演示",
    "article": "https://www.cnfin.com/gs-lb/detail/20261229/4515494_1.html"
  },
  "2026-12|沃飞长空|12.30|试飞进展": {
    "file": "event-photos/dec-aerofugia-langzhong-ae200.webp",
    "alt": "沃飞 AE200 飞越嘉陵江，沃飞长空供图",
    "article": "https://4g.scdaily.cn/wap/scrb/20261231/1098298.html"
  },
  "2026-12|亿航智能|12.30|海外进展": {
    "file": "event-photos/dec-ehang-sri-lanka-aoc.webp",
    "alt": "斯里兰卡民航局颁发航空运营人证书",
    "article": "https://www.globenewswire.com/news-release/2026/12/30/3428549/0/en/ehang-obtains-first-evtol-air-operator-certificate-outside-china-in-sri-lanka-advancing-commercial-operations-of-its-global-fast-track-program.html"
  }
});
