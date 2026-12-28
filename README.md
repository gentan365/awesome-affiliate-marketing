# Awesome Affiliate Marketing [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

[![License: CC0-1.0](https://img.shields.io/badge/License-CC0%201.0-lightgrey.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)
[![Stars](https://img.shields.io/github/stars/gentan365/awesome-affiliate-marketing?style=social)](https://github.com/gentan365/awesome-affiliate-marketing)
[![Updated](https://img.shields.io/badge/updated-2026--12-blue.svg)](data/affiliate-networks.json)

**English** | [简体中文](README_CN.md)

> A curated, continuously maintained directory of **global affiliate networks, partner management platforms, Amazon off-site creator ecosystems, Shopify plugins, tracking diagnostics, and 2026–2027 industry conferences** — built for DTC brands, SaaS teams, Amazon sellers, and publishers.

---

## About This List

Maintained by **[WaytoAff](https://waytoaff.com/en)** — an independent affiliate marketing intelligence and free diagnostic toolkit. Every third-party resource below uses a clean, direct official URL with zero referral or tracking parameters.

- **Open Datasets**: [107 Affiliate Platforms (CSV)](data/affiliate-networks.csv) · [JSON](data/affiliate-networks.json) · [20 Featured Agencies (CSV)](data/affiliate-agencies-top20.csv) · [JSON](data/affiliate-agencies-top20.json) · [51 Global Conferences 2026–2027 (CSV)](data/conferences-2026-2027.csv) · [JSON](data/conferences-2026-2027.json)
- **Companion Open-Source Projects**: [awesome-amazon-deal-sites](https://github.com/gentan365/awesome-amazon-deal-sites) (83 curated top independent deal websites across 19 markets for Amazon, Walmart, AliExpress & DTC) · [affiliate-link-decoder](https://github.com/gentan365/affiliate-link-decoder) (zero-dependency Lite CLI & starter JS library for 10 publicly documented affiliate tracking parameters)
- **Live Free Web Tools**: [Amazon Off-Site Deal Sites](https://waytoaff.com/amazon-deal-sites) · [Affiliate Link Checker](https://waytoaff.com/en/tools/affiliate-link-checker) · [Media & Affiliate POC Finder](https://waytoaff.com/en/tools/poc-finder) · [107 Networks Comparison](https://waytoaff.com/affiliate-networks)

---

## 30-Second Architecture Selector

Choose your affiliate stack by business model before comparing vendors:

| Business Model | Recommended Architecture | Typical Starting Stack | Key Metric to Watch |
| --- | --- | --- | --- |
| **Mid-to-Large DTC Brand** | Hybrid Partnership Platform or Major Network | impact.com, Awin, CJ Affiliate, Rakuten | Incrementality & coupon leakage |
| **Early-Stage Shopify Store** | Flat-Fee Shopify Plugin | GoAffPro, UpPromote, Shopify Collabs, BixGrow | Zero/low % sales-cut fee |
| **B2B / Subscription SaaS** | Stripe/Paddle-Native SaaS Tracker or PRM | Rewardful, FirstPromoter, Tolt, PartnerStack, Rekomi | Recurring billing webhook & refund clawback |
| **Amazon Brand Seller** | Amazon Attribution / Creator Bridge | Amazon Creator Connections, Levanta, Archer, Wayward, PartnerBoost | Brand Referral Bonus + off-site CVR |
| **European Shopping Expansion** | Certified Google CSS + Regional Networks | Awin, Webgains, Adtraction, Daisycon + Google CSS Partners | CPC margin efficiency in EEA/UK |

### Three Structural Shifts to Watch (as of Dec 2026)

| Shift | Current State | Practical Impact |
| --- | --- | --- |
| **ShareASale Consolidated into Awin** | Legacy ShareASale merchants and publishers migrated onto Awin's unified infrastructure ([Awin](https://www.awin.com)). | Audit legacy `shareasale.com` / `sscid` links to verify active Awin (`awc`) redirects and avoid silent commission loss. |
| **Amazon Off-Site Creator Attribution** | Brands increasingly pair [Amazon Creator Connections](https://advertising.amazon.com/solutions/products/creator-connections) with Attribution/MAAS marketplaces (Levanta, Wayward, Archer, PartnerBoost, CJ Marketplaces). | Publisher links increasingly use Amazon Attribution / MAAS tracking URLs alongside classic `tag=` links; verify live attribution continuity before scaling spend. |
| **Ad Hijacking & Compliance Scrutiny** | Tighter [FTC Endorsement Guides](https://www.ftc.gov/business-guidance/resources/ftc-endorsement-guides-what-people-are-asking), [Google Link Spam Policies](https://developers.google.com/search/docs/essentials/spam-policies#link-spam), and widespread brand-bidding monitoring. | Check URLs where `gclid` coexists with affiliate click IDs, enforce `rel="sponsored"`, and vet unknown creators before sending samples. |

---

## Contents

- [Global Hybrid & Partnership Ecosystems](#global-hybrid--partnership-ecosystems)
- [Global & Traditional Affiliate Networks](#global--traditional-affiliate-networks)
- [Regional Powerhouse Networks](#regional-powerhouse-networks)
- [Sub-Networks & Commerce Media](#sub-networks--commerce-media)
- [Amazon Seller & Off-Site Creator Platforms](#amazon-seller--off-site-creator-platforms)
- [SaaS Affiliate Tracking & PRM Software](#saas-affiliate-tracking--prm-software)
- [Shopify & E-Commerce Affiliate Plugins](#shopify--e-commerce-affiliate-plugins)
- [Featured Affiliate Marketing Agencies (Top 20 OPMs)](#featured-affiliate-marketing-agencies-top-20-opms)
- [Diagnostics, Link Auditing & Research Tools](#diagnostics-link-auditing--research-tools)
- [Industry Directories & Reference Benchmarks](#industry-directories--reference-benchmarks)
- [Global Affiliate Conferences (2026–2027)](#global-affiliate-conferences-20262027)
- [Official Documentation & Standards](#official-documentation--standards)
- [Open Machine-Readable Datasets](#open-machine-readable-datasets)
- [Related Open-Source Projects](#related-open-source-projects)
- [Contributing](#contributing)

---

## Global Hybrid & Partnership Ecosystems

Enterprise platforms unifying affiliate networks, creator partnerships, B2B referrals, and automated contracting.

- [impact.com](https://impact.com) — Full-lifecycle partnership management platform covering affiliates, creators, referrals, and B2B advocates.
- [Partnerize](https://partnerize.com) — Enterprise partnership automation and multi-currency global settlement platform.
- [PartnerStack](https://partnerstack.com) — B2B SaaS ecosystem platform combining affiliate, referral, and reseller channels with a partner marketplace.

## Global & Traditional Affiliate Networks

Established publisher marketplaces offering built-in media discovery, tracking, and consolidated payouts.

- [Awin](https://www.awin.com) — Major global affiliate network strong across Europe and North America (now encompassing legacy ShareASale programs).
- [CJ Affiliate](https://www.cj.com) — Publicis Groupe's flagship global affiliate network known for tier-1 editorial and enterprise retail brands.
- [Rakuten Advertising](https://rakutenadvertising.com) — Global performance network with strong luxury, fashion, and premium content publisher coverage.
- [Admitad](https://www.admitad.com) — Global partner network spanning North America, Europe, CIS, MENA, and cashback ecosystems.
- [Tradedoubler](https://www.tradedoubler.com) — Long-standing European multi-market performance marketing network.
- [TradeTracker](https://tradetracker.com) — International network emphasizing Real Attribution multi-touch commission sharing.
- [Webgains](https://www.webgains.com) — Agile UK and European retail-focused affiliate network.
- [AvantLink](https://www.avantlink.com) — Vertical specialist network for outdoor, sports, tactical, and specialty gear brands in North America and Australia.
- [Commission Factory](https://www.commissionfactory.com) — Leading Australia, New Zealand, and APAC affiliate network (part of Awin Group).
- [Pepperjam (Ascend by Partnerize)](https://www.ascendpartner.com) — Retail-oriented US/EU affiliate platform operated under Partnerize.
- [LinkConnector](https://www.linkconnector.com) — US-based performance network offering Naked Link technology and custom tracking rules.
- [FlexOffers](https://www.flexoffers.com) — Large US aggregator and affiliate network covering retail, finance, and consumer services.
- [Optimise Media](https://www.optimisemedia.com) — Global performance network with deep footprints in the UK, APAC, and Australia.
- [Amazon Associates](https://affiliate-program.amazon.com) — Amazon's first-party global publisher monetization program.
- [eBay Partner Network](https://partnernetwork.ebay.com) — eBay's official direct affiliate program for global marketplace listings.

## Regional Powerhouse Networks

Local leaders essential when expanding beyond English-speaking markets.

### Europe (UK, DACH, Nordic, France, Poland)

- [Adtraction](https://adtraction.com) — Nordic and European partner marketing platform with transparent self-serve and managed models.
- [Daisycon](https://www.daisycon.com) — Benelux and European performance network strong in retail, telecom, and finance.
- [ADCELL](https://www.adcell.de) — German e-commerce affiliate network tailored to DACH mid-market stores.
- [belboon](https://belboon.com) — Established DACH and European performance marketing network.
- [Paid On Results](https://www.paidonresults.com) — Independent UK retail affiliate network popular with SME merchants.
- [Kwanko (NetAffiliation)](https://www.kwanko.com) — French cross-European and LatAm performance network.
- [Effinity (Effiliation)](https://www.effinity.fr) — Long-running French affiliate and performance marketing network.
- [NetSalesMedia](https://netsalesmedia.pl) — Leading Polish e-commerce and multi-touch attribution network.
- [webePartners](https://webepartners.pl) — Polish affiliate network specializing in e-commerce publishers.
- [Affiliate Future](https://www.affiliatefuture.co.uk) — UK-based managed affiliate network across retail and travel.

### Asia-Pacific (Japan, Korea, SEA, Greater China)

- [A8.net](https://www.a8.net) — Japan's largest domestic ASP affiliate network by registered publisher volume.
- [ValueCommerce](https://www.valuecommerce.ne.jp) — Pioneering Japanese affiliate network integrated with Yahoo Japan and major retail loyalty sites.
- [AccessTrade](https://www.accesstrade.ne.jp) — Cross-border CPA/CPS network covering Japan and Southeast Asia.
- [LinkPrice](https://www.linkprice.com) — Leading South Korean domestic CPS/CPA affiliate network.
- [Involve Asia](https://involve.asia) — Southeast Asian commerce affiliate platform covering Shopee, Lazada, and DTC brands.
- [LinkHaitao](https://www.linkhaitao.com) — Cross-border Chinese cashback, coupon, and global e-commerce affiliate platform.
- [Duomai](https://home.duomai.com/en) — Global cross-border CPS network connecting international brands with APAC publishers.
- [vCommission](https://www.vcommission.com) — Major Indian and MENA performance marketing network.

### Latin America & Middle East

- [Afilio](https://www.afilio.com.br) — Major Brazilian enterprise affiliate network and CJ LatAm partner.
- [Lomadee](https://www.lomadee.com.br) — Large Brazilian retail and content-creator affiliate network.
- [Soicos](https://soicos.com) — Latin American performance network covering Spanish-speaking markets.
- [ArabClicks](https://www.arabclicks.com) — Dedicated MENA affiliate network supporting coupon-code and link attribution across GCC markets.

> Looking for all **107 indexed networks** (including regional European/CPA specialists)? Browse the machine-readable [data/affiliate-networks.csv](data/affiliate-networks.csv) or view traffic telemetry & fee breakdowns on [WaytoAff Affiliate Networks](https://waytoaff.com/affiliate-networks).

## Sub-Networks & Commerce Media

One-integration monetization bridges connecting editorial publishers directly to thousands of merchant programs.

- [Skimlinks](https://skimlinks.com) — Commerce content monetization platform aggregating 48,000+ merchant programs for editorial publishers.
- [Sovrn Commerce](https://www.sovrn.com/commerce) — Automated affiliate link conversion and price-comparison suite (formerly VigLink).
- [Connexity](https://www.connexity.com) — Retail commerce media and product-listing performance network.
- [Digidip](https://digidip.net) — Premium invitation-only sub-network focused on editorial publishers in Europe and North America.
- [adMarketplace](https://www.admarketplace.com) — Native search commerce media network powering consumer intent placements.

## Amazon Seller & Off-Site Creator Platforms

Tools bridging Amazon Brand Registry sellers with off-site content publishers and Amazon Attribution / Brand Referral Bonus.

- [Amazon Creator Connections](https://advertising.amazon.com/solutions/products/creator-connections) — Amazon's first-party zero-subscription marketplace for connecting sellers directly with Amazon Influencers and publishers.
- [Levanta](https://levanta.io) — Leading Amazon seller affiliate marketplace built on Amazon Attribution with Awin integration.
- [CJ Marketplaces](https://www.cj.com) — CJ Affiliate's dedicated program helping Amazon brands recruit tier-1 content publishers.
- [PartnerBoost](https://www.partnerboost.com) — Cross-border Amazon and DTC affiliate platform bridging sellers into CJ, Partnerize, Awin, and Tradedoubler.
- [Archer Affiliates](https://www.archeraffiliates.com) — Performance-only Amazon seller affiliate network with zero monthly platform fee (part of Awin).
- [Wayward](https://www.wayward.com) — High-commission creator and editorial commerce platform serving both Amazon and DTC brands.
- [Artemis Ads (Artermise)](https://artemisads.com) — Amazon off-site affiliate and performance platform backed by Moon Commerce Group (Dealmoon).

## SaaS Affiliate Tracking & PRM Software

Self-managed tracking infrastructure for SaaS subscriptions, agencies, and high-volume performance teams.

- [Everflow](https://www.everflow.io) — Enterprise partner marketing and omnichannel attribution tracking SaaS.
- [TUNE](https://www.tune.com) — Customizable S2S postback partner tracking infrastructure (formerly HasOffers).
- [CAKE](https://getcake.com) — Enterprise performance tracking and lead distribution platform.
- [Affise](https://affise.com) — High-throughput performance marketing and affiliate network tracking platform.
- [Scaleo](https://www.scaleo.io) — High-volume affiliate software with real-time anti-fraud and custom reporting.
- [Trackdesk](https://trackdesk.com) — Transparent-tier affiliate tracking and private network SaaS.
- [Rekomi](https://rekomi.com) — Modern SaaS affiliate platform with built-in Payer of Record (PoR) global tax & payout handling.
- [Rewardful](https://www.rewardful.com) — Stripe and Paddle native affiliate tracking built for recurring SaaS products.
- [FirstPromoter](https://firstpromoter.com) — Subscription-focused SaaS referral and affiliate tracker handling upgrades, refunds, and churn.
- [Partnero](https://www.partnero.com) — Flat-fee white-label partner, referral, and newsletter growth platform.
- [Tolt](https://tolt.io) — Modern SaaS affiliate tracker with Stripe/Paddle sync, white-label portals, and 1099 tax support.
- [Tapfiliate](https://tapfiliate.com) — Plug-and-play tracking software serving both SaaS subscriptions and e-commerce stores.
- [Reditus](https://www.getreditus.com) — B2B SaaS affiliate software paired with an integrated SaaS partner marketplace.

## Shopify & E-Commerce Affiliate Plugins

Native store apps tailored to DTC e-commerce workflows, coupon tracking, and post-purchase referrals.

- [GoAffPro](https://goaffpro.com) — Flat-fee Shopify affiliate app with a generous free tier and 0% sales-cut pricing.
- [UpPromote](https://uppromote.com) — Full-featured Shopify affiliate and influencer app with marketplace discovery and auto-payouts.
- [Refersion](https://www.refersion.com) — Mid-to-large DTC affiliate platform offering first-party tracking and tax compliance workflows.
- [Shopify Collabs](https://www.shopify.com/collabs) — Shopify's native zero-monthly-fee app for gifting, creator discovery, and automated payouts.
- [Social Snowball](https://socialsnowball.io) — Post-purchase customer-to-affiliate automation built for high-repeat DTC brands.
- [BixGrow](https://bixgrow.com) — Cost-effective Shopify affiliate and coupon referral app for growing stores.

## Featured Affiliate Marketing Agencies (Top 20 OPMs)

Selected outsourced program management (OPM) agencies spanning cross-border Chinese brands going global, North America, Europe, and Amazon commerce (full **506-agency directory** on [WaytoAff Affiliate Agency Directory](https://waytoaff.com/affiliate-agency-directory) and [data/affiliate-agencies-top20.csv](data/affiliate-agencies-top20.csv)):

- [AffProgramHub (艾飞领)](https://affprogramhub.com) — China's first dedicated affiliate marketing agency (OPM) for Chinese brands going global (FMTC Certified Agency ID: 232), covering both DTC independent stores (impact, Awin, CJ, Rakuten) and Amazon off-site channels (ACC, Levanta, PartnerBoost).
- [Acceleration Partners](https://www.accelerationpartners.com) — Global enterprise partnership and affiliate marketing agency (impact Elite).
- [PartnerCentric](https://www.partnercentric.com) — Leading US independent partner marketing agency (impact Elite, FMTC Premium).
- [Gen3 Marketing](https://gen3marketing.com) — Established full-scale affiliate OPM operating across North America and Europe (impact Elite, FMTC Premium).
- [Silverbean](https://www.silverbean.com) — Independent specialist affiliate agency spanning the UK, Europe, Australia, and North America.
- [Tinuiti](https://tinuiti.com) — Major independent US performance marketing agency covering affiliate, Amazon, and retail media.
- [JEBCommerce](https://www.jebcommerce.com) — Boutique US affiliate OPM focused on transparent reporting and program compliance.
- [AM Navigator LLC](https://www.amnavigator.com) — Independent OPM founded by Geno Prussakov specializing in deep audits, compliance, and program management.
- [DMi Partners](https://www.dmipartners.com) — Philadelphia-based full-service digital growth and affiliate agency (impact Elite) across DTC and Amazon.
- [Dreamday](https://www.dreamday.la) — Impact Elite boutique agency blending Performance PR with editorial commerce affiliate growth.
- [Hamster Garage](https://www.hamstergarage.com) — Boutique OPM founded by former Airbnb growth leaders serving high-AOV tech, SaaS, and consumer brands.
- [New Engen](https://www.newengen.com) — Impact Elite and Levanta ecosystem agency combining LT Partners' OPM heritage with full-funnel growth.
- [Perform[cb]](https://www.performcb.com) — US performance marketing company offering both outcome-based media networks and brand agency management.
- [Power Digital](https://powerdigitalmarketing.com) — Data-driven omnichannel DTC and e-commerce growth agency.
- [Genie Goals](https://www.geniegoals.co.uk) — UK retail digital performance agency strong in Awin and impact fashion/retail affiliate programs.
- [Backbone Media](https://backbonemedia.net) — Premier North American PR and affiliate agency for outdoor, active lifestyle, and specialty gear brands.
- [Fiat Growth](https://fiatgrowth.com) — Impact Elite growth consultancy and OPM focused on FinTech, SaaS, and digital products.
- [Hawke Media](https://hawkemedia.com) — Modular outsourced CMO agency covering DTC affiliate programs and Amazon growth.
- [Front Row Group](https://frontrowgroup.com) — Levanta Premier commerce agency focused on beauty/CPG Amazon management and off-site creator scaling.
- [Pattern](https://pattern.com) — Global e-commerce accelerator and full-funnel Amazon marketplace partner.

## Diagnostics, Link Auditing & Research Tools

Practical utilities for decoding tracking chains, finding media contacts, and auditing compliance.

- [affiliate-link-decoder (Open Source Lite)](https://github.com/gentan365/affiliate-link-decoder) — Zero-dependency MIT-licensed Lite CLI for 10 common public affiliate tracking parameters & UTM parsing offline.
- [WaytoAff Affiliate Link Checker](https://waytoaff.com/en/tools/affiliate-link-checker) — Free web tool to decode affiliate tracking URLs, inspect redirect chains, and detect missing click IDs or `gclid` overlap.
- [WaytoAff POC Finder](https://waytoaff.com/en/tools/poc-finder) — Free domain lookup to identify affiliate partnership managers and commerce editors at media sites.
- [WaytoAff Brand Affiliate Checker](https://waytoaff.com/tools/brand-affiliate-checker) — Check which affiliate networks and Amazon Creator Connections footprints a DTC brand uses.
- [WaytoAff Partner Risk Lookup](https://waytoaff.com/tools/partner-risk) — Pre-partnership risk check to screen overseas influencers and affiliates for public dispute records.
- [WaytoAff Brand Bidding Monitor](https://waytoaff.com/tools/brand-bidding-monitor) — Detect unauthorized affiliate brand-keyword bidding in search results.
- [Meta Ads Library](https://www.facebook.com/ads/library/) — Official searchable database of active ads across Meta platforms for creative and compliance review.
- [TikTok Creative Center](https://ads.tiktok.com/business/creativecenter/) — Official TikTok insights for top-performing affiliate/shop creatives and product trends.
- [BestAffiliatePrograms.cc Publisher Search](https://bestaffiliateprograms.cc/program-owners/find-affiliates) — Finds review sites, newsletters and channels that could promote a brand's product, each with a contact and a draft invitation; the first three are free, more are paid.

## Industry Directories & Reference Benchmarks

Curated reference hubs maintained on WaytoAff for deep-dive market research:

- [107 Affiliate Networks Comparison & Reviews](https://waytoaff.com/affiliate-networks) — Side-by-side fees, fine-print alerts, traffic estimates, and 7 in-depth buyer guides.
- [506 Affiliate Marketing Agencies Directory](https://waytoaff.com/affiliate-agency-directory) — Global OPMs and specialized affiliate management agencies.
- [133 Certified Google CSS Partners Directory](https://waytoaff.com/css-partners) — European Shopping Comparison Service providers for EEA/UK campaigns.
- [129 Top Affiliates & Publishers Directory](https://waytoaff.com/top-affiliate-directory) — Notable cashback, coupon, loyalty, and editorial commerce publishers.
- [100 Creator & Influencer Platforms](https://waytoaff.com/creator-platforms) — Discovery, gifting, and creator commerce tools.
- [521 Affiliate & Performance Marketing Glossary](https://waytoaff.com/marketing-glossary) — Definitions for attribution, PoR, brand bidding, sub-IDs, and tracking specs.

## Global Affiliate Conferences (2026–2027)

Flagship in-person networking events across North America, Europe, MENA, and APAC (full **51-event dataset** in [data/conferences-2026-2027.csv](data/conferences-2026-2027.csv) and [WaytoAff Conferences](https://waytoaff.com/affiliate-conferences)):

| Event | Dates | City | Official Website |
| --- | --- | --- | --- |
| **Affiliate Summit West (ASW) 2026** | 2026-01-12 – 01-14 | Las Vegas, USA | [affiliatesummit.com/west](https://www.affiliatesummit.com/west) |
| **Affiliate World Dubai (AWD)** | 2026-03-04 – 03-05 | Dubai, UAE | [affiliateworldconferences.com/dubai](https://affiliateworldconferences.com/dubai) |
| **TES Affiliate Conference** | 2026-03-09 – 03-12 | Marbella, Spain | [tesaffiliateconferences.com](https://tesaffiliateconferences.com) |
| **PI Live USA** | 2026-04-22 – 04-24 | Hollywood, FL, USA | [performancein.live/usa](https://performancein.live/usa) |
| **MAC Affiliate Conference** | 2026-05-25 – 05-26 | Yerevan, Armenia | [yerevan.affiliateconf.com](https://yerevan.affiliateconf.com) |
| **impact.com Partnerships Experience (iPX)** | 2026-06-09 | Global Tour | [impact.com/partnerships-experience](https://impact.com/partnerships-experience) |
| **Affiliate World Europe (AWE)** | 2026-07-09 – 07-10 | Budapest, Hungary | [affiliateworldconferences.com/europe](https://affiliateworldconferences.com/europe) |
| **Affiliate Summit East (ASE)** | 2026-07-27 – 07-28 | New York, USA | [affiliatesummit.com/east](https://www.affiliatesummit.com/east) |
| **PI Live Europe** | 2026-10-19 – 10-20 | London, UK | [performancein.live/europe](https://performancein.live/europe) |
| **Affiliate World Asia (AWA)** | 2026-12-09 – 12-10 | Bangkok, Thailand | [affiliateworldconferences.com/asia](https://affiliateworldconferences.com/asia) |
| **Affiliate Summit West (ASW) 2027** | 2027-01-26 – 01-28 | Las Vegas, USA | [affiliatesummit.com/west](https://www.affiliatesummit.com/west) |
| **TES Affiliate Conference Spring 2027** | 2027-03-08 – 03-11 | Seville, Spain | [tesaffiliateconferences.com](https://tesaffiliateconferences.com) |

## Official Documentation & Standards

Primary technical and regulatory documentation worth bookmarking:

- [Google Search Link Spam & `rel="sponsored"` Guidelines](https://developers.google.com/search/docs/essentials/spam-policies#link-spam) — Official rules for qualifying affiliate links in HTML.
- [FTC Endorsement Guides](https://www.ftc.gov/business-guidance/resources/ftc-endorsement-guides-what-people-are-asking) — US disclosure requirements for affiliate reviews, influencers, and sponsored content.
- [Amazon Attribution Documentation](https://advertising.amazon.com/solutions/products/amazon-attribution) — Official guide to off-site Amazon conversion tracking and Brand Referral Bonus.
- [Awin Developer Center](https://developer.awin.com) — API documentation, publisher endpoints, and S2S tracking guides.
- [CJ Affiliate Developer Portal](https://developers.cj.com) — GraphQL APIs for commissions, product catalogs, and link search.
- [impact.com API Reference](https://integrations.impact.com) — REST APIs, webhooks, and mobile SDK docs for partner tracking.

## Open Machine-Readable Datasets

All datasets in `data/` are published under **CC0-1.0** for researchers, developers, and AI agents:

| File | Records | Key Columns |
| --- | --- | --- |
| [`data/affiliate-networks.csv`](data/affiliate-networks.csv) / [`.json`](data/affiliate-networks.json) | **107** | `id`, `name`, `category`, `architecture`, `official_website`, `website_domain`, `regions_en`, `regions_zh`, `scenarios`, `zero_sales_cut`, `waytoaff_url` |
| [`data/affiliate-agencies-top20.csv`](data/affiliate-agencies-top20.csv) / [`.json`](data/affiliate-agencies-top20.json) | **20** | `slug`, `name`, `chinese_alias`, `track`, `hq_location`, `regions`, `languages`, `official_website`, `waytoaff_url` |
| [`data/conferences-2026-2027.csv`](data/conferences-2026-2027.csv) / [`.json`](data/conferences-2026-2027.json) | **51** | `slug`, `name`, `short_name`, `organizer`, `region`, `year`, `start_date`, `end_date`, `city`, `country`, `official_website`, `waytoaff_url` |

Validate locally with `node scripts/validate-data.mjs`.

## Related Open-Source Projects

- [gentan365/affiliate-link-decoder](https://github.com/gentan365/affiliate-link-decoder) — Zero-dependency Lite JS/CLI decoder for 10 publicly documented affiliate tracking parameters (maintained alongside this list).
- [gentan365/cross-border-ecommerce-skills](https://github.com/gentan365/cross-border-ecommerce-skills) — Agent skills for cross-border e-commerce research, IP risk checks, and listing workflows.

## Contributing

Pull requests and issue reports are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) before submitting:

- Use clean official URLs only (no `utm_*`, `ref=`, or affiliate tracking links).
- Keep descriptions concise (1 sentence, objective, no marketing hype).
- Disclose affiliation in your PR description if you are submitting your own product.

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=gentan365/awesome-affiliate-marketing&type=Date)](https://star-history.com/#gentan365/awesome-affiliate-marketing&Date)

## License

[![CC0](https://mirrors.creativecommons.org/presskit/buttons/88x31/svg/cc-zero.svg)](LICENSE)

To the extent possible under law, the contributors have waived all copyright and related or neighboring rights to this work under [CC0-1.0](LICENSE).

---

## Need Live Diagnostics or Full Benchmarks?

Everything in this repository is free and self-serve. When you need live redirect-chain inspection, competitor program lookup, or full fee/traffic tables across all 107 platforms:

- **Decode any affiliate link live**: [waytoaff.com/en/tools/affiliate-link-checker](https://waytoaff.com/en/tools/affiliate-link-checker)
- **Find media & affiliate contacts**: [waytoaff.com/en/tools/poc-finder](https://waytoaff.com/en/tools/poc-finder)
- **Explore all 107 platforms & 506 agencies**: [waytoaff.com/affiliate-networks](https://waytoaff.com/affiliate-networks)
- **Chinese Outbound Edition & Community**: [查看中国品牌出海增长联盟资源大全（含 20 家服务商、7 篇实测横评与交流群）](README_CN.md)

If this directory saved you research time, consider starring ⭐ the repo or opening a PR to keep it accurate.
