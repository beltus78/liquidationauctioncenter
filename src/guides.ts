// Buyer guides (SEO articles). English only — served at /en/guides and /en/guides/<slug>;
// other languages redirect there. The automated SEO task appends new guides to GUIDES.
//
// Body format (simple markdown): "## " / "### " headings, blank line between paragraphs,
// "- " bullet lists, "1. " numbered lists, **bold**, [text](/path). Internal paths are written
// WITHOUT the language prefix (e.g. /lots/tools, /how-it-works) — the renderer adds /en.
// Every internal link must point to a page that exists (see src/index.ts route()).
// Never write prices, guaranteed contents/condition, invented statistics or reviews.

import { PROVINCE_GUIDES } from "./province-guides";
import { GUIDES_FR } from "./guides-fr";

/** French version of a guide, if one exists (served at /fr/guides/<slug>). */
export const guideFr = (slug: string) => GUIDES_FR[slug];

export type Guide = {
  slug: string;
  title: string; // H1
  seoTitle?: string; // full <title> used as-is, ≤ 65 chars (otherwise the H1 + " | Liquidation Auction Center")
  description: string; // meta description, 140–160 chars
  excerpt: string; // 1–2 sentences for the guides index
  published: string; // YYYY-MM-DD
  updated?: string; // YYYY-MM-DD
  /** "province" = Canadian location guide, listed separately on /en/guides. */
  region?: "province";
  body: string;
};

