// Province guides: "Buying liquidation lots in <Province>" (Canada). Location split decided by the owner
// on 2026-12-10: Liquidation Auction Center covers Canadian provinces/territories; Best Liquidation Center
// covers US states; Liquidation Pallets Wholesales covers metro cities. Keep the angle cross-border
// (US-sourced lots into each province) so wording never overlaps the other sites.
// Rules: no prices or tax rates, no promised contents/condition, never describe bidding, links only to
// real pages (internal paths without /en) or official government sites. Facts checked 2026-12-10.
import type { Guide } from "./guides";

type ProvinceData = {
  slug: string;
  name: string;
  short: string; // e.g. "ON"
  description: string; // 140–160 chars
  excerpt: string;
  intro: string;
  cities: string;
  resale: string;
  channels: string[];
  border: string;
  tax: string;
  taxLink: { name: string; url: string };
  climate: string;
  fits: string[];
  extra?: { heading: string; text: string };
};

const P: ProvinceData[] = [
  {
    slug: "buying-liquidation-lots-ontario",
    name: "Ontario",
    short: "ON",
    description: "Buying US liquidation lots in Ontario: border crossings at Windsor, Sarnia and Fort Erie, HST on imports, the 401 corridor and where Ontario resellers sell.",
    excerpt: "Freight from the US into Ontario, how HST works on imported lots, winter receiving tips and the resale channels Ontario buyers use most.",
    intro: "Ontario is Canada's biggest resale market. The Greater Toronto Area alone has more bin stores, Kijiji sellers and Marketplace flippers than most provinces combined, and southwestern Ontario sits right across the border from Michigan and New York. Most liquidation stock still comes from US retailers, so for Ontario buyers the question is not where to find lots but how to bring them in efficiently.",
    cities: "the Greater Toronto Area (Toronto, Mississauga, Brampton, Vaughan, Markham), Ottawa, Hamilton, Kitchener–Waterloo, London, Windsor, Niagara, Barrie, Kingston and Sudbury",
    resale: "Bin stores have spread across the GTA, Hamilton and London, and many Ontario resellers run a mix of in-person and online sales. Kijiji remains a big habit in Ontario, alongside Facebook Marketplace.",
    channels: [
      "Kijiji and Facebook Marketplace for local pickup sales across the province.",
      "Bin stores and discount outlets in the GTA, Hamilton, London and Ottawa.",
      "Weekend and farmers' markets, such as St. Jacobs in the Waterloo Region, for vendors with a booth.",
      "eBay.ca and Amazon.ca for sellers who list online.",
    ],
    border: "Lots from the US usually enter Ontario at **Windsor–Detroit** (the Ambassador Bridge, the busiest commercial crossing between the two countries), **Sarnia–Port Huron** (Blue Water Bridge), or **Fort Erie–Buffalo** (Peace Bridge) and the **Queenston–Lewiston** bridge. From there freight runs along **Highway 401** to the GTA and east to Ottawa and Montreal, and along the **QEW** through Niagara and Hamilton. The Peel Region around Pearson airport is one of Canada's largest warehouse areas, so GTA business addresses are routine deliveries.",
    tax: "Ontario uses the **Harmonized Sales Tax (HST)**, which combines the federal GST and the provincial portion in one tax. On imported lots, the GST is normally collected when the shipment clears customs, and the provincial part of the HST is handled through your GST/HST return if you are registered. Resellers registered for GST/HST can usually claim input tax credits for the tax they pay on inventory, and they charge HST when they sell.",
    taxLink: { name: "Canada Revenue Agency: GST/HST for businesses", url: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses.html" },
    climate: "Ontario winters mean freezing temperatures, snow and salty roads. Liquids, batteries and some electronics can be damaged in an unheated garage, and snow squalls along the 401 and in the snowbelt east of Lake Huron and Georgian Bay can slow freight. In summer, humidity can soften cardboard, so keep lots raised off concrete.",
    fits: [
      "[Tools](/lots/tools) and [home goods](/lots/home): steady sellers in the suburbs and cottage country.",
      "[Electronics](/lots/electronics): strong demand from GTA online buyers.",
      "[Gaylords](/lots?type=gaylord) for bin stores that need a steady flow of mixed items.",
    ],
  },
  {
    slug: "buying-liquidation-lots-quebec",
    name: "Quebec",
    short: "QC",
    description: "Buying US liquidation lots in Quebec: the Lacolle crossing, GST and QST on imports, French-language labelling rules and where Quebec resellers sell.",
    excerpt: "Bringing US lots into Quebec: freight via Lacolle and Stanstead, GST and QST, the French-language labelling rules resellers need to know and Quebec resale channels.",
    intro: "Quebec has a lively resale culture, from Montreal's vintage and secondhand shops to busy Marketplace and Kijiji sellers in Quebec City, Laval and the Eastern Townships. Quebec buyers also face one rule that other Canadian resellers don't: products sold in Quebec generally need French on their packaging and instructions. Planning for that is part of buying US lots for Quebec.",
    cities: "Montreal, Laval, Longueuil, Quebec City, Gatineau, Sherbrooke, Trois-Rivières, Saguenay and Drummondville",
    resale: "Montreal has a strong secondhand and vintage scene, and online resale through Facebook Marketplace and Kijiji is very active across the province. Liquidation stores and discount outlets around Montreal and Quebec City buy general merchandise.",
    channels: [
      "Facebook Marketplace and Kijiji across the province.",
      "Liquidation stores and discount outlets in Greater Montreal and Quebec City.",
      "Flea markets (marchés aux puces) and seasonal markets for vendors with a booth.",
      "Amazon.ca and eBay for online sellers.",
    ],
    border: "Most US freight for Quebec crosses at **Lacolle–Champlain**, where Interstate 87 from New York becomes **Autoroute 15** to Montreal. Freight from New England may use **Stanstead–Derby Line** (I-91 to Autoroute 55) into the Eastern Townships. From Montreal, **Autoroute 20** and **Autoroute 40** carry freight to Quebec City, and Highway 417 links Gatineau with Ottawa.",
    tax: "Quebec charges the federal **GST** and the provincial **Quebec Sales Tax (QST)**, which Revenu Québec administers. On imported lots, the GST is normally collected at the border, and registered businesses account for the QST through their QST return. Resellers registered for both can usually recover the tax paid on inventory through input tax credits and refunds, and they collect GST and QST when they sell.",
    taxLink: { name: "Revenu Québec: GST and QST", url: "https://www.revenuquebec.ca/en/businesses/consumption-taxes/gsthst-and-qst/" },
    extra: {
      heading: "French-language labelling",
      text: "Under Quebec's Charter of the French Language, products sold in Quebec generally need French on the packaging, labels, instructions and warranty documents, and the rules were tightened in recent years. Much US retail stock is labelled in English only. Before you buy, think about which items you will sell in Quebec and which you will sell online to other provinces, and check the current rules with the Office québécois de la langue française (OQLF).",
    },
    climate: "Quebec winters are long and cold, with heavy snow. Protect liquids, batteries and electronics from freezing, and leave room in your schedule for winter storms on Autoroutes 15, 20 and 40.",
    fits: [
      "[Home goods](/lots/home) and [appliances](/lots/appliances): strong local demand, and many items are bilingual.",
      "[Apparel](/lots/apparel): Montreal's secondhand fashion buyers.",
      "[Case packs](/lots?type=casepack): smaller lots make it easier to manage labelling item by item.",
    ],
  },
  {
    slug: "buying-liquidation-lots-british-columbia",
    name: "British Columbia",
    short: "BC",
    description: "Buying US liquidation lots in British Columbia: crossings at Blaine and Sumas, GST and PST on imports, mountain freight and where BC resellers sell.",
    excerpt: "Bringing US lots into BC: Pacific Highway and Sumas crossings, GST and PST, the Coquihalla in winter, rain-proof storage and BC resale channels.",
    intro: "British Columbia's Lower Mainland is one of Canada's most active resale markets, and it sits minutes from the Washington State border. Interior and Northern BC buyers face longer distances and mountain passes, but local demand is strong because big stores are farther apart.",
    cities: "Metro Vancouver (Vancouver, Surrey, Burnaby, Richmond, Coquitlam), the Fraser Valley (Abbotsford, Chilliwack), Victoria and Vancouver Island, Kelowna and the Okanagan, Kamloops and Prince George",
    resale: "Lower Mainland sellers are very active on Facebook Marketplace and Craigslist, and bin stores have opened across Surrey, Burnaby and the Fraser Valley. Island and Interior buyers often rely on local buy-and-sell groups.",
    channels: [
      "Facebook Marketplace and Craigslist in Metro Vancouver and Victoria.",
      "Bin stores in Surrey, Burnaby, Langley and Abbotsford.",
      "Local buy-and-sell groups in the Okanagan, Kamloops and the North.",
      "eBay and Amazon.ca for online sellers.",
    ],
    border: "US freight usually enters BC from Washington at the **Pacific Highway** crossing (Blaine–Surrey), the main commercial crossing, or at **Sumas–Abbotsford**. From the Lower Mainland, **Highway 1** runs up the Fraser Valley, the **Coquihalla (Highway 5)** climbs to Kamloops and **Highway 97** serves the Okanagan. Vancouver Island deliveries continue by ferry, which adds time.",
    tax: "BC charges the federal **GST** and a separate **Provincial Sales Tax (PST)**. On imported lots, GST is normally collected at the border. If you are registered to collect PST, you can usually buy inventory for resale without paying PST by giving the supplier your PST number, and you charge PST when you sell taxable goods. BC also has recycling fees on electronics and some other products under its stewardship programs; check whether they apply to what you sell.",
    taxLink: { name: "Government of BC: PST", url: "https://www2.gov.bc.ca/gov/content/taxes/sales-taxes/pst" },
    climate: "Coastal BC's long rainy season makes moisture the main risk: damp storage warps cardboard and rusts tools. Inland, winters are colder, and the Coquihalla and other mountain passes can need chains or close in storms, delaying Interior deliveries.",
    fits: [
      "[Electronics](/lots/electronics) and [phones](/lots/phones): strong demand in Metro Vancouver.",
      "[Tools](/lots/tools): outdoor, garden and renovation buyers.",
      "[Pallets](/lots?type=pallet) for bin stores in Surrey and the Fraser Valley.",
    ],
  },
  {
    slug: "buying-liquidation-lots-alberta",
    name: "Alberta",
    short: "AB",
    description: "Buying US liquidation lots in Alberta: no provincial sales tax, the Coutts crossing, freight to Calgary and Edmonton and where Alberta resellers sell.",
    excerpt: "Why Alberta has an edge for resellers (no PST), freight from the US via Coutts, winter receiving and Alberta's resale channels.",
    intro: "Alberta is the only province with no provincial sales tax, which makes it one of the simplest places in Canada to run a resale business. Calgary and Edmonton are growing fast, and many Alberta resellers sell both locally and online to the rest of the country.",
    cities: "Calgary, Edmonton, Red Deer, Lethbridge, Medicine Hat, Grande Prairie, Fort McMurray and Airdrie",
    resale: "Calgary and Edmonton have busy bin stores and active Marketplace and Kijiji sellers. Tools, outdoor gear and home goods sell well in a province with many new homes and a strong trades workforce.",
    channels: [
      "Facebook Marketplace and Kijiji in Calgary, Edmonton and Red Deer.",
      "Bin stores in Calgary and Edmonton.",
      "Local buy-and-sell groups in smaller cities and towns.",
      "Amazon.ca and eBay for online sellers.",
    ],
    border: "US freight usually enters Alberta at **Coutts–Sweetgrass**, where Interstate 15 from Montana meets **Highway 4** to Lethbridge. From there freight runs north on **Highway 2 (the Queen Elizabeth II Highway)** between Calgary and Edmonton, and along the **Trans-Canada (Highway 1)** and **Yellowhead (Highway 16)**. Some carriers route Alberta freight through Western Canadian hubs instead. Calgary and Edmonton are routine delivery points.",
    tax: "Alberta has **no provincial sales tax**, so only the federal **GST** applies. GST is normally collected when an imported shipment clears customs, and registered resellers can usually recover it through input tax credits and charge GST when they sell.",
    taxLink: { name: "Canada Revenue Agency: GST/HST for businesses", url: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses.html" },
    climate: "Alberta winters are very cold, with sudden swings when a chinook blows in. Liquids, batteries and cosmetics can freeze in transit or storage, so receive lots into heated space quickly and let electronics warm up before testing them.",
    fits: [
      "[Tools](/lots/tools): trades and DIY buyers across the province.",
      "[Home goods](/lots/home) and [appliances](/lots/appliances): new homes in Calgary and Edmonton.",
      "[Truckloads](/truckloads) for established stores, since no PST keeps resale pricing simple.",
    ],
  },
  {
    slug: "buying-liquidation-lots-manitoba",
    name: "Manitoba",
    short: "MB",
    description: "Buying US liquidation lots in Manitoba: the Emerson crossing, GST and Retail Sales Tax on imports, freight to Winnipeg and where Manitoba resellers sell.",
    excerpt: "Bringing US lots into Manitoba via Emerson, how GST and Manitoba's Retail Sales Tax work, winter receiving and Manitoba resale channels.",
    intro: "Manitoba's market centres on Winnipeg, a major rail and trucking hub, and the province sits directly north of North Dakota and Minnesota. That makes Winnipeg one of the easier Canadian cities to receive US freight.",
    cities: "Winnipeg, Brandon, Steinbach, Portage la Prairie, Thompson and Winkler",
    resale: "Winnipeg has an active bin-store and secondhand scene, and Kijiji and Facebook Marketplace are busy across the province. Rural buyers shop at flea markets and through buy-and-sell groups.",
    channels: [
      "Kijiji and Facebook Marketplace in Winnipeg and Brandon.",
      "Bin stores and discount outlets in Winnipeg.",
      "Flea markets and rural buy-and-sell groups.",
      "Online sellers shipping across the Prairies.",
    ],
    border: "Most US freight for Manitoba crosses at **Emerson–Pembina**, where Interstate 29 from North Dakota becomes **Highway 75** to Winnipeg. Winnipeg's inland port and rail yards make it a regional hub, and the **Trans-Canada (Highway 1)** links it with Brandon and Saskatchewan.",
    tax: "Manitoba charges the federal **GST** and a provincial **Retail Sales Tax (RST)**. GST on imported lots is normally collected at the border. If you are registered to collect RST, you can usually buy inventory for resale without paying RST by quoting your RST number to the supplier, and you charge RST when you sell taxable goods.",
    taxLink: { name: "Manitoba Finance: Retail Sales Tax", url: "https://www.gov.mb.ca/finance/taxation/taxes/retail.html" },
    climate: "Manitoba winters are among the coldest in Canada. Protect liquids, cosmetics and batteries from freezing, receive lots into heated space and allow extra time for blizzards on Highway 75 and the Trans-Canada.",
    fits: [
      "[Home goods](/lots/home): steady demand in Winnipeg.",
      "[Tools](/lots/tools): rural and trades buyers.",
      "[Gaylords](/lots?type=gaylord) for bin stores and flea-market vendors.",
    ],
  },
  {
    slug: "buying-liquidation-lots-saskatchewan",
    name: "Saskatchewan",
    short: "SK",
    description: "Buying US liquidation lots in Saskatchewan: the North Portal crossing, GST and PST on imports, freight to Regina and Saskatoon and Saskatchewan resale tips.",
    excerpt: "Bringing US lots into Saskatchewan, how GST and PST apply to resellers, long-distance freight and cold-weather receiving.",
    intro: "Saskatchewan's two main cities, Regina and Saskatoon, anchor a province of small towns that can be far from big stores. That gives resellers room to supply local buyers with tools, household goods and seasonal items.",
    cities: "Saskatoon, Regina, Prince Albert, Moose Jaw, Swift Current, Yorkton and North Battleford",
    resale: "Kijiji and Facebook Marketplace are the main resale channels in Saskatchewan, with bin stores and discount outlets in Regina and Saskatoon and buy-and-sell groups in rural areas.",
    channels: [
      "Kijiji and Facebook Marketplace in Regina and Saskatoon.",
      "Bin stores and discount outlets in both cities.",
      "Rural buy-and-sell groups and community markets.",
      "Online sellers shipping across the Prairies.",
    ],
    border: "US freight for Saskatchewan commonly crosses at **North Portal–Portal**, south of Estevan, on the route from North Dakota. From there freight reaches Regina and the **Trans-Canada (Highway 1)**, and Saskatoon via **Highway 11** or the **Yellowhead (Highway 16)**. Some carriers route Saskatchewan freight through Winnipeg or Alberta hubs.",
    tax: "Saskatchewan charges the federal **GST** and a provincial **PST**. GST on imported lots is normally collected at the border. Businesses registered with the province for PST can usually buy goods for resale without paying PST by providing their PST number, and they collect PST on taxable sales.",
    taxLink: { name: "Government of Saskatchewan: PST", url: "https://www.saskatchewan.ca/business/taxes-licensing-and-reporting/provincial-taxes-policies-and-bulletins/provincial-sales-tax" },
    climate: "Saskatchewan winters are long and cold, and blowing snow can close highways. Receive lots into heated space, protect liquids and batteries and plan deliveries around the weather.",
    fits: [
      "[Tools](/lots/tools): farm, shop and trades buyers.",
      "[Home goods](/lots/home): small-town households far from big stores.",
      "[General merchandise](/lots/general) for discount outlets.",
    ],
  },
  {
    slug: "buying-liquidation-lots-nova-scotia",
    name: "Nova Scotia",
    short: "NS",
    description: "Buying US liquidation lots in Nova Scotia: freight routes through New Brunswick, HST on imports, coastal storage and where Nova Scotia resellers sell.",
    excerpt: "How US lots reach Nova Scotia, HST for resellers, salt-air storage tips and resale channels in Halifax and across the province.",
    intro: "Nova Scotia's market is led by Halifax, the largest city in Atlantic Canada, with smaller towns across the mainland and Cape Breton. Freight from the US travels farther than to Central Canada, so Nova Scotia resellers do best when they combine lots and plan ahead.",
    cities: "Halifax and Dartmouth, Sydney and Cape Breton, Truro, New Glasgow, Kentville and the Annapolis Valley, Yarmouth",
    resale: "Kijiji is especially popular in Atlantic Canada, alongside Facebook Marketplace. Halifax has discount and secondhand stores, and smaller towns rely on buy-and-sell groups and seasonal markets.",
    channels: [
      "Kijiji and Facebook Marketplace across the province.",
      "Discount and secondhand stores in Halifax–Dartmouth.",
      "Farmers' and seasonal markets for booth vendors.",
      "Online sellers shipping across Atlantic Canada.",
    ],
    border: "Most US freight for Nova Scotia enters Canada in **New Brunswick**, at **Woodstock–Houlton** (Interstate 95 from Maine) or **St. Stephen–Calais**, and continues on the **Trans-Canada** through Moncton to Nova Scotia. Some freight comes via Montreal and Autoroute 20/85. Halifax is a routine delivery point; Cape Breton takes longer.",
    tax: "Nova Scotia uses the **Harmonized Sales Tax (HST)**. GST on imported lots is normally collected at the border, and the provincial part is handled through your GST/HST return if you are registered. Registered resellers can usually claim input tax credits on inventory and charge HST when they sell.",
    taxLink: { name: "Canada Revenue Agency: GST/HST for businesses", url: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses.html" },
    climate: "Salt air and damp weather are hard on cardboard, metal tools and electronics. Store lots indoors with airflow and off the floor. Winter storms can close highways, and late-summer tropical storms sometimes reach the province.",
    fits: [
      "[Home goods](/lots/home): steady demand in Halifax and small towns.",
      "[Tools](/lots/tools): fishing communities, trades and DIY buyers.",
      "[Pallets](/lots?type=pallet): combine several to make long-haul freight worthwhile.",
    ],
  },
  {
    slug: "buying-liquidation-lots-new-brunswick",
    name: "New Brunswick",
    short: "NB",
    description: "Buying US liquidation lots in New Brunswick: crossings at Woodstock and St. Stephen, HST on imports, bilingual selling and where NB resellers sell.",
    excerpt: "New Brunswick is Atlantic Canada's gateway for US freight. Border crossings, HST, bilingual customers and NB resale channels.",
    intro: "New Brunswick is the first stop for most US freight heading to Atlantic Canada, and Moncton has become the region's distribution hub. As Canada's only officially bilingual province, it also has a mix of English- and French-speaking customers.",
    cities: "Moncton and Dieppe, Saint John, Fredericton, Bathurst, Edmundston and Miramichi",
    resale: "Kijiji and Facebook Marketplace are the main resale channels. Moncton, Saint John and Fredericton have discount and secondhand stores, and smaller towns rely on buy-and-sell groups.",
    channels: [
      "Kijiji and Facebook Marketplace across the province.",
      "Discount and secondhand stores in Moncton, Saint John and Fredericton.",
      "Seasonal and farmers' markets for booth vendors.",
      "Online sellers shipping across Atlantic Canada.",
    ],
    border: "US freight enters New Brunswick from Maine at **Woodstock–Houlton**, where Interstate 95 meets the **Trans-Canada (Highway 2)**, and at **St. Stephen–Calais**. From there freight moves to Fredericton, Moncton and Saint John, and on to Nova Scotia and PEI.",
    tax: "New Brunswick uses the **Harmonized Sales Tax (HST)**. GST on imported lots is normally collected at the border, and registered resellers handle the provincial portion and their input tax credits through their GST/HST return.",
    taxLink: { name: "Canada Revenue Agency: GST/HST for businesses", url: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses.html" },
    climate: "Cold, snowy winters and damp springs mean lots should be stored indoors, heated and off the floor. Winter storms can slow freight on the Trans-Canada.",
    fits: [
      "[Home goods](/lots/home) and [general merchandise](/lots/general): steady local demand.",
      "[Tools](/lots/tools): trades, forestry and DIY buyers.",
      "[Gaylords](/lots?type=gaylord): a manageable size for smaller stores.",
    ],
  },
  {
    slug: "buying-liquidation-lots-newfoundland-labrador",
    name: "Newfoundland and Labrador",
    short: "NL",
    description: "Buying US liquidation lots in Newfoundland and Labrador: ferry freight from Nova Scotia, HST on imports, storage tips and where NL resellers sell.",
    excerpt: "How freight reaches Newfoundland and Labrador by ferry, HST for resellers, weather planning and NL resale channels.",
    intro: "Newfoundland and Labrador is an island-and-mainland province where freight takes extra planning. Shopping choices are limited outside St. John's, so goods that are already on the island are valuable to local buyers.",
    cities: "St. John's and the Avalon Peninsula, Corner Brook, Gander, Grand Falls–Windsor, and Labrador communities such as Happy Valley–Goose Bay and Labrador City",
    resale: "Kijiji and Facebook buy-and-sell groups are central to resale in the province. St. John's has secondhand and discount stores, and buyers in smaller communities often order through local groups.",
    channels: [
      "Kijiji and Facebook buy-and-sell groups across the province.",
      "Discount and secondhand stores in St. John's and Corner Brook.",
      "Community markets and seasonal sales.",
      "Online sellers who plan around island shipping times.",
    ],
    border: "US freight usually enters Canada in New Brunswick and travels through Nova Scotia to North Sydney, where **ferries cross to Port aux Basques** (year-round) and, in season, to **Argentia**. From Port aux Basques, the **Trans-Canada (Highway 1)** crosses the island to St. John's. Labrador is served by separate routes. Transit takes longer than mainland deliveries, so ask for a quote early.",
    tax: "Newfoundland and Labrador uses the **Harmonized Sales Tax (HST)**. GST on imported lots is normally collected at the border, and registered resellers handle the provincial portion and input tax credits through their GST/HST return.",
    taxLink: { name: "Canada Revenue Agency: GST/HST for businesses", url: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses.html" },
    climate: "Wind, salt air and long winters are the main risks. Ferry crossings can be delayed by weather, so build slack into your schedule. Store lots indoors, heated and dry.",
    fits: [
      "[Home goods](/lots/home): household items for communities with few big stores.",
      "[Tools](/lots/tools): fishing, trades and DIY buyers.",
      "[Pallets](/lots?type=pallet): combine lots to make the ferry leg worthwhile.",
    ],
  },
  {
    slug: "buying-liquidation-lots-prince-edward-island",
    name: "Prince Edward Island",
    short: "PE",
    description: "Buying US liquidation lots in Prince Edward Island: freight over the Confederation Bridge, HST on imports, seasonal demand and where PEI resellers sell.",
    excerpt: "How US lots reach PEI over the Confederation Bridge, HST for resellers, summer tourist demand and Island resale channels.",
    intro: "Prince Edward Island is Canada's smallest province, with a busy summer tourist season and a close-knit local market. Freight arrives over the Confederation Bridge from New Brunswick, so deliveries are simpler than many people expect for an island.",
    cities: "Charlottetown, Summerside, Stratford, Cornwall and Montague",
    resale: "Kijiji and Facebook Marketplace are the main resale channels on the Island. Summer brings tourists and cottage owners, while winter sales shift online.",
    channels: [
      "Kijiji and Facebook Marketplace across PEI.",
      "Secondhand and discount stores in Charlottetown and Summerside.",
      "Summer markets for booth vendors.",
      "Online sellers shipping across the Maritimes.",
    ],
    border: "US freight usually enters Canada in New Brunswick and reaches PEI over the **Confederation Bridge** from Cape Jourimain to Borden-Carleton. A seasonal ferry also links Wood Islands with Nova Scotia. Charlottetown and Summerside are short drives from the bridge.",
    tax: "PEI uses the **Harmonized Sales Tax (HST)**. GST on imported lots is normally collected at the border, and registered resellers handle the provincial portion and input tax credits through their GST/HST return.",
    taxLink: { name: "Canada Revenue Agency: GST/HST for businesses", url: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses.html" },
    climate: "Salt air, damp springs and winter storms mean lots should be stored indoors and dry. High winds can occasionally restrict traffic on the bridge.",
    fits: [
      "[Home goods](/lots/home): cottages and summer rentals.",
      "[Toys](/lots/toys): tourist-season and holiday sales.",
      "[Case packs](/lots?type=casepack): manageable stock for a small market.",
    ],
  },
  {
    slug: "buying-liquidation-lots-northern-canada",
    name: "Yukon, Northwest Territories and Nunavut",
    short: "North",
    description: "Buying US liquidation lots in Yukon, the NWT and Nunavut: highway, barge and sealift freight, GST only, cold storage and northern resale tips.",
    excerpt: "Freight to Whitehorse, Yellowknife and Iqaluit by highway, barge and sealift, GST-only territories and how northern resellers plan their buying.",
    intro: "Canada's three territories have small populations, very long supply lines and few big stores, so local demand for household goods, tools and winter gear is real. Freight is the hard part: costs and transit times are far higher than in the south, so northern buyers plan carefully and buy less often in bigger, denser shipments.",
    cities: "Whitehorse and Dawson City (Yukon), Yellowknife, Hay River and Inuvik (Northwest Territories), and Iqaluit and Rankin Inlet (Nunavut)",
    resale: "Facebook buy-and-sell groups are the main resale channel in every territory. Whitehorse and Yellowknife have small secondhand stores, and community sales are common.",
    channels: [
      "Facebook buy-and-sell groups in each community.",
      "Secondhand stores in Whitehorse and Yellowknife.",
      "Community sales and markets.",
      "Online sellers who plan around northern shipping times.",
    ],
    border: "Yukon is reached by road on the **Alaska Highway** through northern BC, and Whitehorse is a regular trucking destination. Yellowknife and the southern NWT are served by the **Mackenzie Highway** from Alberta; some communities depend on winter roads or barges. Nunavut has **no road link to the south**: freight arrives by **summer sealift** or by air cargo, so lots for Nunavut need to be ordered well ahead of the sealift season.",
    tax: "The territories have **no territorial sales tax**, so only the federal **GST** applies. GST is normally collected when an imported shipment clears customs, and registered resellers can usually recover it through input tax credits.",
    taxLink: { name: "Canada Revenue Agency: GST/HST for businesses", url: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses.html" },
    climate: "Extreme cold is the main risk. Liquids, batteries, cosmetics and electronics can be ruined if they freeze, so shipments need heated storage on arrival, and electronics should warm up before testing. Winter roads and weather can delay deliveries for days.",
    fits: [
      "[Tools](/lots/tools): essential for remote households and trades.",
      "[Home goods](/lots/home): household items that are costly to buy one at a time.",
      "[Apparel](/lots/apparel): winter wear and layers.",
    ],
  },
];

const PROVINCE_SLUGS = P.map((p) => p.slug);

function body(p: ProvinceData): string {
  const others = PROVINCE_SLUGS.filter((s) => s !== p.slug);
  const i = PROVINCE_SLUGS.indexOf(p.slug);
  const near = [others[(i) % others.length], others[(i + 1) % others.length]].map((s) => P.find((x) => x.slug === s)!);
  return `${p.intro}

## Where ${p.name} resellers sell

Liquidation buyers in ${p.name} serve customers in ${p.cities}. ${p.resale}

${p.channels.map((c) => `- ${c}`).join("\n")}

## Getting US lots into ${p.name}

${p.border}

Every cross-border shipment is declared to the Canada Border Services Agency, usually through a customs broker arranged with the carrier. We ship cross-border lots with a commercial invoice and the details your broker needs. Our guide to [buying US liquidation pallets from Canada](/guides/buying-us-liquidation-pallets-from-canada) explains brokers, duties and landed cost step by step, and the [shipping page](/shipping) lists current transit estimates.

## Sales tax on lots you resell in ${p.name}

${p.tax}

Tax rules change, so confirm what applies to your business with [${p.taxLink.name}](${p.taxLink.url}) or your accountant.
${p.extra ? `\n## ${p.extra.heading}\n\n${p.extra.text}\n` : ""}
## Weather, storage and receiving

${p.climate}

Tell us your delivery type when you ask for a quote: a business with a loading dock is simplest, while a home or a site without a dock needs a liftgate truck. Check the lot and packaging with the driver before signing, and note any visible damage on the delivery receipt.

## Lot formats that suit ${p.name} buyers

${p.fits.map((f) => `- ${f}`).join("\n")}

Liquidation lots are sold as described in each listing, and contents and condition vary from lot to lot, especially in customer returns. Our guide to [lot sizes](/guides/liquidation-lot-sizes-case-pack-gaylord-pallet-truckload) helps you choose between case packs, gaylords, pallets and truckloads.

## Next steps

Browse the [catalogue](/lots) or our [Canada page](/canada), add lots to your order list and [request a quote](/order-list?mode=quote) with your ${p.name} postal code to see freight before you pay. Questions about a lot's origin or paperwork? [Contact us](/contact).

Also see our guides for [${near[0]!.name}](/guides/${near[0]!.slug}) and [${near[1]!.name}](/guides/${near[1]!.slug}).

*General information, not tax or customs advice. Confirm current rules with the CBSA, a licensed customs broker or your accountant.*`;
}

export const PROVINCE_GUIDES: Guide[] = P.map((p) => ({
  slug: p.slug,
  region: "province",
  title: `Buying Liquidation Lots in ${p.name}: Freight, Sales Tax and Resale`,
  seoTitle: p.short === "North" ? "Buying Liquidation Lots in Yukon, NWT and Nunavut" : `Buying Liquidation Lots in ${p.name} (${p.short}) | Guide`,
  description: p.description,
  excerpt: p.excerpt,
  published: "2026-12-10",
  body: body(p),
}));
