# 中国品牌出海增长联盟资源大全 | Awesome Affiliate Marketing

[![Awesome](https://awesome.re/badge.svg)](https://awesome.re)
[![License: CC0-1.0](https://img.shields.io/badge/License-CC0%201.0-lightgrey.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)
[![Stars](https://img.shields.io/github/stars/gentan365/awesome-affiliate-marketing?style=social)](https://github.com/gentan365/awesome-affiliate-marketing)
[![持续更新](https://img.shields.io/badge/%E6%9B%B4%E6%96%B0-2026--12-blue.svg)](data/affiliate-networks.json)

[English](README.md) | **简体中文**

> 一份面向**中国品牌出海企业（DTC 独立站 / 亚马逊卖家 / SaaS）**与**海外联盟客（Affiliate / Publisher）**的精选联盟营销资源大全。覆盖全球主流联盟平台、精选 20 家联盟营销服务商（OPM / Agency）、亚马逊站外联盟生态、SaaS 联盟管理软件、Shopify 独立站插件、欧洲 Google CSS 伙伴、反作弊与链接诊断工具，以及 2026–2027 全球联盟行业展会——持续去噪更新，全部采用官方干净链接。

---

## 📮 关于本清单

由 **[WaytoAff（联盟营销人的工作台）](https://waytoaff.com/)** 主理团队（公众号「根谈」）长期维护。清单中所有第三方工具与平台均采用**干净官网直链（零返佣/零追踪参数）**，保持中立客观。

- **开源数据集（直接下载/给 AI 读取）**：[107 家全球联盟平台名录 (CSV)](data/affiliate-networks.csv) · [JSON](data/affiliate-networks.json) ｜ [20 家精选联盟营销服务商 (CSV)](data/affiliate-agencies-top20.csv) · [JSON](data/affiliate-agencies-top20.json) ｜ [51 场全球联盟展会 (CSV)](data/conferences-2026-2027.csv) · [JSON](data/conferences-2026-2027.json)
- **姊妹开源项目**：[awesome-amazon-deal-sites](https://github.com/gentan365/awesome-amazon-deal-sites)（亚马逊｜沃尔玛｜速卖通｜独立站 2027 精选 83 家头部独立 Deal 站）· [affiliate-link-decoder](https://github.com/gentan365/affiliate-link-decoder)（零依赖开源命令行工具，支持 10 个主流平台公开追踪参数与 UTM 离线解析）
- **免费在线诊断工具**：[亚马逊站外 Deal 发帖查询](https://waytoaff.com/amazon-deal-sites) · [联盟链接识别与排错](https://waytoaff.com/tools/affiliate-link-checker) · [品牌联盟平台反查](https://waytoaff.com/tools/brand-affiliate-checker) · [媒体联系人 POC 查找](https://waytoaff.com/tools/poc-finder) · [海外红人合作风险查询](https://waytoaff.com/tools/partner-risk)

---

## ⚡ 30 秒联盟选型速查（先看业务模型再选平台）

| 业务形态 | 推荐架构 | 常见起步组合 | 最容易踩的坑 |
| --- | --- | --- | --- |
| **中大型 DTC 独立站** | 混合伙伴平台 / 头部联盟平台 | impact.com、Awin、CJ Affiliate、Rakuten | 只看 GMV 不看增量，被优惠券/返利站吃掉自然流量归因 |
| **早中期 Shopify 独立站** | 扁平月费 Shopify 插件 | GoAffPro、UpPromote、Shopify Collabs、BixGrow | 没看清“销售额百分比抽成”细则，放量后软件账单暴涨 |
| **中国品牌出海 B2B / 订阅制 SaaS** | Stripe/Paddle 原生追踪或 PRM | Rewardful、FirstPromoter、Tolt、PartnerStack、Rekomi | 缺少订阅升级/退款自动扣回 Webhook，以及美国 1099 报税合规 |
| **亚马逊品牌卖家** | Amazon 官方 + Attribution 生态 | Amazon Creator Connections (ACC)、Levanta、Archer、Wayward、PartnerBoost | 不会复用品牌引流奖励计划（Brand Referral Bonus）拉平佣金成本 |
| **欧洲电商独立站** | 区域强势联盟平台 + Google CSS 伙伴 | Awin、Webgains、Adtraction、Daisycon + 欧洲认证 CSS | 忽略欧盟/英国 Google Shopping CSS 20% 竞价毛利优势 |

### 🧭 2026 中国品牌出海联盟营销三个绕不开的变化

| 变化 | 现状（截至 2026-12） | 对中国品牌出海团队的实操影响 |
| --- | --- | --- |
| **ShareASale 正式并入 Awin** | 原 ShareASale 商家与联盟客迁移整合至 [Awin](https://www.awin.com) 统一平台。 | 排查旧版 `shareasale.com` / `sscid` 推广链接是否正常跳转至 Awin（`awc`），避免静默丢单。 |
| **亚马逊站外联盟进入 Attribution / ACC 时代** | 卖家普遍组合使用官方 [Amazon Creator Connections](https://advertising.amazon.com/solutions/products/creator-connections) 与第三方站外平台（Levanta、Wayward、Archer、PartnerBoost、CJ Marketplaces）。 | 站外推广广泛转向 Amazon Attribution / MAAS 归因体系，放量前需用归因诊断工具核验链接有效性。 |
| **品牌词劫持与红人履约风控常态化** | 欧美对 [FTC 披露规范](https://www.ftc.gov/business-guidance/resources/ftc-endorsement-guides-what-people-are-asking) 与 [Google `rel="sponsored"` 政策](https://developers.google.com/search/docs/essentials/spam-policies#link-spam) 执行趋严，恶意抢投品牌词（Brand Bidding）和寄样失联频发。 | 上线前核查合作方历史争议记录，定期扫描同时出现 `gclid` 与联盟 Click ID 的异常劫持链路。 |

---

## 📑 目录

- [🌐 全球头部混合伙伴平台](#-全球头部混合伙伴平台)
- [🏛️ 欧美主流传统联盟平台](#️-欧美主流传统联盟平台)
- [🗺️ 区域强势联盟平台（欧洲 / 日韩东南亚 / 拉美中东 / 跨境）](#️-区域强势联盟平台欧洲--日韩东南亚--拉美中东--跨境)
- [🔗 二级子平台与内容变现媒体](#-二级子平台与内容变现媒体)
- [📦 亚马逊卖家站外联盟平台](#-亚马逊卖家站外联盟平台)
- [⚙️ SaaS 订阅与企业级联盟追踪软件](#️-saas-订阅与企业级联盟追踪软件)
- [🛍️ Shopify 与独立站联盟插件](#️-shopify-与独立站联盟插件)
- [🏢 精选 20 家联盟营销服务商（OPM / Agency）](#-精选-20-家联盟营销服务商opm--agency)
- [🛠️ 免费诊断、排错与站外调研工具](#️-免费诊断排错与站外调研工具)
- [📊 深度横评与行业数据库延伸阅读](#-深度横评与行业数据库延伸阅读)
- [🎪 2026–2027 全球旗舰联盟展会](#-20262027-全球旗舰联盟展会)
- [📚 官方文档与合规标准](#-官方文档与合规标准)
- [🧩 开源数据集与配套项目](#-开源数据集与配套项目)
- [🤝 贡献与投稿](#-贡献与投稿)

---

## 🌐 全球头部混合伙伴平台

整合传统联盟客、红人 KOL、B2B 渠道与自动化合同清算的一体化商业伙伴平台。

- [impact.com](https://impact.com) — 全球头部全生命周期伙伴管理平台，覆盖联盟、红人、转介与 B2B 渠道。
- [Partnerize](https://partnerize.com) — 面向中大型品牌与跨国零售的企业级伙伴自动化及多币种结算平台。
- [PartnerStack](https://partnerstack.com) — B2B SaaS 首选伙伴生态平台，支持 Affiliate、转介与渠道代理商。

## 🏛️ 欧美主流传统联盟平台

自带成熟海外媒体资源池（评测媒体、Deal 站、返利站、内容博主）的经典联盟平台。

- [Awin](https://www.awin.com) — 全球头部联盟平台，欧美覆盖极广（已合并整合原 ShareASale 体系）。
- [CJ Affiliate](https://www.cj.com) — 阳狮集团旗下顶级联盟平台，以北美一线权威媒体与大牌零售客户著称。
- [Rakuten Advertising](https://rakutenadvertising.com) — 乐天旗下全球联盟平台，在时尚、高端消费品与日本/欧美内容媒体表现突出。
- [Admitad](https://www.admitad.com) — 覆盖欧美、俄罗斯/独联体、中东与返利生态的全球化联盟平台。
- [Tradedoubler](https://www.tradedoubler.com) — 欧洲老牌多国全托管联盟平台。
- [TradeTracker](https://tradetracker.com) — 主打 Real Attribution 全触点分佣归因的欧洲主流联盟平台。
- [Webgains](https://www.webgains.com) — 英欧敏捷型高服务零售联盟平台。
- [AvantLink](https://www.avantlink.com) — 北美与澳洲运动、户外、专业装备类目的垂直头部联盟平台。
- [Commission Factory](https://www.commissionfactory.com) — 澳新及亚太区必选龙头联盟平台（Awin 集团旗下）。
- [Pepperjam (Ascend by Partnerize)](https://www.ascendpartner.com) — 北美零售导向的老牌联盟平台（现归属 Partnerize）。
- [LinkConnector](https://www.linkconnector.com) — 北美老牌联盟平台，支持 Naked Link 与灵活归因规则。
- [FlexOffers](https://www.flexoffers.com) — 北美大型综合联盟与聚合平台，覆盖电商、金融与消费服务。
- [Optimise Media](https://www.optimisemedia.com) — 覆盖英国、亚太与澳洲的综合效果营销联盟平台。
- [Amazon Associates](https://affiliate-program.amazon.com) — 亚马逊官方全球联盟客变现计划。
- [eBay Partner Network](https://partnernetwork.ebay.com) — eBay 官方直营联盟推广计划。

## 🗺️ 区域强势联盟平台（欧洲 / 日韩东南亚 / 拉美中东 / 跨境）

做小语种与本土市场时，往往需要对接当地头部联盟平台才能触达核心本地媒体。

### 欧洲本土（英 / 德法 / 北欧 / 波兰）
- [Adtraction](https://adtraction.com) — 北欧与欧洲主流伙伴营销联盟平台，门槛透明、服务口碑稳健。
- [Daisycon](https://www.daisycon.com) — 荷比卢与欧洲老牌联盟平台，擅长电商、通信与金融。
- [ADCELL](https://www.adcell.de) — 德国中小型独立站高频使用的本土联盟平台。
- [belboon](https://belboon.com) — 德语区（DACH）与欧洲老牌效果营销联盟平台。
- [Paid On Results](https://www.paidonresults.com) — 英国本土独立零售联盟平台，适合中小电商起步。
- [Kwanko (原 NetAffiliation)](https://www.kwanko.com) — 法国老牌跨欧拉美全渠道联盟平台。
- [Effinity (原 Effiliation)](https://www.effinity.fr) — 法国 25 年老牌效果联盟平台。
- [NetSalesMedia](https://netsalesmedia.pl) — 波兰头部电商与多触点归因联盟平台。
- [webePartners](https://webepartners.pl) — 专注电商媒体的波兰本土联盟平台。
- [Affiliate Future](https://www.affiliatefuture.co.uk) — 英国老牌全托管零售与旅游联盟平台。

### 日韩、东南亚与跨境亚太
- [A8.net](https://www.a8.net) — 日本规模最大、注册媒体数居首的本土 ASP 联盟平台。
- [ValueCommerce](https://www.valuecommerce.ne.jp) — 日本老牌零售、Yahoo 生态与高净值积分站联盟平台先驱。
- [AccessTrade](https://www.accesstrade.ne.jp) — 横跨日本与东南亚多国的高转化 CPA/CPS 联盟平台。
- [LinkPrice](https://www.linkprice.com) — 韩国规模领先的老牌本土 CPS/CPA 联盟平台。
- [Involve Asia](https://involve.asia) — 东南亚主流联盟平台，覆盖 Shopee、Lazada 与 DTC 独立站。
- [LinkHaitao](https://www.linkhaitao.com) — 面向跨境返利、优惠券与中国品牌出海企业的中文友好联盟平台。
- [多麦联盟 (Duomai)](https://home.duomai.com/en) — 连接海外电商与亚太推广媒体的综合 CPS 联盟平台。
- [vCommission](https://www.vcommission.com) — 印度及中东地区主流效果联盟平台。

### 拉美与中东
- [Afilio](https://www.afilio.com.br) — 巴西头部企业级效果联盟平台（CJ 拉美独家伙伴）。
- [Lomadee](https://www.lomadee.com.br) — 巴西大型零售与内容创作者联盟平台。
- [Soicos](https://soicos.com) — 覆盖西班牙语拉美市场的效果联盟平台。
- [ArabClicks](https://www.arabclicks.com) — 专注中东海湾地区（GCC）的联盟平台，深度支持优惠码与链接归因。

> 需要查看全部 **107 家联盟平台完整名录、流量规模估算与收费细则对比**？可下载本仓库 [data/affiliate-networks.csv](data/affiliate-networks.csv)，或直接访问交互式筛选工作台：[waytoaff.com/affiliate-networks](https://waytoaff.com/affiliate-networks)。

## 🔗 二级子平台与内容变现媒体

一次接入即可让内容编辑媒体批量对接数万家品牌联盟项目的聚合层。

- [Skimlinks](https://skimlinks.com) — 全球头部内容电商变现聚合平台，覆盖 48,000+ 品牌项目，深受一线英文评测媒体青睐。
- [Sovrn Commerce](https://www.sovrn.com/commerce) — 原 VigLink，自动将文章内普通商品链接转化为联盟追踪链接。
- [Connexity](https://www.connexity.com) — 零售商品列表与内容电商绩效媒体平台。
- [Digidip](https://digidip.net) — 审核严格的精品内容媒体二级联盟平台，聚焦欧美高质量编辑媒体。
- [adMarketplace](https://www.admarketplace.com) — 搜索意图原生商业媒体平台。

## 📦 亚马逊卖家站外联盟平台

专为拥有 Amazon 品牌备案的中国品牌出海卖家设计，结合 Amazon Attribution 与品牌引流奖励（Brand Referral Bonus）做站外放量。

- [Amazon Creator Connections](https://advertising.amazon.com/solutions/products/creator-connections) — 亚马逊官方零月费达人与内容媒体撮合工具，后台直连开启。
- [Levanta](https://levanta.io) — 口碑领先的 Amazon 站外联盟与达人市场（已打通 Awin 生态）。
- [CJ Marketplaces](https://www.cj.com) — CJ 面向亚马逊品牌卖家的专项业务，切入欧美顶级内容媒体。
- [PartnerBoost](https://www.partnerboost.com) — 五五海淘体系跨境 Amazon / DTC 联盟平台，可桥接 CJ/Partnerize/Awin 等大平台。
- [Archer Affiliates](https://www.archeraffiliates.com) — 零月费、纯按成效结算的 Amazon 站外试水型联盟平台（已并入 Awin）。
- [Wayward](https://www.wayward.com) — 兼顾 DTC 独立站与 Amazon 卖家的北美内容高佣合作平台。
- [Artemis Ads (Artermise)](https://artemisads.com) — Dealmoon 旗下亚马逊站外联盟与绩效营销平台。

## ⚙️ SaaS 订阅与企业级联盟追踪软件

适合订阅制 SaaS、技术团队自建联盟体系或代理商高频追踪。

- [Everflow](https://www.everflow.io) — 企业级伙伴营销与全渠道归因追踪 SaaS，反作弊与报表能力极强。
- [TUNE](https://www.tune.com) — 原 HasOffers，老牌 S2S Postback 追踪基建与自建联盟平台引擎。
- [CAKE](https://getcake.com) — 企业级效果追踪、自建平台与线索分发软件。
- [Affise](https://affise.com) — 面向联盟平台运营商与高频买量团队的高并发追踪 SaaS。
- [Scaleo](https://www.scaleo.io) — 支持高吞吐实时反作弊与白标定制的企业级追踪软件。
- [Trackdesk](https://trackdesk.com) — 阶梯定价透明的新一代自建联盟追踪 SaaS。
- [Rekomi](https://rekomi.com) — 内置 Payer of Record（PoR）全球财税与打款代办能力的现代 SaaS 联盟平台。
- [Rewardful](https://www.rewardful.com) — Stripe / Paddle 原生直连的订阅制 SaaS 联盟起步首选。
- [FirstPromoter](https://firstpromoter.com) — 专注订阅制 SaaS 的老牌引擎，完整处理升降级、续费与退款扣回。
- [Partnero](https://www.partnero.com) — 扁平月费、0 抽成的白标伙伴与客户转介平台。
- [Tolt](https://tolt.io) — 基础档即包含白标门户与美国 1099 报税支持的现代 SaaS 追踪工具。
- [Tapfiliate](https://tapfiliate.com) — 兼顾 SaaS 订阅与电商独立站的轻量化即插即用追踪软件。
- [Reditus](https://www.getreditus.com) — 自带 B2B SaaS 推广员市场、支持免费起步的联盟软件。

## 🛍️ Shopify 与独立站联盟插件

开箱即用对接 Shopify 订单、自动生成专属折扣码与分佣结算。

- [GoAffPro](https://goaffpro.com) — 扁平月费、0% 销售额抽成的高性价比 Shopify 联盟插件，免费档非常实用。
- [UpPromote](https://uppromote.com) — Shopify 应用商店高分全能插件，带内置联盟市场与自动打款。
- [Refersion](https://www.refersion.com) — 面向中大型 DTC 品牌的电商联盟平台与第一方数据追踪方案。
- [Shopify Collabs](https://www.shopify.com/collabs) — Shopify 官方原生零月费红人寄样与联盟分佣插件。
- [Social Snowball](https://socialsnowball.io) — 主打购后自动转化买家为推广员的 DTC 裂变联盟插件。
- [BixGrow](https://bixgrow.com) — 面向成长型独立站的扁平月费优惠码与联盟追踪插件。

## 🏢 精选 20 家联盟营销服务商（OPM / Agency）

面向需要外包搭建、海外媒体拓展、全案托管或合规审计的中国品牌出海团队，精选 20 家代表性机构（含中国本土与欧美/亚马逊头部服务商；完整 **506 家服务商名录**见 [WaytoAff 联盟营销服务商目录](https://waytoaff.com/affiliate-agency-directory) 与 [data/affiliate-agencies-top20.csv](data/affiliate-agencies-top20.csv)）：

### 中国品牌出海专项服务商
- [AffProgramHub（艾飞领）](https://affprogramhub.com) — **中国首家专注中国品牌出海联盟营销服务商**（FMTC 认证 Agency ID: 232），总部位于深圳，同时打通 DTC 独立站（impact / Awin / CJ / Rakuten）与亚马逊站外（ACC / Levanta / PartnerBoost）全案代运营、技术接入测试与企业内训。

### 全球与欧美头部独立 OPM / 全案机构
- [Acceleration Partners](https://www.accelerationpartners.com) — 全球化企业级联盟与伙伴营销代理巨头（impact Elite），覆盖欧美亚太跨国品牌。
- [PartnerCentric](https://www.partnercentric.com) — 美国头部独立伙伴营销服务商（impact Elite / FMTC Premium），以控制流量增量与精细化代运营著称。
- [Gen3 Marketing](https://gen3marketing.com) — 北美与欧洲老牌大规模联盟代运营 OPM（impact Elite / FMTC Premium 认证）。
- [Silverbean](https://www.silverbean.com) — 横跨英国/欧洲、澳洲与北美的老牌独立联盟营销专家机构。
- [Tinuiti](https://tinuiti.com) — 美国头部独立全渠道绩效营销集团，同时覆盖独立站联盟、亚马逊与零售媒体。
- [JEBCommerce](https://www.jebcommerce.com) — 北美老牌精品独立联盟代运营机构，强调透明报表与合规管理。
- [AM Navigator LLC](https://www.amnavigator.com) — 联盟营销权威作者 Geno Prussakov 创立，专注深度项目审计、反作弊治理与独立托管。
- [DMi Partners](https://www.dmipartners.com) — 费城资深数字增长机构（impact Elite），兼顾 DTC 联盟与亚马逊站外增长。
- [Dreamday](https://www.dreamday.la) — 专注「Performance PR + 权威编辑内容联盟」的 impact Elite 新锐精品机构。
- [Hamster Garage](https://www.hamstergarage.com) — 前 Airbnb 增长团队创立，专注高客单科技、SaaS 与消费品牌的精品 OPM。
- [New Engen](https://www.newengen.com) — 整合老牌 OPM（LT Partners）的 impact Elite 与 Levanta 生态服务商。
- [Perform[cb]](https://www.performcb.com) — 兼具效果营销平台与品牌联盟代运营（Agency）双重基因的美国机构。
- [Power Digital](https://powerdigitalmarketing.com) — 数据驱动的全渠道 DTC 与电商增长营销机构。
- [Genie Goals](https://www.geniegoals.co.uk) — 英国知名数字零售绩效代理，擅长 Awin / impact 时尚与百货零售联盟运营。
- [Backbone Media](https://backbonemedia.net) — 北美户外运动、露营装备与生活方式领域的顶级 PR + 联盟媒体代理。
- [Fiat Growth](https://fiatgrowth.com) — 聚焦 FinTech、SaaS 与高客单互联网产品的 impact Elite 增长咨询与代运营机构。
- [Hawke Media](https://hawkemedia.com) — 模块化外包 CMO 增长机构，覆盖独立站联盟与亚马逊多渠道运营。

### 亚马逊站外与全域电商加速服务商
- [Front Row Group](https://frontrowgroup.com) — 聚焦美妆与消费品亚马逊全案与站外创作者放量的 Levanta Premier 伙伴。
- [Pattern](https://pattern.com) — 全球大型电商加速平台与亚马逊全域运营服务商。

## 🛠️ 免费诊断、排错与站外调研工具

日常排查链接丢单、寻找海外媒体商务（BD）与防骗风控的实操工具。

- [affiliate-link-decoder（本仓库开源基础版）](https://github.com/gentan365/affiliate-link-decoder) — MIT 开源基础版 CLI 工具，支持 10 个常见公开追踪参数与 UTM 本地离线解析（30+ 平台深度识别与重定向排查见下方在线工具）。
- [WaytoAff 联盟链接识别工具](https://waytoaff.com/tools/affiliate-link-checker) — 免费一键解析推广链接所属联盟平台、核心归因参数、丢单风险与疑似 `gclid` 广告劫持线索。
- [WaytoAff 品牌联盟平台查询](https://waytoaff.com/tools/brand-affiliate-checker) — 反查竞品 DTC 独立站及亚马逊 ACC 正在合作的联盟平台与佣金区间。
- [WaytoAff 合作负责人查找 (POC Finder)](https://waytoaff.com/tools/poc-finder) — 输入海外媒体域名，快速定位联盟商务（Affiliate Manager）或编辑联系人。
- [WaytoAff 红人/合作风险查询](https://waytoaff.com/tools/partner-risk) — 寄样或预付款前免费查海外红人/联盟客的公开争议与避雷记录。
- [WaytoAff 品牌词竞价监控](https://waytoaff.com/tools/brand-bidding-monitor) — 排查联盟客是否违规抢投你品牌的 Google 搜索广告位。
- [Meta Ads Library](https://www.facebook.com/ads/library/) — Meta 官方广告资料库，免费查竞品在投素材与社媒合规情况。
- [TikTok Creative Center](https://ads.tiktok.com/business/creativecenter/) — TikTok 官方爆款素材、达人带货与热门商品洞察中心。
- [BestAffiliatePrograms.cc 推广伙伴搜索](https://bestaffiliateprograms.cc/program-owners/find-affiliates) — 帮助品牌查找可能推广其产品的评测网站、通讯和频道，附联系方式与邀请邮件草稿；前三个免费，更多需付费。

## 📊 深度横评与行业数据库延伸阅读

为了保持 GitHub 仓库轻量可读，详细的收费陷阱拆解、实测对比数据与交互式筛选工作台托管在 WaytoAff 官网，按需自取：

- **专题数据库**：[107 家联盟平台对比](https://waytoaff.com/affiliate-networks) · [506 家联盟营销服务商名录](https://waytoaff.com/affiliate-agency-directory) · [133 家欧洲 Google CSS 伙伴](https://waytoaff.com/css-partners) · [129 家头部联盟媒体名录](https://waytoaff.com/top-affiliate-directory) · [100 个中国品牌出海联盟情报](https://waytoaff.com/china-brands-affiliate) · [521 条联盟营销术语词典](https://waytoaff.com/marketing-glossary)
- **7 篇实测横评**：
  - [亚马逊卖家 5 大联盟平台实战横评（ACC / Levanta / CJ / Archer / PartnerBoost）](https://waytoaff.com/affiliate-networks/reviews/amazon-seller-affiliate-platforms-guide)
  - [Shopify 6 款主流联盟插件边界与真实抽成拆解](https://waytoaff.com/affiliate-networks/reviews/best-shopify-ecommerce-affiliate-software)
  - [欧美 5 大传统联盟平台实战选型手册](https://waytoaff.com/affiliate-networks/reviews/global-affiliate-networks-buyers-guide)
  - [北美 135 位一线专家调研复盘：impact / CJ / Rakuten / Awin 真实口碑](https://waytoaff.com/affiliate-networks/reviews/north-america-affiliate-platform-benchmark)
  - [2026 SaaS 联盟管理软件 8 强实战横评（Webhook / 退款扣回 / 1099）](https://waytoaff.com/affiliate-networks/reviews/best-saas-affiliate-software-2026)
  - [看穿“不限点击”联盟软件的 8 个隐性成本瓶颈](https://waytoaff.com/affiliate-networks/reviews/unlimited-clicks-affiliate-software)
  - [Rekomi 深度测评：Payer of Record 财税全包如何帮成长型 SaaS 控本](https://waytoaff.com/affiliate-networks/reviews/rekomi-vs-enterprise-affiliate-cost)

## 🎪 2026–2027 全球旗舰联盟展会

中国品牌出海团队谈一线海外媒体、见联盟经理与找 Agency 的核心线下场（完整 **51 场展会数据**见 [data/conferences-2026-2027.csv](data/conferences-2026-2027.csv) 与 [WaytoAff 全球联盟展会导航](https://waytoaff.com/affiliate-conferences)）：

| 展会名称 | 时间 | 城市 | 官网 |
| --- | --- | --- | --- |
| **Affiliate Summit West (ASW) 2026** | 2026-01-12 – 01-14 | 美国 · 拉斯维加斯 | [affiliatesummit.com/west](https://www.affiliatesummit.com/west) |
| **Affiliate World Dubai (AWD)** | 2026-03-04 – 03-05 | 阿联酋 · 迪拜 | [affiliateworldconferences.com/dubai](https://affiliateworldconferences.com/dubai) |
| **TES Affiliate Conference** | 2026-03-09 – 03-12 | 西班牙 · 马贝拉 | [tesaffiliateconferences.com](https://tesaffiliateconferences.com) |
| **PI Live USA** | 2026-04-22 – 04-24 | 美国 · 佛罗里达 | [performancein.live/usa](https://performancein.live/usa) |
| **MAC Affiliate Conference** | 2026-05-25 – 05-26 | 亚美尼亚 · 埃里温 | [yerevan.affiliateconf.com](https://yerevan.affiliateconf.com) |
| **impact.com Partnerships Experience (iPX)** | 2026-06-09 | 全球多城巡回 | [impact.com/partnerships-experience](https://impact.com/partnerships-experience) |
| **Affiliate World Europe (AWE)** | 2026-07-09 – 07-10 | 匈牙利 · 布达佩斯 | [affiliateworldconferences.com/europe](https://affiliateworldconferences.com/europe) |
| **Affiliate Summit East (ASE)** | 2026-07-27 – 07-28 | 美国 · 纽约 | [affiliatesummit.com/east](https://www.affiliatesummit.com/east) |
| **PI Live Europe** | 2026-10-19 – 10-20 | 英国 · 伦敦 | [performancein.live/europe](https://performancein.live/europe) |
| **Affiliate World Asia (AWA)** | 2026-12-09 – 12-10 | 泰国 · 曼谷 | [affiliateworldconferences.com/asia](https://affiliateworldconferences.com/asia) |
| **Affiliate Summit West (ASW) 2027** | 2027-01-26 – 01-28 | 美国 · 拉斯维加斯 | [affiliatesummit.com/west](https://www.affiliatesummit.com/west) |

## 📚 官方文档与合规标准

- [Google 搜索链接垃圾政策与 `rel="sponsored"` 规范](https://developers.google.com/search/docs/essentials/spam-policies#link-spam) — 站长与媒体标注联盟链接的官方准则。
- [美国 FTC 代言与联盟披露指南](https://www.ftc.gov/business-guidance/resources/ftc-endorsement-guides-what-people-are-asking) — 欧美测评、红人带货与联盟披露的法定合规要求。
- [Amazon Attribution 官方文档](https://advertising.amazon.com/solutions/products/amazon-attribution) — 亚马逊站外流量归因与品牌引流奖励说明。
- [Awin 开发者文档](https://developer.awin.com) · [CJ 开发者平台](https://developers.cj.com) · [impact.com API 文档](https://integrations.impact.com) — 几大头部联盟平台官方 API 与 S2S 追踪文档。

### 可直接复制的实操检查字段

| 检查场景 | 建议核对的核心字段 |
| --- | --- |
| **新签联盟平台评估** | 架构类型（联盟平台/SaaS/插件）、固定月费、交易抽成 %、最低保底消费、合同锁定期、结算币种、1099/VAT 税务处理 |
| **联盟链接上线验收** | 最终落地页状态码、Click ID 是否完整透传、是否存在 `gclid` 与联盟参数混用、是否允许移动 App 端跳回 |
| **合作红人/媒体风控** | 域名真实自然流量、历史合作争议记录、联系方式与官网域一致度、优惠码防外泄规则 |

## 🧩 开源数据集与配套项目

- **[gentan365/affiliate-link-decoder](https://github.com/gentan365/affiliate-link-decoder)** — 零依赖基础版开源联盟链接解析器（10 个公开基础参数 + UTM，MIT 协议）
- **[data/affiliate-networks.csv](data/affiliate-networks.csv)** / **[.json](data/affiliate-networks.json)** — 107 家全球联盟平台结构化公开索引（CC0-1.0）
- **[data/affiliate-agencies-top20.csv](data/affiliate-agencies-top20.csv)** / **[.json](data/affiliate-agencies-top20.json)** — 20 家精选联盟营销服务商公开索引（CC0-1.0）
- **[data/conferences-2026-2027.csv](data/conferences-2026-2027.csv)** / **[.json](data/conferences-2026-2027.json)** — 51 场全球联盟行业展会日程（CC0-1.0）

## 🤝 贡献与投稿

欢迎中国品牌出海同行、联盟营销服务商、SaaS 工具作者与联盟客提交 PR 补充优质平台/工具，或提 Issue 反馈失效链接！提交规范详见 [CONTRIBUTING.md](CONTRIBUTING.md)：

```markdown
- [名称](https://example.com) — 一句客观中文说明（20–40 字，讲清它解决什么问题）。
```

> 要求：仅收干净官方链接，严禁带 `utm_*`、`ref=` 等返佣或追踪参数；如提交自家产品或服务商，请在 PR 描述中诚实说明身份。

## 📈 Star History

[![Star History Chart](https://api.star-history.com/svg?repos=gentan365/awesome-affiliate-marketing&type=Date)](https://star-history.com/#gentan365/awesome-affiliate-marketing&Date)

## 📜 开源协议

本清单与 `data/` 数据集采用 [CC0-1.0](LICENSE) 协议，欢迎自由使用、二次整理与分发。

---

## 🙋 免费工具与中国品牌出海联盟交流圈

以上清单全部可以自助上手。如果你在实操中需要查竞品联盟平台、排查丢单链接、找海外媒体联系人，或想和中国品牌出海企业方 / 联盟客一线交流：

> 免费直接用：[联盟链接识别工具](https://waytoaff.com/tools/affiliate-link-checker) · [品牌联盟平台反查](https://waytoaff.com/tools/brand-affiliate-checker) · [红人合作避雷查询](https://waytoaff.com/tools/partner-risk) · [107 家联盟平台完整对比](https://waytoaff.com/affiliate-networks) · [506 家服务商名录](https://waytoaff.com/affiliate-agency-directory)

欢迎扫码关注公众号「根谈」或添加微信交流中国品牌出海联盟实操 👇

<table align="center">
  <tr>
    <td align="center" width="50%"><img src="assets/qr-gentan.jpg" width="170" alt="公众号 根谈"><br><b>公众号 · 根谈</b><br><sub>海外联盟营销 · 中国品牌出海增长实操拆解</sub></td>
    <td align="center" width="50%"><img src="assets/qr-wechat.png" width="170" alt="WaytoAff 微信交流"><br><b>WaytoAff · 微信交流</b><br><sub>品牌方渠道群 · 联盟客交流 · 工具反馈</sub></td>
  </tr>
</table>

如果这份清单对你有帮助，欢迎点一颗 ⭐ Star 支持，也欢迎提 PR 一起完善！
