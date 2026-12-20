# SEO log — liquidationauctioncenter.com

Automated SEO tasks (daily health check, Tue/Fri guide, monthly report) append dated entries here.
Guides already published (don't repeat these topics):
- liquidation-lot-sizes-case-pack-gaylord-pallet-truckload — lot sizes compared
- buying-us-liquidation-pallets-from-canada — Canada: freight, customs broker, CUSMA, GST/HST, Interac
- (2026-11-20 batch) lot profit/cost per unit, auction vs fixed price, tool return pallets, receiving freight/damage claims
- how-to-stock-a-bin-store-liquidation-inventory — bin store stocking: bin-friendly goods, formats, restock-cycle sizing, pull-outs, storefront freight
- liquidation-pallets-for-flea-market-vendors — flea market/swap meet booth stocking: what sells, lot sizes for a booth, weekend stock sizing, sorting, transport without a dock, market calendar
- buying-used-iphones-in-bulk-reseller-checks — phone lots: IMEI/blacklist, Activation Lock, carrier lock, battery/parts history, grading, wipe, Canada

## 2026-11-20 — SEO onboarding
- Added buyer guides: /en/guides and /en/guides/<slug> (English only; /fr/ and /es/ guide URLs 301 to /en/). Source: src/guides.ts. Article + BreadcrumbList JSON-LD, English-only hreflang, listed in sitemap-en.xml with lastmod.
- Fixed: /truckloads was noindex (treated as a filtered view) although it is in the sitemap — now indexable.
- Fixed: home title (96 → ~61 chars) and descriptions over 160 chars in en/fr/es; descriptions now clipped at 160 on a word boundary; short category descriptions extended.
- Lot pages: "Lot N ·" removed from <title> (kept in H1); long titles drop the site-name suffix.
- Placeholder company details ("[Street address]" etc.) hidden from the public footer/contact until real ones are set in src/catalog.ts SITE.
- Optional env vars for verification meta tags: GOOGLE_SITE_VERIFICATION, BING_SITE_VERIFICATION.
- IndexNow key file: /56798b12585e43048e92d02c341c7e41.txt (used to ping Bing/Yandex with new URLs).
- Open (needs Beltus): real address and state of registration; Terms/Privacy still show placeholders.

## 2026-11-20 — Four more buyer guides (catch-up with the older sites)
- Added 4 guides (now 6, same level as Best Liquidation Center): liquidation-lot-profit-cost-per-unit-retail-value (landed cost per unit, est. retail, unsellable allowance); liquidation-auction-vs-fixed-price-lots (auctions vs fixed price — honest about "Auction" being the brand name only); home-depot-tool-return-pallets-what-to-expect (sorting, battery/tool testing, grading, pricing); receiving-liquidation-freight-dock-liftgate-damage-claims (delivery types, inspection, noting damage on the receipt).
- Topics chosen not to overlap Best Liquidation Center's guides (how to buy, returns vs overstock vs shelf pulls, electronics, tools bulk, clothing, toys, shoes). All internal links checked (200), all in sitemap-en.xml, descriptions 140–160 chars, seoTitles ≤ 65.
- Next candidates: Apple/phone case packs (IMEI, activation lock), appliance pallets (freight + testing), bin store stocking, Quebec/French-language buying notes.
- Search Console: domain property sc-domain:liquidationauctioncenter.com verified (DNS TXT google-site-verification in Cloudflare — don't remove it); /sitemap.xml submitted 2026-11-20 (first status "Couldn't fetch" is normal for a new property; the sitemap serves 200 to Googlebot). IndexNow pinged for the guides index + 4 new guides (HTTP 200).
- 2026-11-20: real business address added (1601 Spring St, Greensboro, NC 27403) — footer, contact, privacy, emails, Organization JSON-LD (PostalAddress + telephone).
- 2026-11-20: lot photo galleries — 244 extra photos (up to 4 per lot) drawn from the owner's other pallet sites, re-cropped and colour-adjusted so files differ; near-duplicates and wrong-product matches removed by hand. Product JSON-LD now lists all images.

## 2026-11-21 — on-page audit
- Titles: suffix dropped when the full title would pass 65 chars; titles still over 65 are cut at a word boundary.
- Meta descriptions: under 110 chars are padded with the site tagline; over 160 clipped at a word boundary.
- Search Console: property verified (Cloudflare DNS) and sitemap submitted.

## 2026-11-21 — daily health check
- Local crawl clean (200s, one h1, titles ≤65, descriptions 110–160, canonical/hreflang/og/JSON-LD, internal links and images, robots, sitemaps). No fixes needed.
- IndexNow: full sitemap submitted 2026-11-21 (301 URLs, HTTP 200).

## 2026-11-22 — Lot names cleaned for Google Merchant Center (owner request)
- All 75 lot names/titles (EN/FR/ES) rewritten without retailer or product-brand names; brands stay only in the "inside the lot" lists. Source (e.g. Home Depot returns) is still shown as a separate fact.
- 8 URLs that carried a retailer name renamed with 301s from the old URL (map: `tools/slug-renames.json`).
- New Google product feed: `/feeds/google-us.xml` (59 lots; high counterfeit-risk lots excluded, see `src/feed.ts`).

## 2026-11-22 — Free shipping in the contiguous US (owner decision)
- Owner chose free shipping for Google Merchant Center. Site copy (EN/FR/ES: header bar, how it works, shipping page, FAQ, terms, order emails, feed descriptions) now says standard shipping is free to the 48 contiguous US states; liftgate is an optional extra; Alaska, Hawaii, Puerto Rico and Canada are quoted.

## 2026-11-23 — daily health check
- Local crawl: all 105 sitemap-en URLs + 40 random fr/es URLs — 200s, one h1, titles ≤65, descriptions 110–160, canonical/hreflang/og/JSON-LD, images, robots, sitemaps all OK. Live home + /sitemap.xml 200.
- Fixed: the language menu on English-only guide pages linked to /fr/guides… and /es/guides… (14 internal links that 301 back to /en/). Languages a page doesn't exist in now link to that language's home (/fr/, /es/). Code: language menu in `src/html.ts` (uses `pg.alts`).
- 2026-11-23: contact numbers — calls/SMS +1 (828) 344-8110, WhatsApp +1 (450) 485-9006.

## 2026-11-24 — Tue guide: bin store stocking
- New guide: /en/guides/how-to-stock-a-bin-store-liquidation-inventory — "How to Stock a Bin Store: Choosing Liquidation Inventory That Keeps the Bins Full" (seoTitle 51 chars, description 158). Target keyword: "how to stock a bin store" (+ bin store inventory / liquidation pallets for bin stores). ~1,200 words.
- Angle: buying side only (bin-friendly goods, which formats/categories, sizing orders to the weekly restock cycle, pull-out sorting, storefront freight without a dock) — the ranking B-Stock article is about opening a store and costs; no prices, no guaranteed contents. Not a Best Liquidation Center topic.
- Internal links (all 200 locally): /lots, /lots/general, /lots?type=gaylord, /lots?type=truckload, /truckloads, /lot/mixed-general-merchandise-pallet, /lot/toy-bins-watermelon-gaylords, /shipping, /canada, /order-list?mode=quote + 3 guides. Listed on /en/guides and in sitemap-en.xml.
- Search Console: sc-domain:liquidationauctioncenter.com is not yet available in Windsor.ai (only the older properties are connected) — topic chosen from keyword research.
- Next ideas: flea market sellers' guide (what sells, booth stock from case packs), Amazon/online-return pallets explained (without naming as lot brand), appliance pallets testing & freight, Quebec/French-language buying notes, Texas/Florida regional freight guides.


## 2026-11-24 — WhatsApp number changed (owner decision)
- WhatsApp is now +1 (450) 485-9006 (floating button, contact page, footer, terms EN/FR/ES). Single source: `SITE.whatsapp` in `src/catalog.ts`; the terms text in `src/content.ts` repeats it. Calls/SMS stay +1 (828) 344-8110.

## 2026-11-25 — SEO audit (all sitemap URLs)
**Crawled:** all 302 sitemap URLs (EN/FR/ES) on a local `wrangler dev` (all 200, one <h1> each, titles/descriptions within limits, canonicals + og tags present, JSON-LD valid, no broken internal links or missing images across 1,540 links, robots.txt + sitemaps valid).
**Found & fixed:**
- /lots used the homepage meta description in all three languages (duplicate of /) → new `lotsD` string in src/strings/{en,fr,es}.ts, used as the /lots intro and description (EN 153, FR 150, ES 157 chars).
- The header currency switch (?cur=CAD/USD, a 302 that sets a cookie) was linked from every page → robots.txt now also has `Disallow: /*?cur=` (the link was already rel=nofollow).

## 2026-12-04 — Fri guide: flea market vendors
- New guide: /en/guides/liquidation-pallets-for-flea-market-vendors — "Liquidation Pallets for Flea Market Vendors: How to Stock a Booth That Sells" (seoTitle 62 chars, description 159). Keyword: "liquidation pallets for flea market vendors" (+ flea market inventory, swap meet inventory). ~1,220 words.
- Search Console: SC not available via connector this run — topic from keyword research and the log's "next ideas".
- Competitors/SERP: results are marketplace blog posts (state-by-state flea market pages, electronics-for-swap-meet posts) and generic "what to sell at a flea market" listicles. Gap covered: matching lot formats (case pack → gaylord → pallet) to a booth, sizing stock per market day, weekday sorting, receiving without a dock, market calendar, local sales-tax/market rules. No prices, no guaranteed contents. Not a Best Liquidation Center topic (B has how-to-buy, returns vs overstock, electronics, tools, clothing, toys, shoes, appliances, beauty).
- Internal links (all 200 locally): /lots, /lots?type=casepack, /lot/phone-cases-accessories-gaylord, /lot/toy-gaylord-truck-mix, /lot/dollar-store-mixed-goods-pallet, /lot/small-electronics-gadgets-pallet, /shipping, /order-list?mode=quote + 3 guides. Listed on /en/guides and in sitemap-en.xml.
- Next ideas: Amazon/online-return pallets explained, Quebec/French-language buying notes, Texas/Florida/Southeast regional freight guides, January returns season buying guide, starting a reselling side hustle with case packs.

## 2026-12-05 — daily health check + crawl-waste fix (SC-007)
- Local crawl: all 107 sitemap-en URLs + 40 random fr/es URLs, 1,306 internal links/images: 200s, one h1, titles ≤65, descriptions 110–160, canonical/hreflang/og/JSON-LD, img alt, robots, sitemaps OK. "bid" wording only appears as "no bidding" / in the auction-vs-fixed-price guide (describes other platforms).
- SC-007 (Search Console: ~6,450 faceted filter/sort URLs crawled vs ~300 real pages): filter links on /lots, /lots/<cat> and /truckloads (EN/FR/ES) are now rel="nofollow" whenever they lead to a filtered (noindex) view. Still followable: the clean /lots, /lots/<cat>, /truckloads and single /lots?type=… links. On /lots the category filter now links straight to /lots/<cat> (and no longer to /lots?cat=…). /truckloads links drop the redundant ?type=truckload. Homepage "by source" links (/lots?source=…) are nofollow. robots.txt now disallows /*?*sort=, /*?*source=, /*?*cond=, /*?*cat=, multi-param /lots?…&… and /lots/<cat>?…&…, and /truckloads?… (filtered views only; no URL changed).
- Live: http:// was served as 200 (no https redirect) and www→apex kept http (2 hops); no HSTS / X-Content-Type-Options / frame policy. Worker now sends one 301 from http or www to https://liquidationauctioncenter.com and adds Strict-Transport-Security, X-Content-Type-Options, X-Frame-Options SAMEORIGIN and Referrer-Policy to worker responses; public/_headers does the same for static assets.

## 2026-12-10 — health check (master site check)
- `npm run check` passes. Local crawl (wrangler dev): all 107 sitemap-en URLs + 40 random fr/es URLs, 1,125 internal links/images — all 200, one h1, titles ≤65 and unique, descriptions 110–160, canonical/hreflang/og/JSON-LD OK, img alt OK, robots + sitemaps valid. Guides contain no prices; "bid" wording appears only as "no bidding" or when the auction-vs-fixed-price guide describes other platforms.
- Live: all 303 sitemap URLs 200; 80 random URLs pass the page checks; home/robots/sitemap < 0.5 s; http and www → https apex in one 301; HSTS, nosniff, X-Frame-Options on pages and assets; no mixed content; quote/order list/contact 200; TLS valid to 2027-01-08 (Cloudflare auto-renews). No fixes needed.

## 2026-12-10 — Province buying guides (Canada, 11 guides)
- Owner decision (Dec 10): location articles split by site so they never overlap — B = US states, D (this site) = Canadian provinces/territories, W = metro cities. No per-town doorway pages.
- New `src/province-guides.ts`: /en/guides/buying-liquidation-lots-<province> for ON, QC, BC, AB, MB, SK, NS, NB, NL, PE + one guide for Yukon/NWT/Nunavut (~540–715 words each). Angle: getting US lots into the province (named border crossings and highways), how GST/HST/QST/PST/RST applies to resellers (no rates), climate/receiving, local resale channels, lot formats. Quebec guide covers French-language labelling (OQLF). Links to official tax sites, the cross-border guide, lot sizes guide, /canada, /lots/<cat>, /order-list?mode=quote.
- /en/guides: province guides listed in a separate "Buying lots by province" block (kept out of the newest-guides list); /canada (EN/FR/ES) links to all 11. sitemap-en gets 11 new URLs.
- Competitors on "liquidation pallets <province/city>": B-Stock location pages, Kijiji listings, BBB/closo directories, Direct Liquidation's Canada returns post. None cover border crossing + provincial tax + labelling per province.
- Checks: `npm run check` OK; local wrangler dev: all 11 pages 200, titles ≤65 and unique, descriptions 120–160, no "$"/percent figures, no bidding wording, every internal link 200.

## 2026-12-10 — French Quebec and New Brunswick guides (owner decision)
- Beltus chose French versions for the Quebec and New Brunswick province guides. New `src/guides-fr.ts`; served at /fr/guides/buying-liquidation-lots-quebec and /fr/guides/buying-liquidation-lots-new-brunswick (same slug as English). Other /fr|/es guide URLs still 301 to English as before.
- Guide page now renders FR content when present: html lang fr-CA, canonical /fr/…, hreflang en/fr/x-default on both language versions, inLanguage fr, FR breadcrumbs (Accueil › Canada). sitemap-fr lists the 2 FR guides; sitemap-en adds fr alternates for them. /fr/canada links to the FR versions and marks the others "(en anglais)".
- Content: written in Quebec French (soumission, courriel style), covers Lacolle/Stanstead, TPS/TVQ via Revenu Québec, OQLF labelling; NB covers Woodstock/St. Stephen, TVH, bilingual selling. No prices, no rates, no bidding wording. Official links checked (Revenu Québec FR, ARC FR).
- Checks: `npm run check` OK; local wrangler dev: both FR pages 200 (~780 words QC), all internal links 200, hreflang/canonical correct, redirects unchanged for other guides.

## 2026-12-11 — Fri guide: used iPhones in bulk (Search Console)
- New guide: /en/guides/buying-used-iphones-in-bulk-reseller-checks — "Buying Used iPhones in Bulk: What Resellers Should Check in a Phone Lot" (seoTitle 59 chars, description 156). Keyword: "buy used iPhones in bulk" (+ bulk used/pre-owned/refurbished iPhones, wholesale iPhones). ~1,250 words.
- Source: Search Console (no sheet row waiting). 28 days to Dec 8: 184 query/page rows, previous 28 days 0 rows (site is new). /en/lots/phones collects the biggest cluster of impressions (usa auction iphones 32, apple iphones auction house 25, wholesale auction apple iphones 17, bulk auction refurbished / second-hand / used / pre-owned apple phones 12–15 each) but ranks 60–86 with 0 clicks — no supporting content existed. "liquidation auction" → auction-vs-fixed guide pos 11.9 (22 impr). Guide opens by stating prices are fixed, no bidding, and links that guide.
- SERP/competitors: B-Stock's iPhone returns post (grades A–E, where to buy, selling tips; only a passing mention of clean ESN/FMIP, no carrier lock, battery health or Canada), Phonecheck blog, Alibaba buying guides. Gap covered: per-unit checks (Stolen Phone Checker US / Device Check Canada, Activation Lock at setup, carrier lock in Settings, Battery Health and Parts and Service History), consistent grading, wipe/prep, Canada (unlocked-phone rule, GST/HST). No prices, no guaranteed contents. Not a B topic (B has a general electronics guide; today B published post-holiday returns — avoided).
- Internal links (all 200 locally): /lots/phones, /lots?type=casepack, /lot/iphone-mixed-generations-case-pack, /lot/iphone-16-pro-max-case-pack, /lot/phone-cases-accessories-gaylord, /canada, /lots, /order-list?mode=quote + 3 guides. Listed on /en/guides and in sitemap-en.xml; one h1; canonical OK.
- Next ideas: Spanish-language demand on /es/lots/phones and /es/lots/appliances ("lotes de celulares usados usa", "remate de equipos de cocina") — consider a Spanish guide; appliance pallet testing & freight; PS5/console lots (ps4/ps5 pallets impressions); tablets & laptops returns checks (MDM/iCloud lock).

- 2026-12-11: GA4 lead events added — successful quote/order/contact/wholesale forms send generate_lead, account sign-ups send sign_up. GA tag and consent setup unchanged.

## 2026-12-14 — deep check (master site check) + project of the day
- `npm run check` passes. Local crawl (wrangler dev): all 119 sitemap-en URLs + 40 random fr/es URLs, ~1,300 internal links/images — all 200, one h1, titles ≤65 and unique, descriptions 110–160, canonical/hreflang/og/JSON-LD, img alt, robots + sitemaps OK. "bid" wording only as "Do I have to bid? No" / "Instead of bidding" or in the auction-vs-fixed guide describing other platforms. GA4 G-M839T153TN and the __leadEvents block intact.
- Live: all 317 sitemap URLs 200 (avg 0.03 s); 80 random URLs pass the page checks; home/robots/sitemap < 0.4 s; http and www → https apex in one 301; HSTS, nosniff, X-Frame-Options; no mixed content; quote/contact 200; TLS valid to 2027-01-12.
- Search Console (28 days to Dec 11: 244 query/page/country rows, previous 28 days 0): /en/lots/phones gets most impressions (bulk/wholesale iPhone queries, pos 60–86, 0 clicks); "buy electronics by the pallet" (Canada) → /en/lots/electronics pos 67; Spanish demand on /es/lots/phones ("lotes de celulares", pos 35–50), /es/lots/appliances ("lotes de electrodomésticos", "remate de equipos de cocina"), /es/lots/tools; "liquidation outils" → /fr/lots/tools.
- Fix: category pages now have search-matching <title>s (h1 unchanged) via CAT_TITLE in src/pages.ts — EN phones "Bulk iPhone & Phone Lots", electronics "Electronics Pallets & Gaming Lots"; FR phones "Lots de téléphones et iPhone", tools "Lots d'outils de liquidation"; ES phones "Lotes de celulares y iPhone", appliances "Lotes de electrodomésticos", tools "Lotes de herramientas eléctricas". No "used" wording (phones also include overstock).
- GA4 (28 days): /en 184 sessions, 9% engagement, 1 organic — mostly non-search traffic; watch source. 0 leads recorded in GA4 so far.

## 2026-12-15 — Page improvement: /lots/phones buying notes + FAQ (sheet row 70)
- Source: sheet "Search Demand" row 70 (Opportunity "rising") — "bulk auction refurbished / pre-owned / used apple phones", USA, 45 impressions, pos 71–78, landing /en/lots/phones. Competitor Watch rows 57/58: B-Stock covers grades A–E; nobody pairs it with US/Canada per-unit checks; our category intro was one line.
- /lots/phones (EN, FR, ES): new `src/cat-copy.ts` (per-language category copy, rendered below the lot grid by `category()` in src/pages.ts). ~360-word "Buying bulk iPhone and phone lots" section (fixed price / no bidding, lot formats: case pack, gaylord, pallet; condition labels vs letter grades A–E explained generally; refurbished vs pre-owned/used wording; per-unit checks: IMEI/blacklist, Activation Lock/iCloud, carrier lock, battery health/parts history, function) + 6-question FAQ with FAQPage JSON-LD (skipped on noindex filtered views). New meta descriptions (EN 151, FR 159, ES 153 chars). Titles/h1/URLs unchanged. Links: /lots?type=casepack, /lot/phone-cases-accessories-gaylord, /lot/ipad-macbook-mixed-pallet, the used-iPhone guide (FR/ES link the English guide directly), /order-list?mode=quote. No prices, no condition promises (FAQ says units are IMEI-checked as the lot pages state, buyers should re-check; condition not guaranteed).
- Guide /en/guides/buying-used-iphones-in-bulk-reseller-checks (updated 2026-12-15): grading-terms paragraph (A–E scales not standardised; refurbished vs pre-owned/used vs open box) and a new "US and Canada intake checklist (one row per phone)" section (IMEI/blacklist, Activation Lock, carrier lock incl. Canada unlocked rule, MDM/Remote Management, battery health, parts history, model number/region), ending with a link back to /lots/phones.
- Checks: `npm run check` OK; local wrangler dev: /en|fr|es/lots/phones and the guide 200, one h1, title/description/canonical OK, JSON-LD parses, every link in the new content 200 (93 checked).
- Next ideas: same category-copy block for /es/lots/appliances and /es/lots/tools (Spanish demand in SC), /lots/electronics ("buy electronics by the pallet", Canada), tablets & laptops returns guide (MDM/iCloud lock).

## 2026-12-15 — Gap products added
- Owner goal (Dec 15): add listings for items buyers search for that the catalog lacked; the client sources anything not listed. 14 new lots (1076–1089), all **price on request / sourced to order** (no invented prices, unit counts or stock):
  - Electronics: PS4 console pallet (`ps4-console-pallet`), Xbox Series X|S console pallet (`xbox-series-console-pallet`), Switch console case pack (`switch-handheld-console-case-pack`), headphones & earbuds gaylord (`headphones-earbuds-gaylord`).
  - Phones: Galaxy smartphones case pack (`galaxy-smartphones-case-pack`), mixed-brand Android phones pallet (`unlocked-android-phones-pallet`), tablets case pack (`tablets-mixed-case-pack`), smartwatches & fitness trackers case pack (`smartwatch-fitness-tracker-case-pack`).
  - Appliances: commercial kitchen equipment pallet (`commercial-kitchen-equipment-pallet`; ES "Equipos de cocina comercial", meta "Remate de equipos de cocina…"), small appliance truckload (`small-appliances-truckload`).
  - General: online returns gaylord (`online-returns-gaylord`) and truckload (`online-returns-truckload`), bin store restock gaylord (`bin-store-restock-gaylord`), dollar-store goods truckload (`dollar-store-goods-truckload`).
- Evidence (Search Console, 28 days to Dec 12): "ps4 pallets"/"ps4 pallet" landing on the PS5 lot (pos 47–67), "remate de equipos de cocina" (12 impr, /es/lots/appliances, pos 67), "lotes de celulares (desbloqueados/usados usa)" on /es/lots/phones, "truckload appliance auctions", "dollar general liquidation truckloads", "bin and pallet auction". Gap list from the owner brief (consoles, Samsung/Android, tablets, smartwatches, earbuds, commercial kitchen, returns gaylords/truckloads, bin-store lots).
- Data model: `tools/lots.py` tuples may now carry `price=None`/`units=None` plus optional `about` (≈100–120-word EN/FR/ES description) and `meta` (140–160 chars). `tools/build-data.py` writes `price/retail/units: null`, `about`, `meta`. `Lot.price|retail|units` are `number | null` (`isPriced()` in src/catalog.ts).
- Price-on-request path: card shows "Price on request" + "Request a quote" link (/order-list?add=<slug>&mode=quote, no add-to-order button); lot page has no price/est. retail/cost per unit, a quote button + WhatsApp, buyer checklist, and **no Product JSON-LD** (breadcrumbs only). Order list (public/app.js, v=5): such lots show "Price on request", the "Order" mode is disabled and the list is sent as a quote; /api/order rejects mode=order with a priceless lot (new `quoteOnly` message EN/FR/ES); emails show "Price on request". Price sorts put them last. Merchant Center feed skips them (still 59 items). Existing priced lots unchanged (rebuilt data identical).
- Images: `tools/gen-cards.py` draws language-neutral illustration cards (format + product glyph in site colours) → public/lots/<slug>-sm|md.webp. No product or competitor photos.
- Titles: `fitTitle()` (src/html.ts) now cuts over-65 titles at the last ", " or " — " instead of mid-phrase (fixes dangling "…devoluciones de"); changes the <title> of ~59 existing FR/ES lot pages to the clean "<name> — <format>" form. h1s unchanged.
- Links: /lots/phones copy (EN/FR/ES) links the Galaxy, tablet, smartwatch and Android lots; bin-store guide links the bin-store gaylord, online-returns gaylord and truckload; lot-sizes guide links the online-returns gaylord (both guides `updated: 2026-12-15`). All new lots appear on /lots, their category page, /truckloads (truckloads) and sitemap-en/fr/es.
- Left out (already covered): PS5 (3 lots), laptops (pallet + case pack), power tools truckload, scratch & dent appliances truckload, Apple Watch and AirPods case packs, Walmart-style pallet/truckload, iPad+MacBook pallet.
- Checks: `npm run check` OK; local wrangler dev: all 359 sitemap URLs 200, one h1, titles ≤65 and unique, JSON-LD parses; 42 new pages: descriptions 140–160, canonical OK, no Product markup, no bidding/"in stock" wording; 253 internal links/images on them 200; order list UI (Playwright): quote lot forces quote mode, priced-only list keeps order mode; /api/order order-mode rejection and quote-mode success tested locally.

- 2026-12-17: GA4 WhatsApp tracking — every click on a WhatsApp link (wa.me / api.whatsapp.com) or WhatsApp button now sends the event whatsapp_click (link_url, link_text, page_path). GA tag and consent setup unchanged.

## 2026-12-18 — Fri guide: PS4 & PS5 console pallets (sheet row SD 76)
- New guide: /en/guides/ps4-ps5-console-pallets-reseller-guide — "PS4 and PS5 Pallets: A Reseller's Guide to Buying Console Lots" (seoTitle 53 chars, description 150). Keyword: "ps4 pallets / ps5 pallets" (+ console lots, returned PS5 consoles, PS4 console pallet). ~1,290 words.
- Source: sheet "Search Demand" row 76 (Opportunity "no page") — "ps4 pallets / ps5 pallets", USA, 7 impressions, pos 47–65, landing /en/lot/ps5-console-pallet. Earlier SC (Dec 12): "ps4 pallets"/"ps4 pallet" landing on the PS5 lot.
- SERP/competitors: results for "ps5 pallets" are listing pages (Direct Liquidation mixed gaming-accessory pallets/case packs, Closo lot pages, 888lots single-console listings, Walmart Liquidations video-games category, which requires e-waste compliance to bid) plus UK news stories about returns pallets. No buyer guide on console lots; consumer used-console guides (Swappa) cover account/ban checks but not lot formats, per-serial intake or US/Canada reselling. Gap covered: lot formats (case pack / pallet / truckload / games gaylord), sealed vs returns, PS5 disc vs digital and Slim detachable drive, PS4 demand, 6-step per-console test (serial/model CFI-/CUH-, power/update/HDMI, disc drive, fan/heat, controllers/ports, accounts/online access/factory reset), grading wording, e-waste recycling and provincial environmental handling fees, Canada ordering. Fixed price/no bidding stated. No prices, no guaranteed contents/condition. Distinct from B (B has general electronics + open-box electronics guides, nothing console-specific).
- Internal links (all 200 locally): /lots/electronics, /lot/ps5-console-case-pack, /lot/ps5-console-pallet, /lot/ps4-console-pallet, /lot/ps5-slim-truckload, /lot/video-games-gaylord, /lot/xbox-series-console-pallet, /lot/switch-handheld-console-case-pack, /canada, /lots, /order-list?mode=quote + 4 guides. Listed on /en/guides and in sitemap-en.xml; one h1; canonical OK; JSON-LD parses. `npm run check` OK.
- Product gaps: none new — PS4, Xbox Series and Switch quote-only lots were added Dec 15. Possible later: retro/previous-gen handheld lots, gaming headsets case pack (Direct Liquidation sells many headset/accessory pallets).
- Next ideas: CW 59 (electronics by the pallet Canada — CAD/cross-border section on /lots/electronics, High), CW 58 (/lots/phones lot-format intro — partly done Dec 15), CW 61 Spanish "lotes de celulares desde EE. UU." guide, SD 75 FR truckloads "camion complet" (Quebec delivery).

## 2026-12-21 — Site check (deep)
- `npm run check` passes. Local crawl (wrangler dev): all 134 sitemap-en URLs + 40 random fr/es URLs, 1,238 internal links/images — all 200, one h1, titles ≤65 and unique, descriptions 110–160, canonical/hreflang/og/JSON-LD (no Product without offers), img alt, robots + sitemaps valid, no placeholders. Filtered views noindex as intended. GA4 G-M839T153TN, __leadEvents and __waTrack blocks intact. Bidding wording only as negations ("No bidding", "Do I have to bid? No") or in the auction-vs-fixed guide describing other platforms.
- Live: all 360 sitemap URLs 200 (avg 0.6 s); 80 random URLs pass the page checks (881 links); home/robots/sitemap 200 < 1 s; http and www → https apex in one 301; HSTS, nosniff, X-Frame-Options on pages and assets; no mixed content; lots/quote/contact 200; TLS valid to 2027-01-17; live matches local.
- Fix: /lots/phones FAQ (EN/FR/ES, also in FAQPage JSON-LD) said every phone lot shows a fixed price on its page — wrong since the Dec 15 price-on-request lots (Galaxy, Android, tablets, smartwatches). Now says the fixed price is shown on the page or, for "Price on request" lots, quoted. No price or price-visibility change.