export const GUIDES: Guide[] = [
  {
    slug: "liquidation-lot-sizes-case-pack-gaylord-pallet-truckload",
    title: "Case Pack, Gaylord, Pallet or Truckload? How to Choose a Liquidation Lot Size",
    seoTitle: "Liquidation Lot Sizes: Case Pack, Gaylord, Pallet or Truckload",
    description: "Case packs, gaylords, pallets and truckloads compared: unit counts, freight, storage and risk, so resellers can pick the right liquidation lot size.",
    excerpt: "The same merchandise can be bought four ways. Here is how unit count, freight, storage space and risk change as lots get bigger — and which size suits which kind of reseller.",
    published: "2026-11-20",
    updated: "2026-12-15",
    body: `Most liquidation buyers start by choosing a category — tools, electronics, toys — and only later realise that the **size of the lot** matters just as much. The same returned power tools can arrive as a small carton, a tall gaylord box, a wrapped pallet or a full trailer. Each format changes what you pay per unit, what freight costs, how much room you need and how much risk you carry.

This guide walks through the four lot sizes we sell and who each one fits best.

## The four formats at a glance

- **Case pack** — a sealed master carton or small box of similar items. Easiest to store and the lowest total spend.
- **Gaylord** — a large corrugated box (usually around 48 × 40 inches at the base) packed loose on a pallet. Holds many smaller or mixed items.
- **Pallet** — merchandise stacked and shrink-wrapped on a standard 48 × 40-inch pallet, often still in retail boxes.
- **Truckload** — a full 53-foot trailer, typically 22–26 pallets, for buyers with warehouse space and steady sales channels.

Every lot on our [catalogue](/lots) shows the approximate unit count, the estimated retail value and the cost per unit, so you can compare formats side by side.

## Case packs: the low-risk starting point

Case packs suit new resellers, eBay and Facebook Marketplace sellers, and anyone testing a category before committing. Because the items are usually similar (for example one model of earbuds or one tool line), it is easier to research resale prices before you buy.

What to weigh:

- Cost per unit is usually higher than in a pallet or truckload of the same goods.
- Freight per unit is higher too, although a carton can often travel by parcel or be combined with other lots.
- Fewer units means less room for one or two defective items to be absorbed.

## Gaylords: volume without the full pallet stack

A gaylord is the classic "mystery box" format for smaller merchandise — phone accessories, cosmetics, small kitchen items, toys. Items are packed loose, so you get a high piece count in one footprint.

What to weigh:

- Sorting takes time. Plan space and hours to open, test, clean and list items.
- Contents are mixed by nature, so expect variety in brands, sizes and condition.
- A gaylord ships as one pallet space, which keeps freight predictable.

Browse current [gaylord lots](/lots?type=gaylord) to see typical unit counts, or ask for an [unsorted online-returns gaylord](/lot/online-returns-gaylord).

## Pallets: the reseller workhorse

Pallets are the format most store owners, flea-market vendors and bin-store operators buy repeatedly. Larger items — appliances, power tool kits, home goods — usually come this way.

What to weigh:

- Cost per unit drops noticeably compared with case packs.
- You need a way to receive a pallet: a loading dock, a forklift or pallet jack, or a liftgate delivery.
- Shipping is free to the 48 contiguous US states; our [shipping page](/shipping) explains delivery options and how freight to Canada, Alaska, Hawaii and Puerto Rico is quoted.

## Truckloads: lowest cost per unit, highest commitment

Truckloads are for established buyers who move volume every week — bin stores, discount retailers, exporters and wholesalers who split loads for smaller resellers. See current [truckload lots](/truckloads).

What to weigh:

- The biggest total spend, and the most units to sell before your cash comes back.
- You need dock access and warehouse space for 20+ pallets.
- Delivery is scheduled directly with you as a full truckload (FTL) shipment.

## How to choose: four questions

1. **How fast do you sell?** Buy a size you can turn into cash within your normal cycle — a month is a common target for smaller sellers.
2. **Where will it go?** Measure your storage space and check how you can receive freight before you order.
3. **How much sorting can you handle?** Loose gaylords take more labour than boxed pallets of a single product line.
4. **Do you know the category?** Start small in a category you have not sold before; scale up in categories you know.

## Condition still matters at every size

Lot size does not change what is inside. Customer returns, overstock and shelf pulls behave differently whatever the format — returns need testing, overstock is usually new. Every lot page states its condition type, and our [how it works](/how-it-works) page explains what each one means. Liquidation stock is sold as described and without guarantees on individual items, so price your resale plan with some allowance for units you cannot sell.

## Ready to compare lots?

Filter the [full catalogue](/lots) by lot size and category, add the lots you want to your order list and either check out with a fixed price or [request a quote](/order-list?mode=quote) if you want freight priced first. Questions about which size fits your business? [Contact us](/contact) and we will help you choose.`,
  },
  {
    slug: "buying-us-liquidation-pallets-from-canada",
    title: "Buying US Liquidation Pallets from Canada: Freight, Customs, GST/HST and Payment",
    seoTitle: "Buying US Liquidation Pallets in Canada: Customs & GST/HST",
    description: "A practical guide for Canadian resellers buying liquidation pallets from US suppliers: freight, customs brokers, GST/HST, CAD pricing and Interac payment.",
    excerpt: "Most liquidation stock in North America comes from US retailers. Here is what Canadian buyers should plan for — freight, the customs broker, GST/HST and paying in a way that suits you.",
    published: "2026-11-20",
    body: `Canada has a fast-growing community of liquidation resellers — bin stores in Ontario, flea-market vendors in Quebec, online sellers in Alberta and BC. Most of the supply, though, comes from US retailers and their return centres. Buying across the border is very doable, but it adds a few steps that domestic US buyers never think about.

This guide covers what to plan for when you order liquidation lots from the US and have them delivered to a Canadian address.

## 1. Prices: USD versus CAD

Liquidation lots are usually priced in US dollars. On our site, visitors in Canada see prices converted to Canadian dollars for convenience; the exact amount you pay is confirmed in your order or quote confirmation. When you compare suppliers, make sure you compare like for like — one site's CAD price against another's, or both in USD.

## 2. Freight across the border

Pallets and gaylords usually travel to Canada by **LTL (less-than-truckload) freight**, and full trailers as **FTL**. Cross-border freight costs more than a domestic US shipment, so a few habits make a real difference:

- **Combine lots.** Two or three pallets on one shipment usually cost less per pallet than the same pallets sent separately.
- **Know your delivery type.** A business with a loading dock gets the lowest rate. Residential delivery or a site without a dock needs a liftgate truck, which adds a fee.
- **Expect longer transit.** Cross-border LTL typically takes several business days longer than a domestic US delivery. Our [shipping page](/shipping) lists our current estimates.

## 3. Customs and the customs broker

Every commercial shipment entering Canada has to be declared to the Canada Border Services Agency (CBSA). In practice, most buyers use a **customs broker** — often arranged through the freight carrier — who files the paperwork and pays duties and taxes on your behalf, then bills you.

What the broker needs from the seller:

- A **commercial invoice** describing the goods, their value and country of origin.
- The buyer's name, address and, for businesses, the CRA **business number** with an import-export account.

We send cross-border lots with a commercial invoice and the details your broker needs. Brokerage fees, duties and taxes are paid by the buyer, and we estimate them in your quote so they are not a surprise.

## 4. Duties: does CUSMA apply?

Goods that qualify as originating under CUSMA (the Canada–United States–Mexico Agreement) can often enter Canada duty-free. But liquidation stock is made all over the world — a pallet of US-returned electronics may be manufactured in Asia — and the trade agreement looks at where goods were made, not where they were bought. Ask about country of origin for the specific lot, and let your broker confirm the duty treatment before you commit to a large order.

## 5. GST, HST, QST and PST

GST is charged on most goods imported into Canada, normally collected through the broker when the shipment clears. How the provincial portion works — HST in participating provinces, QST in Quebec, PST in BC, Saskatchewan and Manitoba — depends on your province and whether your business is registered. If you buy to resell, input tax credits may allow a registered business to recover GST/HST paid. Your accountant can confirm what applies to you; for budgeting, include the tax in your landed cost from the start.

Our checkout includes a GST/HST number field for Canadian businesses so your details appear on the paperwork.

## 6. Paying for a cross-border order

Wire transfer works from any Canadian bank but can carry fees on both sides. Many Canadian buyers prefer **Interac e-Transfer** for smaller orders. On our site, Canadian buyers can choose Interac e-Transfer or wire; orders over a set amount are paid by wire only. Payment instructions are sent by email with your confirmation, and you choose a pay-by date within three days.

## 7. Work out your landed cost

Before ordering, add everything up so your resale plan is realistic:

- Lot price (in CAD)
- Freight to your door
- Brokerage fee
- Any duty that applies
- GST (and any provincial tax you cannot recover)

Divide the total by the approximate unit count and you have a **landed cost per unit** you can compare against local resale prices.

## Start with lots that travel well

Dense, boxed merchandise — power tools, small appliances, sealed electronics — tends to carry its cross-border freight better than bulky low-value goods. Browse our [Canada page](/canada) or the full [catalogue](/lots), add lots to your order list and [request a quote](/order-list?mode=quote) to see freight to your postal code before you pay. Questions about a specific lot's origin or paperwork? [Contact us](/contact).

*This guide is general information, not tax or customs advice. Rules change; confirm current requirements with the CBSA, a licensed customs broker or your accountant.*`,
  },
  {
    slug: "liquidation-lot-profit-cost-per-unit-retail-value",
    title: "How to Work Out Profit on a Liquidation Lot: Cost per Unit, Retail Value and Recovery",
    seoTitle: "Liquidation Lot Profit: Cost per Unit, Retail Value & Recovery",
    description: "How resellers estimate profit on a liquidation lot: landed cost per unit, what estimated retail really means, realistic resale prices and unsellable units.",
    excerpt: "A low lot price is only half the story. This is the simple worksheet experienced resellers use to turn a lot listing into a landed cost per unit and a realistic profit range.",
    published: "2026-11-20",
    body: `Every lot on a liquidation site shows three numbers: the lot price, an estimated retail value and a unit count. New buyers tend to compare the first two and stop there. Experienced resellers ignore the headline gap and work out **what each sellable unit actually costs them once it is on their shelf** — and what it will realistically sell for.

This guide walks through that calculation step by step. It uses no real prices; plug in the numbers from the lot you are looking at.

## Step 1: Start from landed cost, not lot price

The lot price is what you pay us. Your real cost is the **landed cost** — everything you spend until the goods are ready to sell:

- the lot price
- freight to your door (LTL or truckload; see [shipping](/shipping))
- liftgate, residential or appointment fees if your address needs them
- for Canadian buyers, customs brokerage, duty where it applies and GST/HST (see [buying from Canada](/canada))
- your own handling: unloading, testing, cleaning, photographing and listing

Add those together and divide by the unit count. That is your **landed cost per unit**, and it is the number that decides whether a lot is a good buy.

## Step 2: Read "estimated retail" for what it is

Estimated retail is the typical shelf price of the merchandise when new. It is useful for comparing lots of the same kind — a gaylord of returned tools against a pallet of returned tools — but it is **not** what you will sell the items for. Liquidation goods are usually resold below retail, and returned items sell further below retail than sealed overstock.

A practical way to use it: estimate what share of retail you normally achieve in your sales channel for that condition, based on your own past sales. A buyer selling sealed overstock on a marketplace will get a different share than a bin store selling tested returns at a flat price.

## Step 3: Allow for units you cannot sell

Customer returns always include some items that are damaged, incomplete or not worth repairing. Shelf pulls and overstock have far fewer. Be honest about this in your worksheet:

1. Count on a share of units being sold for parts, bundled cheaply or written off.
2. Use your own history with the same condition and category — not a hopeful guess.
3. Price the "good" units on what they sell for after testing, not on their best-case price.

Our lot pages describe each condition — **customer returns**, **new overstock**, **shelf pulls** and **mixed** — so you can match the allowance to the lot. See [how it works](/how-it-works) for what each condition usually means.

## Step 4: Put it together

A simple worksheet for any lot:

1. Landed cost ÷ unit count = landed cost per unit.
2. Expected sellable units = unit count minus your allowance for unsellable units.
3. Expected revenue = sellable units × your realistic average selling price.
4. Expected gross profit = expected revenue − landed cost − marketplace and payment fees.

If the result only works when every unit sells at your best price, the lot is too thin. If it still works with a cautious allowance, it is worth a closer look.

## Step 5: Compare lot sizes on the same basis

Bigger lots usually bring the cost per unit down, but they also bring more freight, more storage and more units to process before you see your money back. Our guide to [lot sizes](/guides/liquidation-lot-sizes-case-pack-gaylord-pallet-truckload) explains the trade-offs. Run the same worksheet for a [gaylord](/lots?type=gaylord), a pallet and a [truckload](/truckloads) of similar goods and compare the landed cost per unit and the time it will take you to sell through.

## Common mistakes

- **Comparing lots by retail value alone.** Two lots with the same estimated retail can have very different condition mixes.
- **Forgetting freight.** On small lots, freight can be a large part of the landed cost.
- **Ignoring your own time.** Testing and listing returned electronics takes far longer than restocking sealed overstock.
- **Buying outside your channel.** A great appliance lot is a poor buy if you have nowhere to sell large items.

## Ask before you buy

If a number on a listing is unclear, ask us. We can tell you what a lot type usually contains and help with a freight estimate before you commit — [request a quote](/order-list?mode=quote) or [contact us](/contact).`,
  },
  {
    slug: "liquidation-auction-vs-fixed-price-lots",
    title: "Liquidation Auctions vs Fixed-Price Lots: Which Is Better for Resellers?",
    seoTitle: "Liquidation Auctions vs Fixed-Price Lots for Resellers",
    description: "Bidding on liquidation auctions or buying fixed-price lots? How price certainty, fees, timing and planning differ, and which suits which reseller.",
    excerpt: "Auctions can look cheaper, fixed-price lots can look simpler. Here is what really changes between the two — total cost, timing, fees and how easy it is to plan your stock.",
    published: "2026-11-20",
    body: `There are two common ways to buy liquidation merchandise in the US and Canada: **bidding on auctions** run by marketplaces and retailers, or **buying lots at a fixed price** from a wholesaler. Despite our name, Liquidation Auction Center sells at fixed prices — there is no bidding. This guide explains the difference honestly so you can choose the right channel for your business, including when an auction might suit you better.

## How liquidation auctions work

On an auction platform, each lot is listed for a set period and buyers place bids. The highest bid wins when the timer ends. Many platforms add a **buyer's premium** or other fees on top of the winning bid, and freight is usually quoted or charged separately.

What auctions do well:

- Occasional bargains when few people bid on a lot.
- Direct access to a single retailer's returns stream on some platforms.

What makes them harder:

- **You don't know the final price** until the auction closes, so planning a budget across several lots is difficult.
- **Fees add up**: premiums, platform fees and freight can change the real cost a lot.
- **Timing is out of your hands** — you may win nothing for weeks, then several lots at once.
- Competitive categories, such as electronics and tools, often attract many bidders.

## How fixed-price lots work

With a fixed-price wholesaler you see a price, choose a lot and either order it or ask for a quote. On our site, each lot shows a "from" price, unit count, estimated retail and cost per unit; you add lots to an [order list](/order-list), choose a payment method and pay-by date, and we confirm availability and the delivered total before you pay. See [how it works](/how-it-works).

What fixed-price buying does well:

- **Price certainty** before you commit, so you can plan cash flow.
- **Repeatable buying**: if a lot type sells well for you, you can order it again.
- **One delivered total** with freight confirmed in writing.

What to keep in mind:

- You will not get the occasional "won it for almost nothing" auction result.
- Popular lot types can sell out between restocks.

## Comparing the true cost

Whichever route you use, compare lots on **landed cost per unit**, not on the headline price or winning bid. For an auction, add the bid, every fee and freight; for a fixed-price lot, add the lot price and freight. Our guide to [working out profit on a lot](/guides/liquidation-lot-profit-cost-per-unit-retail-value) shows the full worksheet.

## Which one suits you?

- **Bin stores and discount shops** that need a steady flow of stock every week usually prefer fixed-price lots, because they can plan deliveries and budget.
- **Marketplace sellers testing a new category** can start with smaller fixed-price lots such as case packs or gaylords — see [lot sizes](/guides/liquidation-lot-sizes-case-pack-gaylord-pallet-truckload) — before committing to bigger loads.
- **Experienced buyers with spare time and storage** sometimes mix both: fixed-price lots for core stock, auctions for opportunistic extras.
- **Exporters and larger resellers** usually want [truckloads](/truckloads) at an agreed price with a confirmed pickup or delivery date.

## Questions to ask any seller

- Is the price final, or are there premiums and fees on top?
- Who arranges freight, and is the freight cost confirmed before payment?
- What condition is the merchandise, and what does that condition usually include?
- What happens if a delivery arrives damaged? (Ours is explained on the [returns and claims](/returns) page.)

If you would like a lot recommended for your channel, [tell us what you sell](/contact) and where you are based.`,
  },
  {
    slug: "home-depot-tool-return-pallets-what-to-expect",
    title: "Home Depot Tool Return Pallets: What's Inside and How to Test Before You Resell",
    seoTitle: "Home Depot Tool Return Pallets: What's Inside & How to Test",
    description: "What Home Depot tool return pallets usually contain, how to sort, test and grade cordless tools and batteries, and how to price returns for resale.",
    excerpt: "Tool returns are one of the most popular liquidation categories in North America. Here is what typically arrives on a Home Depot return pallet and a simple process for testing and grading it.",
    published: "2026-11-20",
    body: `Returned tools from big-box home improvement stores are a favourite with resellers: well-known brands, steady demand from contractors and DIYers, and items that are often barely used. They also need more work than sealed stock, because every unit has to be checked. This guide covers what a **tool return pallet** usually contains and how to process one efficiently.

*Retailer and brand names describe where merchandise was sourced or what it contains. We are not affiliated with or endorsed by these companies.*

## What a tool return pallet usually contains

Contents vary from load to load, but return pallets from home improvement retailers commonly include:

- cordless drills, impact drivers and combo kits
- batteries and chargers, sometimes sold separately
- saws, grinders, sanders and multi-tools
- outdoor power equipment such as trimmers and blowers
- hand tools, tool storage and accessories

Our [tool lots](/lots/tools) show the typical items and the condition for each lot, along with the source — for example [Home Depot lots](/lots?source=homedepot). Exact contents are never guaranteed for return loads.

## Why items come back

Customers return tools for many reasons: they bought the wrong model, the project finished early, the box was opened but the tool never used, or the item was faulty. That is why a return pallet is a **mix** — some units are like new, some need a missing part, and some don't work.

## A simple testing and grading process

1. **Sort on arrival.** Separate sealed boxes, opened-but-complete items, and loose or incomplete tools.
2. **Check batteries first.** Charge every battery with a matching charger and check it holds a charge. Set aside swollen, cracked or damaged batteries — don't charge or sell them.
3. **Power test each tool.** Run every function: speeds, clutch settings, forward and reverse, lights, blade or chuck movement. Listen for grinding and check for burning smells.
4. **Check for completeness.** Compare against the box or the manufacturer's spec sheet: guards, side handles, bits, cases, manuals.
5. **Grade honestly.** A simple scale works well: *New/sealed*, *Open box – complete*, *Used – tested working*, *For parts*.
6. **Record serials** if you plan to resell on marketplaces, so you can match returns from your own customers.

## Pricing returned tools

Price each grade differently. Sealed units usually sell closest to market price; tested open-box items sell below that; tools without batteries ("bare tools") sell to buyers who already own the battery platform. Kits can often be worth more split up — tool, battery and charger listed separately — if your channel supports it.

Before buying, run the numbers with your own expected prices and an allowance for units you can't sell — our [profit worksheet](/guides/liquidation-lot-profit-cost-per-unit-retail-value) shows how.

## Choosing the right lot size

- **Case packs and gaylords** are a good way to try tool returns without committing to a full load.
- **Pallets** suit shops and marketplace sellers with space for testing.
- **Truckloads** suit established resellers and exporters — see [truckloads](/truckloads).

Not sure which fits? Read our guide to [lot sizes](/guides/liquidation-lot-sizes-case-pack-gaylord-pallet-truckload).

## Safety and compliance

Follow the manufacturer's safety instructions when testing. Lithium-ion batteries need care: store them away from heat, don't sell damaged packs, and follow carrier rules if you ship them to your customers.

Ready to look? Browse [tool lots](/lots/tools) or [ask for a quote](/order-list?mode=quote) on a specific lot.`,
  },
  {
    slug: "receiving-liquidation-freight-dock-liftgate-damage-claims",
    title: "Receiving a Liquidation Pallet or Truckload: Dock, Liftgate, Inspection and Damage Claims",
    seoTitle: "Receiving Liquidation Freight: Liftgate, Inspection & Claims",
    description: "Receiving liquidation pallets and truckloads in the US and Canada: delivery types, liftgate, what to check before you sign and how to report freight damage.",
    excerpt: "The few minutes when the truck arrives decide whether a freight problem can be fixed. Here is how to prepare for delivery, inspect pallets and note damage correctly.",
    published: "2026-11-20",
    body: `Buying the right lot is only part of the job. **How you receive it** matters too: the right delivery type avoids extra fees, and a careful inspection before you sign protects you if a pallet arrives damaged. This guide covers LTL pallets and full truckloads delivered across the US and Canada.

## Choose the right delivery type when you order

When you place an order or ask for a quote on our [order list](/order-list), you choose a delivery type. Choose the one that matches your address — a wrong choice can mean a failed delivery or extra charges from the carrier.

- **Business with a loading dock.** The trailer backs up to your dock and pallets are unloaded with a pallet jack or forklift. Usually the simplest and lowest-cost option.
- **Business without a dock (liftgate).** The truck uses a hydraulic liftgate to lower each pallet to the ground. You need a flat, hard surface and a pallet jack to move pallets inside.
- **Residential delivery.** Possible for many pallet orders, but carriers usually add residential and liftgate fees, and large trucks may not reach every street.
- **Pickup.** Collect from the warehouse with your own truck or carrier, by appointment.

Full **truckloads** normally need a loading dock or a forklift able to unload a trailer. See [truckloads](/truckloads) and our [shipping page](/shipping).

## Before the truck arrives

- Make sure someone is available during the delivery window and has the order number.
- Clear a path and space for the pallets.
- Have a pallet jack ready for liftgate deliveries.
- Keep your phone on — drivers often call ahead.

## Inspect before you sign

The driver will ask you to sign the **delivery receipt** (the proof of delivery). Before signing:

1. **Count the pallets** and compare with your order confirmation.
2. **Walk around each pallet.** Look for crushed corners, torn or missing stretch wrap, broken pallet boards, leaking or wet boxes and signs of tipping.
3. **Photograph everything** — each side of each pallet — before it is broken down.
4. **Write any problem on the receipt** before you sign: for example "1 pallet wrap torn, corner crushed". A clean signature with no notes makes later freight claims much harder.

Don't refuse a delivery without contacting us first, unless the freight is obviously destroyed.

## After you unload

- Keep all packaging and pallets until you have checked the contents.
- Check for hidden damage as soon as possible.
- Report any transport damage, missing pallets or a clearly wrong load to us promptly with your order number, photos and a copy of the signed receipt. Our time limits and the full process are on the [returns and claims](/returns) page.

Remember that customer-return lots naturally contain some damaged or non-working items — that is part of the condition, not freight damage. Our guide on [working out profit on a lot](/guides/liquidation-lot-profit-cost-per-unit-retail-value) explains how to allow for them.

## Canadian deliveries

Shipments into Canada also clear customs before final delivery, and your customs broker may need your business details. Our guide to [buying from Canada](/guides/buying-us-liquidation-pallets-from-canada) covers the paperwork.

## Questions?

If you're unsure which delivery type fits your address, tell us when you [request a quote](/order-list?mode=quote) — we'll confirm the delivered total and delivery options before you pay.`,
  },
  {
    slug: "how-to-stock-a-bin-store-liquidation-inventory",
    title: "How to Stock a Bin Store: Choosing Liquidation Inventory That Keeps the Bins Full",
    seoTitle: "How to Stock a Bin Store with Liquidation Inventory",
    description: "How to stock a bin store with liquidation lots: which categories suit bins, how much to order per restock cycle, sorting before drop day and planning freight.",
    excerpt: "A bin store lives or dies on fresh product every restock day. This guide covers which lots work in bins, how to size orders to your weekly cycle and what to pull out before items hit the floor.",
    published: "2026-11-24",
    updated: "2026-12-15",
    body: `A bin store sells on one promise: every restock day, the bins are full of things nobody has picked through yet. Shoppers come back because the mix changes, not because any single item is special. That makes buying inventory the hardest part of running one. Order too little and the floor looks picked over by mid-week. Order the wrong kind of lot and you fill bins with items that are too big, too fragile or too valuable to sell at a flat bin price.

This guide is about the buying side: which liquidation formats and categories suit bins, how to size orders to your cycle, and what to sort out before anything reaches the floor.

## What makes merchandise "bin-friendly"

Not every returned or overstock item belongs in a bin. Before you buy, picture each type of item being dug through by dozens of shoppers. Bin-friendly goods tend to be:

- **Small to medium in size** — items that fit in a bin without blocking everything underneath them.
- **Sturdy** — packaged toys, home goods, small kitchen items, beauty products, phone accessories and apparel survive handling; glassware and loose electronics often don't.
- **Varied** — a bin with fifty different things is more fun to search than a bin with fifty copies of the same thing.
- **Low to mid value per piece** — items worth far more than your top bin price are better sold separately (see "pull-outs" below).

Bulky goods like furniture, large appliances or ride-on toys are not bin stock, but many bin store owners sell them on a separate "big items" shelf or wall at individual prices.

## Which liquidation formats suit a bin store

Most bin stores buy one of three formats:

- **Mixed general merchandise pallets.** Online-return and big-box pallets carry the kind of variety bins need. Browse the [general merchandise lots](/lots/general) to see how the mix is described — for example our [online-return mixed merchandise pallet](/lot/mixed-general-merchandise-pallet).
- **Gaylords.** Tall boxes packed loose with smaller items — toys, accessories, cosmetics, apparel — are close to bin-ready, though they still need sorting. See all [gaylord lots](/lots?type=gaylord), such as the [returned toys and games gaylords](/lot/toy-bins-watermelon-gaylords). For bins specifically, ask about our [bin store restock gaylords](/lot/bin-store-restock-gaylord) and [unsorted online-return gaylords](/lot/online-returns-gaylord), which we source to order.
- **Truckloads.** Once a store has steady weekly sales, a full trailer usually lowers the cost per unit and keeps a backlog on hand for several restocks. Our [truckload page](/truckloads) explains how full loads are put together, and the [online returns truckload](/lot/online-returns-truckload) is the usual starting point for bin stores.

If you're not sure how these formats compare on unit count, storage and freight, our guide to [case packs, gaylords, pallets and truckloads](/guides/liquidation-lot-sizes-case-pack-gaylord-pallet-truckload) walks through the trade-offs.

## Category mix: build bins people want to dig through

Many bin stores start with general merchandise and then layer in categories that bring in particular shoppers:

- **Toys** pull in families, especially in the weeks before holidays and birthdays.
- **Home and kitchen** — small appliances, décor, storage, bedding — sells steadily to almost everyone.
- **Beauty and personal care** is small, light and quick to sort.
- **Apparel and shoes** move well if you have space for a rack or a separate clothing bin.
- **Household essentials and grocery** (non-perishable, in-date items only) give regulars a reason to come back weekly.

Keep notes on which categories empty first and which are still sitting in the bins on the last, cheapest day of your cycle. That record is more useful than any general advice, because every neighborhood buys differently.

## Size orders to your restock cycle

Most bin stores run a weekly cycle: restock on day one at the highest price, then lower the price each day until the last day clears what's left. Whatever your schedule, the buying question is the same — how many units do you need on the floor each restock, and how many restocks should you hold in the back?

A practical way to work it out:

1. **Count your bins** and estimate how many items fill one bin to a level that looks generous.
2. **Multiply by your restock days** per week to get the units you need each week.
3. **Add a sorting loss.** Some items will be pulled out for separate sale, set aside as unsellable or kept for parts. Use your own numbers once you have them.
4. **Compare against lot unit counts.** Every lot page shows an approximate unit count, so you can estimate how many restocks one pallet or one truckload covers.
5. **Hold a buffer.** Freight can take longer than planned. Having at least one restock's worth of sorted stock in the back protects your busiest day.

Our guide on [cost per unit and estimated retail value](/guides/liquidation-lot-profit-cost-per-unit-retail-value) shows how to put landed cost per unit next to your bin prices before you commit.

## Sort before the floor: the pull-out rule

The step that separates profitable bin stores from break-even ones happens before drop day. Open every pallet or gaylord in the back room and sort into four piles:

- **Bin stock** — the bulk of the lot.
- **Pull-outs** — items worth clearly more than your top bin price (tools, branded electronics, sealed collectibles). Price and shelve them separately, or list them online.
- **Big items** — anything too large for a bin, for a separate floor area.
- **Unsellable** — broken, incomplete or unsafe items. Recycle or dispose of them properly; don't put them in bins.

Test anything that plugs in or takes batteries before it goes out. Remove sharp items, loose blades and anything that looks recalled or unsafe. Liquidation merchandise is sold as described on each lot page, and contents and condition vary from lot to lot, so build sorting time into every restock.

## Freight and receiving for a storefront

Bin stores are often in retail units without a loading dock. Before you order:

- Check whether your building has a dock, a forklift or a pallet jack, and how wide the back door is.
- Ask for **liftgate delivery** if there is no dock — it lowers the pallet to the ground at the truck's tail.
- Confirm access hours with your landlord; a full truckload takes time to unload.
- Inspect the shipment on arrival and note any visible damage on the delivery receipt before signing.

Our [shipping page](/shipping) covers delivery options, and the guide to [receiving freight, liftgates and damage claims](/guides/receiving-liquidation-freight-dock-liftgate-damage-claims) explains what to check while the driver is still there.

## Opening your first restock cycles

When you're starting out, it can make sense to buy two or three different pallets rather than one truckload. You'll learn which categories your customers buy, how long sorting really takes and how many units fill your bins. Once you can predict a week of sales, moving up to [truckloads](/lots?type=truckload) is a natural next step.

Many owners also keep simple records per lot: date received, units sorted to bins, pull-outs, unsellable items and how fast the bins emptied. After a few cycles, those notes tell you exactly what to reorder.

## Ready to stock your bins?

Browse [all lots](/lots) by category and size, then add the ones that fit your store to a [quote request](/order-list?mode=quote). We'll confirm availability and the delivered total for your address before you pay — whether you're in the US or [Canada](/canada).`,
  },
  {
    slug: "liquidation-pallets-for-flea-market-vendors",
    title: "Liquidation Pallets for Flea Market Vendors: How to Stock a Booth That Sells",
    seoTitle: "Liquidation Pallets for Flea Market Vendors: Booth Stock Guide",
    description: "How flea market and swap meet vendors can stock a booth with liquidation lots: what sells at weekend markets, which lot sizes fit, sorting, freight and timing.",
    excerpt: "A weekend booth needs a steady supply of items shoppers can pick up, check and carry home. Here is how flea market and swap meet vendors can choose, size and prepare liquidation lots for their table.",
    published: "2026-12-04",
    body: `Flea markets and swap meets reward a particular kind of seller: someone who shows up every weekend with a full table, a mix that changes often and items shoppers can understand in a few seconds. Liquidation lots can supply that kind of stock in volume, but only if you buy with the booth in mind. A lot that suits an online seller or a warehouse store can be a poor fit for a ten-by-ten space and a pickup truck.

This guide covers the buying side for weekend vendors: what tends to work on a market table, which lot sizes make sense, how to sort and prepare goods between markets, and how to plan around transport and the selling calendar.

## What flea market shoppers look for

Market shoppers are browsing, often with cash in hand and a limited amount of time. The items that move best usually share a few traits:

- **Easy to understand at a glance.** Shoppers should know what an item is and what it does without a long explanation.
- **Easy to carry home.** Most buyers are on foot. Small and medium items sell far more easily than bulky ones.
- **Checkable on the spot.** People like to open a box, try a phone case on their phone or hold a tool in their hand before paying.
- **Useful or giftable.** Everyday goods and small gifts sell all year; toys and gift items pick up before holidays.

Categories that many vendors build around include phone accessories and small electronics, toys, household and kitchen goods, beauty and personal care, apparel, and tools. What works best depends on your market's crowd, so treat any list as a starting point and keep your own records.

## Choosing the right lot size for a booth

Weekend vendors usually work with less storage and less cash tied up than a store, which changes which formats make sense. Our guide to [case packs, gaylords, pallets and truckloads](/guides/liquidation-lot-sizes-case-pack-gaylord-pallet-truckload) compares them in detail; here is how they look from behind a market table.

### Case packs: test a category first

A case pack is a carton of similar items. It is the easiest way to test whether a product line sells at your market before committing to a larger lot. Because the items are alike, you can research what similar goods sell for and set one price for the whole group. Browse all [case pack lots](/lots?type=casepack) to see what is available.

### Gaylords: variety for a busy table

Gaylords are tall boxes packed loose with smaller goods, which is exactly the variety a market table needs. A lot such as our [phone cases and accessories gaylord](/lot/phone-cases-accessories-gaylord) or our [mixed toys gaylord](/lot/toy-gaylord-truck-mix) can supply many weekends of small, light items. Expect to spend time sorting, because contents are mixed by nature.

### Pallets: once you know what sells

Pallets lower the cost per unit, but they also bring more units than a single booth may sell quickly. They make sense once you have steady weekly sales or sell at more than one market. A mixed lot such as the [dollar-store mixed goods pallet](/lot/dollar-store-mixed-goods-pallet) or the [small electronics and gadgets pallet](/lot/small-electronics-gadgets-pallet) can stock several categories at once.

Truckloads are usually too much for a single booth, although some vendors split one with other sellers. If you plan to do that, agree on how the load is divided before it arrives.

## Work out how much stock a weekend needs

Before ordering, estimate how many items you sell on a typical market day and how many market days one lot should cover. A simple approach:

1. **Count what fills your table.** Note how many items it takes to make the booth look full without being cluttered.
2. **Track what sells.** Record units sold per market day by category for a few weekends.
3. **Allow for sorting losses.** Some items will be incomplete, damaged or better sold elsewhere. Use your own figures once you have them.
4. **Match lot unit counts to your pace.** Each lot page shows an approximate unit count, so you can estimate how many weekends a lot will last.
5. **Keep a reserve.** Having stock for at least one extra market day protects you if freight takes longer than planned.

Our guide to [cost per unit and estimated retail value](/guides/liquidation-lot-profit-cost-per-unit-retail-value) shows how to compare your landed cost per unit with the prices your market will bear.

## Sort and prepare between markets

The work that makes a booth profitable happens during the week, not on market day. When a lot arrives, sort it into groups:

- **Table stock** — the everyday items you will price and display.
- **Higher-value pieces** — items worth noticeably more than your usual table price. Display them separately near you, or sell them online.
- **Seasonal stock** — gift items, holiday décor or summer goods to hold for the right weekend.
- **Unsellable items** — broken, incomplete or unsafe goods. Recycle or dispose of them properly.

Test anything that plugs in or uses batteries, and bring a way to show buyers it works, such as a portable power station or fresh batteries where the market allows it. Clean items, add missing basics where you can, and group similar products together. Check anything that looks like it might be recalled against the CPSC in the US or Health Canada before putting it out.

Liquidation merchandise is sold as described on each lot page. Contents and condition vary from lot to lot, so build sorting time into your week.

## Transport, storage and receiving

Many vendors don't have a loading dock. Plan for that before ordering a pallet:

- **Liftgate delivery** lets the driver lower the pallet to the ground. You still need a pallet jack or enough hands to unload it.
- **Breaking down on arrival** is common: unwrap the pallet where it lands and move the contents in boxes.
- **Storage space** matters. A garage, storage unit or shared warehouse corner works if it stays dry.
- **Gaylords** are tall and heavy when full. Check that your door, ramp or garage can take one.

Standard shipping is free to the 48 contiguous US states. Our [shipping page](/shipping) explains liftgate delivery and how freight to Canada, Alaska, Hawaii and Puerto Rico is quoted, and our guide to [receiving liquidation freight](/guides/receiving-liquidation-freight-dock-liftgate-damage-claims) covers inspection and damage notes on delivery.

## Plan around the market calendar

Market sales follow the seasons. Outdoor markets slow down in cold or rainy months in many regions, while indoor markets and swap meets in warmer states may stay busy year-round. Many vendors stock up on toys and gift items ahead of the holidays, then turn to household goods and tax-refund season shopping early in the year. Order with enough lead time that the stock is sorted and priced before the weekend you want to sell it.

Ask your market manager about any rules on what you can sell, and check your state or province's requirements for sales tax registration and reselling. Requirements differ from place to place, so confirm the details locally.

## Start stocking your booth

The best flea market inventory is the stock that suits your crowd, fits in your vehicle and can be sorted in the time you have between markets. Start small with a case pack or gaylord, track what sells, and scale up to pallets once you know your numbers.

Browse our [liquidation lots](/lots) for US and Canadian delivery, or [request a quote](/order-list?mode=quote) for a mix of lots for your booth.`,
  },
  {
    slug: "buying-used-iphones-in-bulk-reseller-checks",
    title: "Buying Used iPhones in Bulk: What Resellers Should Check in a Phone Lot",
    seoTitle: "Buying Used iPhones in Bulk: Reseller Checks for Phone Lots",
    description: "Buying used iPhones in bulk to resell? Check IMEI status, activation lock, carrier lock, battery health and grade before you list a single phone from a lot.",
    excerpt: "Phone lots can move fast, but only clean, unlocked and honestly graded units are easy to resell. Here is what to check on every iPhone in a bulk lot, from IMEI status to battery health.",
    published: "2026-12-11",
    updated: "2026-12-15",
    body: `Smartphones are one of the most searched liquidation categories, and for good reason: they are small, easy to ship and in steady demand on resale marketplaces. They are also the category where one overlooked detail can turn a sellable phone into a paperweight. A phone that is still tied to someone's account, reported lost or locked to a carrier is much harder to sell than one that is clean and unlocked.

This guide covers the buying and checking side of **used iPhones in bulk**: what kinds of phone lots exist, the checks to run on every unit, how to grade and prepare phones for resale, and how US and Canadian buyers can plan a first order. If you arrived here looking for a phone auction, note that "Auction" is only part of our name: every lot on this site has a fixed price, with no bidding. Our guide to [auctions vs fixed-price lots](/guides/liquidation-auction-vs-fixed-price-lots) explains the difference.

## The three kinds of phone lots

Phone lots usually fall into one of three groups, and each needs a different plan:

- **New overstock.** Sealed phones from surplus inventory. These need the least work, but sealed stock still has to be matched to the right buyers (storage size, color, US or Canadian model).
- **Customer returns.** Phones sent back to a retailer or carrier. Some are close to new, others show screen wear, battery wear or missing accessories. Every unit needs to be opened, powered on and checked.
- **Mixed generations.** A blend of older and newer models, often from returns or trade-in streams. These suit sellers who can grade, repair small issues and price each model separately.

Because phones are small and valuable, they are mostly sold as [case packs](/lots?type=casepack) rather than full pallets. That keeps the unit count manageable for a first order. Browse the [phones and tablets category](/lots/phones) to see the current case packs, such as [mixed-generation smartphones](/lot/iphone-mixed-generations-case-pack) from returns or [sealed flagship smartphones](/lot/iphone-16-pro-max-case-pack) from overstock. Each lot page describes what that lot contains; contents and condition vary from lot to lot.

## Check 1: IMEI and blacklist status

Every phone has an IMEI number, shown under Settings > General > About, on the SIM tray of many models and on the original box. Carriers share lists of phones reported lost or stolen, and a blacklisted phone may not connect to cellular networks.

- In the US, the wireless industry's **Stolen Phone Checker** lets you look up an IMEI.
- In Canada, **Device Check Canada**, run by the national telecom association, does the same for Canadian networks.
- Many resellers also use a paid device-history service that reports blacklist, carrier and warranty status together, which saves time on a large lot.

Write the IMEI of each unit on your intake sheet. It becomes the phone's identity through testing, listing and sale, and buyers increasingly ask for it before they pay.

## Check 2: Activation Lock and accounts

Activation Lock is the feature that ties an iPhone to the owner's Apple Account through Find My. A phone that is still locked will ask for the previous owner's credentials after a reset, and it cannot be set up by a new user without them.

To check, power the phone on and go through setup. If it reaches the home screen and Settings shows no account signed in, it is clear. If it shows an "iPhone Locked to Owner" screen, set the unit aside: only the previous owner, or the original seller with proof of purchase, can remove the lock. Never list a locked phone as working. Some buyers want locked units for parts, but they must be clearly described as such.

## Check 3: Carrier lock

A carrier-locked phone works only with one network until the carrier releases it. Unlocked phones are easier to sell to a wider audience, and in Canada phones sold since the end of 2017 are required to be unlocked.

On an iPhone, Settings > General > About shows "Carrier Lock: No SIM restrictions" when the phone is unlocked. Test with a SIM card from a different carrier if you have one. Note the lock status on your intake sheet and in your listing title.

## Check 4: Battery health and parts history

Battery wear is one of the most common issues in returned and used phones. Settings > Battery > Battery Health shows the maximum capacity and whether the battery supports peak performance. Many marketplaces and buyers expect you to state this number.

On recent iOS versions, Settings > General > About also shows **Parts and Service History**. A message about an unknown part means a screen, battery or camera was replaced with a non-genuine or unverified part. That does not always make a phone unsellable, but it must be disclosed and it changes the price you can ask.

## Check 5: Physical condition and function

Run the same short test on every phone so grades stay consistent:

1. Screen: dead pixels, burn-in, touch response in every corner, cracks on the glass and the back.
2. Cameras: front and rear, photo and video, focus and flash.
3. Audio: speaker, earpiece and microphone (record a voice memo and play it back).
4. Buttons and switches, including the side button and volume keys.
5. Face ID or Touch ID enrollment.
6. Charging port, wireless charging if supported, Wi-Fi, Bluetooth and a test call.

Then grade each unit with a simple scale (for example A for like-new, B for light wear, C for heavy wear, and "for parts"). Describe grades in plain words on your listings so buyers know exactly what you mean.

Grading words are not standardised. Some sellers use A to C, others run down to D or E for heavy wear and parts-only units, and the same letter can mean different things on two marketplaces. The words around the grade matter too: **refurbished** should mean a phone was actually repaired and tested, **pre-owned** or **used** means it had a previous owner, and **open box** usually means a return in near-new condition. Use the term that matches what you did to the phone, not the one that sounds best.

## US and Canada intake checklist (one row per phone)

Keep one spreadsheet row per unit and fill in every column before a phone is listed. A phone with any "no" in the first four columns goes to a separate pile for parts or further work.

- **IMEI / blacklist:** Stolen Phone Checker (or a paid device-history report) in the US; Device Check Canada for Canadian networks. Record "clean" or "reported".
- **Activation Lock / iCloud:** phone finishes setup and Settings shows no Apple Account signed in. Record "clear" or "locked to owner".
- **Carrier lock:** Settings > General > About shows "No SIM restrictions". In the US, note the carrier if it is locked; in Canada, phones sold since the end of 2017 should already be unlocked, so a locked unit is worth a closer look.
- **MDM / supervision:** if setup shows "Remote Management", the phone is enrolled in a company's device management and cannot be sold as a normal consumer phone until it is released.
- **Battery health:** maximum capacity percentage and any service message.
- **Parts and Service History:** "genuine" or the part flagged as unknown.
- **Function test result** and **grade**, plus storage, color and model number.

The model number (Settings > General > About) also tells you which region a phone was made for, which matters for buyers who want a US or Canadian model.

To see the phone lots currently available, with their lot formats and condition notes, go back to the [phones category](/lots/phones).

## Prepare phones for resale

- **Erase every phone** (Settings > General > Transfer or Reset iPhone > Erase All Content and Settings) even if it looks empty, and confirm it boots to the hello screen.
- **Clean and photograph** each phone with its own photos of the real unit, front and back.
- **Group units** by model, storage, color, grade and lock status. Buyers search exactly that way.
- **Bundle accessories** from an [accessories gaylord](/lot/phone-cases-accessories-gaylord) with cases, screen protectors and cables to make listings stand out.

Timing matters too. Phone values often move when new models are announced each year, so plan to sell older models steadily rather than holding them for months.

## Work out your numbers before you order

Before you buy, list the models in the lot, estimate a realistic resale range for each grade from recent sold listings, and set aside an allowance for units that need repair or sell only for parts. Our guide to [cost per unit and retail value](/guides/liquidation-lot-profit-cost-per-unit-retail-value) shows how to turn a lot price into a landed cost per phone. Check your state or province's rules on reselling used phones and sales tax registration as well; some places have extra record-keeping rules for secondhand electronics.

## Buying phone lots from Canada

Phone case packs are compact, so they are a practical way for Canadian resellers to start with US lots. Plan for customs clearance, GST/HST and any provincial sales tax, and pick a payment method in CAD or USD. Our [guide to buying US liquidation lots from Canada](/guides/buying-us-liquidation-pallets-from-canada) covers brokers and taxes, and the [Canada page](/canada) explains delivery to every province.

## Start with one case pack

The safest way into phones is one case pack, a written checklist and a spreadsheet with one row per IMEI. Once you know how long testing takes and how your grades sell, you can add more lots with confidence.

Browse our [liquidation lots](/lots), or [request a quote](/order-list?mode=quote) for phone case packs delivered anywhere in the US or Canada.`,
  },
  {
    slug: "ps4-ps5-console-pallets-reseller-guide",
    title: "PS4 and PS5 Pallets: A Reseller's Guide to Buying Console Lots",
    seoTitle: "PS4 & PS5 Pallets: A Reseller's Guide to Console Lots",
    description: "Buying PS4 or PS5 pallets to resell? Compare console lot formats, sealed vs returned units, and the checks to run on every console before you list it.",
    excerpt: "Console lots range from a handful of returned PS5s to sealed truckloads. Here is how to pick the right format and what to check on every PS4 and PS5 before you resell it.",
    published: "2026-12-18",
    body: `Game consoles are some of the most wanted items in liquidation. They hold their value better than most electronics, sell all year and peak before the holidays. They are also expensive per unit, so one console that will not boot, will not read discs or is still tied to its previous owner eats a real share of a lot's margin.

This guide is for resellers, game shops, pawn shops and online sellers looking at **PS4 and PS5 pallets** and smaller console lots. It covers the lot formats you will see, how sealed overstock differs from customer returns, the checks to run on every console, and how US and Canadian buyers can plan a first order. A note on our name: "Auction" is only part of the brand. Every lot on this site has a fixed price, with no bidding. Our guide to [auctions vs fixed-price lots](/guides/liquidation-auction-vs-fixed-price-lots) explains the difference.

## Console lot formats

Console lots come in four main sizes, and the right one depends on how many units you can test and sell in a month:

- **Case packs.** A small box of consoles, often customer returns. A good first order for a game shop that wants to test, clean and refurbish a handful of units, like our [returned gaming consoles case pack](/lot/ps5-console-case-pack).
- **Pallets.** A larger quantity of one console family, either sealed overstock such as the [next-gen gaming consoles pallet](/lot/ps5-console-pallet) or returns such as the [previous-gen game consoles pallet](/lot/ps4-console-pallet).
- **Truckloads.** Many pallets of sealed consoles in master cartons, like the [slim gaming consoles truckload](/lot/ps5-slim-truckload). These suit established electronics distributors; proof of business is required before shipping.
- **Games and accessories gaylords.** Not consoles, but a natural add-on: a [video games and gaming accessories gaylord](/lot/video-games-gaylord) supplies the discs, controllers and headsets that help console listings sell.

Our [lot sizes guide](/guides/liquidation-lot-sizes-case-pack-gaylord-pallet-truckload) explains how each format is packed and delivered. To see every console lot side by side, browse the [electronics category](/lots/electronics).

## Sealed overstock vs customer returns

The condition label on a lot changes the whole plan.

**New overstock** is surplus stock still in the retail box. It needs the least work: check that seals and serial labels are intact, store the boxes flat and dry, and list.

**Customer returns** are consoles sent back to a store. Some were returned unopened or because the buyer changed their mind; others have a fault, a missing controller or cable, or signs of use. Returns can be bought for less per unit, but every console has to be opened, powered on and tested before it can be sold honestly. Contents and condition vary from lot to lot, so read each lot page and plan for a share of units that need repair or sell only for parts.

## PS5 vs PS4: who buys which

**PS5 consoles** are the main event. Buyers search by edition, so note on every unit whether it is a disc or digital edition and whether it is an original or Slim model. Digital editions have no built-in disc drive; on Slim models a separate disc drive can be attached, so say clearly whether one is included.

**PS4 consoles** are the budget option. Families, younger players and retro gamers still buy them because the game library is large and used discs are easy to find. Expect more wear on older returns: thumbstick drift, dusty fans and worn HDMI ports.

If you also want other console families, the electronics category lists [current-generation 4K home consoles](/lot/xbox-series-console-pallet) and [hybrid handheld consoles](/lot/switch-handheld-console-case-pack).

## Check every console before you list it

Run the same test on every unit and record the result in a spreadsheet, one row per serial number.

### 1. Serial number and model

The serial number and model number are on the label of the console and on the box. Model numbers start with CFI- on PS5 and CUH- on PS4, and they tell you which hardware revision you have. Make sure the console and box match. A mismatch makes a console harder to sell.

### 2. Power, update and display

Connect the console to a TV, power it on and let it run the latest system software update. Watch for a console that turns off on its own, a blinking light with no picture, or a picture that flickers. A console that powers on but shows no image often points to a damaged HDMI port, one of the most common console repairs.

### 3. Disc drive

On disc editions, insert a game disc, let it install or start, then eject it. A drive that will not read or will not eject turns a disc console into a digital one in practice, and it has to be listed that way.

### 4. Fan, heat and noise

Play a demanding game for a while. Loud fan noise, hot air with little airflow or a sudden shutdown suggest dust build-up or a cooling problem. Cleaning the vents is routine; a console that still overheats should go to repair or be sold as is with a clear description.

### 5. Controllers and ports

Test every controller that came with the console: both thumbsticks for drift, every button, the triggers, the touchpad, the speaker and the charging port. Test the console's USB ports with a controller cable or a drive. Note any missing controller, stand, cable or power cord on the unit's row.

### 6. Accounts and online access

A returned console may still be signed in to someone else's account. On a PS4, check that it is not activated as someone's primary console; on a PS5, check console sharing and offline play. Then sign in with your own test account to confirm the console can reach the online network, because console makers can restrict a console's access to online services. Finally, run a full factory reset so the console boots to first-time setup with no profiles, saved passwords or parental-control PINs left behind.

## Prepare and list

- **Clean** vents, ports and controllers, and photograph the real unit, front, back and ports.
- **Grade honestly.** Use plain words: sealed, open box, light wear, heavy wear, for parts. State what is included and what is missing.
- **Group listings** by model, edition (disc or digital) and grade. Buyers search exactly that way.
- **Bundle** games and accessories from a gaylord to make a listing stand out.
- **Recycle** units that cannot be repaired through a certified electronics recycler. Many US states and Canadian provinces have electronics recycling rules, and several provinces add an environmental handling fee to electronics sales, so check what applies where you sell.

## Work out your numbers first

Before you order, look at recent sold listings for each model and grade in your market and estimate a realistic resale range, then set aside an allowance for repairs, parts-only units, packaging and marketplace fees. Our guide to [cost per unit and retail value](/guides/liquidation-lot-profit-cost-per-unit-retail-value) shows how to turn a lot price into a landed cost per console. Console prices move around new launches and the holidays, so sell steadily rather than hold stock.

## Ordering consoles from Canada

Console case packs and pallets ship to every province. Plan for customs clearance, GST/HST and any provincial sales tax, and decide whether to pay in USD or CAD. Our [guide to buying US liquidation lots from Canada](/guides/buying-us-liquidation-pallets-from-canada) covers brokers and taxes, and the [Canada page](/canada) explains delivery.

## Start small, then scale

The safest route into consoles is one case pack, a written test routine and a spreadsheet with one row per serial number. Once you know how long testing takes and how your grades sell, move up to a pallet.

Browse our [liquidation lots](/lots), or [request a quote](/order-list?mode=quote) for PS4 or PS5 console lots delivered anywhere in the US or Canada.`,
  },
  {
    slug: "distressed-phone-inventory-triage-liquidation",
    title: "Distressed Phone Inventory: How to Triage and Liquidate a Returned Phone Lot",
    seoTitle: "Distressed Phone Inventory: Triage and Liquidation Guide",
    description: "How to triage distressed phone inventory: sort returned and locked phones into resell, repair, parts and recycle piles, wipe data and pick resale channels.",
    excerpt: "A lot of returned, locked or damaged phones is only worth what you recover from it. Here is a simple triage system that sorts every unit into resell, repair, parts or recycle, and matches each pile to a resale channel.",
    published: "2027-01-01",
    body: `"Distressed" phone inventory is the part of the market most buyers avoid: customer returns that were never tested, phones with cracked glass or tired batteries, units still tied to a previous owner's account, and mixed cartons where iPhones, Galaxy models and no-name Android phones sit side by side. It is also where a reseller with a clear routine can recover real value, because every unit can go somewhere.

This guide is about what happens **after** a phone lot arrives: how to triage it, which pile each unit belongs in, how to clear data safely and where each pile sells. For the checks on a single iPhone (IMEI, Activation Lock, carrier lock, battery health), see our guide to [buying used iPhones in bulk](/guides/buying-used-iphones-in-bulk-reseller-checks); this one builds on it for mixed and damaged stock.

## What makes phone inventory "distressed"

Most distressed phone lots contain some mix of the following:

- **Untested customer returns** — some are like new, some were returned for a real fault.
- **Cosmetic damage** — cracked screens or back glass, scuffed frames, bent corners.
- **Account-locked units** — an iPhone still linked to its owner through Find My, or an Android phone asking for the previous Google or Samsung account after a reset.
- **Battery problems** — low capacity, phones that will not hold a charge, and occasionally swollen batteries.
- **Managed devices** — phones still enrolled in a company's device management (they show "Remote Management" during setup).
- **Mixed brands and generations**, often with missing chargers and boxes.

None of this makes a lot worthless. It means the lot has to be **sorted before it can be sold**, which suits resellers with a bench, a spreadsheet and some repair skills better than first-time buyers.

## Step 1: Receive and log every unit before you test anything

Open the carton, count the units and compare the count with the lot description. Photograph the opened carton. Then give each phone a row in a spreadsheet with its brand, model, color, storage (if you can read it), IMEI and a visible-damage note. Put a small numbered label on the back of each phone that matches its row.

Logging first gives you a record if a unit goes missing later. Our guide to [receiving liquidation freight](/guides/receiving-liquidation-freight-dock-liftgate-damage-claims) explains how to note shipping damage at delivery.

## Step 2: Safety check the batteries

Before any phone goes on a charger, look at it from the side. A screen or back panel lifting away from the frame usually means a **swollen lithium battery**. Do not charge, press or puncture it. Set swollen or visibly damaged units aside in a fire-safe container, away from other stock.

Damaged and swollen lithium batteries have strict transport rules — US DOT hazardous materials regulations in the US and the Transportation of Dangerous Goods rules in Canada — and many carriers will not accept them in normal parcels. In practice they go to a battery or electronics recycler, not back into the resale stream. Call2Recycle runs battery drop-off programs in both the US and Canada.

## Step 3: Sort into four piles

Once units are logged and safe, run a short test on each (setup, screen and touch, cameras, audio, charging, buttons, Wi-Fi, cellular) and put every phone into one of four piles.

1. **Resell as is.** Clean IMEI, no account lock, fully working. Grade it (for example A, B or C for cosmetic condition) and move it to listing.
2. **Repair first.** Clean and unlocked, but with one fixable fault: a cracked screen, a worn battery, a loose charging port. Keep it only if the repair cost plus your time still leaves margin after a realistic sale price.
3. **Parts.** Units with an account lock you cannot clear, a reported IMEI, board faults or several major defects. Screens, cameras, housings and small parts still have buyers, but the phone itself must never be sold as working.
4. **Recycle.** Units that are crushed, water-damaged beyond use, have swollen batteries, or are old models with little parts demand.

The CTIA, the US wireless industry association, has published voluntary grading scales for pre-owned devices. They are useful for wording, but nothing is mandatory, so write down what your own grades mean.

## Step 4: Handle account locks and managed phones the right way

Account locks are the single biggest reason a phone moves from pile 1 to pile 3.

- **iPhone and iPad:** Activation Lock ties the device to an Apple Account through Find My. Only the owner, or the original seller with proof of purchase, can have it removed.
- **Android:** Google's Factory Reset Protection (FRP) asks for the last Google account used on the phone after a reset. Samsung phones can also have **Reactivation Lock** linked to a Samsung account.
- **Managed devices:** a "Remote Management" screen means the phone is still enrolled in an organization's device management and must be released by that organization.

Tools sold as "bypasses" are not a fix: they can break manufacturer terms and expose you to buyer claims later. Record the lock on the unit's row and treat it as parts unless it is properly released.

## Step 5: Wipe data and record it

Every phone that leaves your bench — to a customer, a parts buyer or a recycler — should be erased. On modern iPhones and Android phones with encryption turned on, a full factory reset from Settings makes the old data unreadable. Confirm that the phone boots to the welcome screen afterwards, and add the date and "wiped" to its spreadsheet row.

Businesses that handle many devices often use NIST SP 800-88, the US government's media sanitization guideline, as their reference. A written routine and a log show buyers you take previous owners' data seriously.

## Step 6: Match each pile to a resale channel

Each pile has different buyers:

- **Pile 1 (working, graded):** online marketplaces, your own store, local classifieds, and small phone shops that buy graded units in quantity.
- **Pile 2 (repaired):** the same channels, described honestly as repaired; disclose any third-party screen or battery.
- **Pile 3 (parts):** repair shops and parts buyers who purchase "for parts, not working" units in bulk; list them as exactly that, with the lock status stated.
- **Pile 4 (recycle):** certified electronics recyclers. In the US, look for R2 or e-Stewards certification; in Canada, most provinces run electronics take-back programs (many through EPRA) with drop-off points.

Many states, provinces and cities also have second-hand dealer rules that ask resellers of used electronics to register or keep records of what they buy and sell. Check the rules where you operate.

## Plan the numbers before you buy a distressed lot

Price a distressed lot on what the piles are likely to recover, not on the best case: estimate a share for each pile, a resale range per grade from recent sold listings, repair costs and recycling. Our guide to [cost per unit and retail value](/guides/liquidation-lot-profit-cost-per-unit-retail-value) shows how to turn those numbers into a landed cost per phone.

On our site, phone lots are sold at a **fixed price** with no bidding ("Auction" is only our brand name). Each lot page describes where the stock comes from — for example a [mixed-generation iPhone case pack](/lot/iphone-mixed-generations-case-pack) from returns or a sourced-to-order [mixed-brand Android phones pallet](/lot/unlocked-android-phones-pallet) — and contents and condition vary from lot to lot. Canadian resellers can order too; the [Canada page](/canada) explains delivery to every province and CAD or USD invoicing.

## Start with one carton and a written routine

Start with one case pack, time each step, and see how your piles actually sell before you scale up to pallets. Browse the [phones and tablets lots](/lots/phones), or [request a quote](/order-list?mode=quote) for phone lots delivered anywhere in the US or Canada.`,
  },
];

GUIDES.push(...PROVINCE_GUIDES);

export const provinceGuides = () => PROVINCE_GUIDES;
export const GUIDE_BY = new Map(GUIDES.map((g) => [g.slug, g]));
/** Topic guides only; province guides are listed via `provinceGuides()`. */
export const guidesNewestFirst = () => GUIDES.filter((g) => !g.region).sort((a, b) => b.published.localeCompare(a.published) || a.title.localeCompare(b.title));

const esc = (v: unknown) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function inline(s: string, href: (p: string) => string) {
  return esc(s)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*]+)\*(?!\*)/g, "$1<em>$2</em>")
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, text: string, u: string) => {
      const raw = u.replace(/&amp;/g, "&");
      const ext = /^https?:\/\//.test(raw);
      return `<a href="${esc(ext ? raw : href(raw))}"${ext ? ' rel="noopener" target="_blank"' : ""}>${text}</a>`;
    });
}

/** Tiny markdown renderer for guide bodies (see format notes at the top). */
export function renderMd(src: string, href: (p: string) => string) {
  const out: string[] = [];
  let para: string[] = [];
  let list: { tag: "ul" | "ol"; items: string[] } | null = null;
  const flushP = () => { if (para.length) { out.push(`<p>${inline(para.join(" "), href)}</p>`); para = []; } };
  const flushL = () => { if (list) { out.push(`<${list.tag}>${list.items.map((i) => `<li>${inline(i, href)}</li>`).join("")}</${list.tag}>`); list = null; } };
  for (const raw of src.split("\n")) {
    const l = raw.trim();
    if (!l) { flushP(); flushL(); continue; }
    const h = l.match(/^(#{2,3}) (.+)$/);
    if (h) { flushP(); flushL(); out.push(`<h${h[1]!.length}>${inline(h[2]!, href)}</h${h[1]!.length}>`); continue; }
    const ul = l.match(/^- (.+)$/);
    const ol = l.match(/^\d+\. (.+)$/);
    if (ul || ol) {
      flushP();
      const tag = ul ? "ul" : "ol";
      if (list && list.tag !== tag) flushL();
      list ??= { tag, items: [] };
      list.items.push((ul ?? ol)![1]!);
      continue;
    }
    flushL();
    para.push(l);
  }
  flushP(); flushL();
  return out.join("");
}

/** Internal links used in a guide body (for checks). */
export const linksIn = (body: string) => [...body.matchAll(/\]\((\/[^)\s]*)\)/g)].map((m) => m[1]!);
