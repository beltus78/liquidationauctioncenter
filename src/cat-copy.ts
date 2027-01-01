// Long-form copy for category pages (/lots/<cat>), shown below the lot grid, with an FAQ block
// (FAQPage JSON-LD). Same simple markdown as guides (see src/guides.ts): internal paths WITHOUT
// the language prefix (the renderer adds /en, /fr or /es); paths that already start with /en/
// are kept as-is (used to link English-only guides from FR/ES pages).
// Never write prices, guaranteed contents/condition, invented statistics or bidding.
import type { CatSlug } from "./catalog";
import type { Lang } from "./i18n";

export type CatCopy = {
  /** Meta description, 140–160 chars. */
  description?: string;
  heading: string;
  body: string;
  faqHeading: string;
  faq: [q: string, a: string][];
};

const GUIDE_IPHONE = "/en/guides/buying-used-iphones-in-bulk-reseller-checks";

export const CAT_COPY: Partial<Record<CatSlug, Partial<Record<Lang, CatCopy>>>> = {
  phones: {
    en: {
      description: "Bulk iPhone and phone lots for resellers: returns, overstock and mixed-generation case packs, with what to check per unit (IMEI, iCloud, carrier lock).",
      heading: "Buying bulk iPhone and phone lots",
      body: `Whether you search for bulk refurbished, pre-owned or used Apple phones, the buying questions are the same: what format the lot comes in, what the condition words mean, and what to check on every unit before you list it. Note that "Auction" is only part of our name: every lot here has a fixed price, with no bidding.

### Lot formats for phones

- **Case packs** are the usual format for phones: a carton of one model line or a mix of generations. They are compact, easy to store and a sensible first order. See all [case packs](/lots?type=casepack). Android buyers can also ask for [Galaxy smartphone case packs](/lot/galaxy-smartphones-case-pack), [tablets](/lot/tablets-mixed-case-pack) and [smartwatches and fitness trackers](/lot/smartwatch-fitness-tracker-case-pack), which we source to order.
- **Gaylords** suit lower-value, high-count goods such as cases, chargers and cables, like the [phone accessories gaylord](/lot/phone-cases-accessories-gaylord).
- **Pallets** appear for mixed tablets and laptops, such as the [iPad and MacBook pallet](/lot/ipad-macbook-mixed-pallet), and for volume buyers of [mixed-brand Android phones](/lot/unlocked-android-phones-pallet).

### Condition and grading terms, explained

Each lot is labelled by where the stock comes from. **New overstock** is unsold surplus, usually sealed. **Customer returns** were sent back by shoppers: some look new, others show screen or battery wear. Resellers then grade each unit themselves, often on a letter scale (A for like-new down to C, D or E for heavy wear or parts). Scales differ from seller to seller, so describe your own grades in plain words. "Refurbished" should only be used for phones that have actually been repaired and tested, and "pre-owned" or "used" for phones that had a previous owner.

### What to check on every unit

- **IMEI and blacklist status**: look up each IMEI (Stolen Phone Checker in the US, Device Check Canada).
- **Activation Lock / iCloud**: the phone must finish setup without asking for a previous Apple Account.
- **Carrier lock**: Settings > General > About should show "No SIM restrictions".
- **Battery health and parts history**: note the maximum capacity and any unknown-part messages.
- **Function**: screen, cameras, audio, buttons, Face ID or Touch ID, charging.

Our full checklist is in the guide to [buying used iPhones in bulk](${GUIDE_IPHONE}); for mixed, damaged or locked returns, see how to [triage distressed phone inventory](/guides/distressed-phone-inventory-triage-liquidation) into resell, repair, parts and recycle piles. Each lot page describes its own contents and condition, which vary from lot to lot. For several lots, or delivery to Canada, [request a quote](/order-list?mode=quote).`,
      faqHeading: "Phone lots: frequently asked questions",
      faq: [
        ["Are these phone lots sold at auction?", "No. Auction is only part of our name. Every phone lot sells at a fixed price, shown on its page or, for lots marked “Price on request”, quoted to you. You add it to your order list and either order it or request a quote, with no bidding."],
        ["What do grades A, B and C mean in a phone lot?", "Letter grades describe cosmetic and functional condition, typically A for like-new, B for light wear and C or lower for heavy wear or parts. There is no single industry standard, so our lots are described by source (customer returns, new overstock or mixed) and you grade each unit yourself after testing."],
        ["Are the phones checked for IMEI blacklist and iCloud lock?", "Phones are IMEI-checked before shipping, as each phone lot page explains. We still recommend running your own IMEI, Activation Lock and carrier-lock checks on every unit when the lot arrives, and recording the result on your intake sheet."],
        ["Is the condition of each phone guaranteed?", "No. Liquidation lots are sold as described on the listing, and individual units in returns or mixed lots can have screen, battery or functional issues. Budget for some units that need repair or sell for parts. Our returns page explains arrival claims for lots that differ materially from their listing."],
        ["Which lot format is best for a first phone order?", "A case pack. It keeps the unit count manageable, lets you learn how long testing and grading take, and is easy to store. Gaylords and pallets make more sense once you know how your grades sell."],
        ["Can resellers in Canada buy phone lots?", "Yes. We deliver to every Canadian province and territory, with pricing in CAD or USD. Plan for customs clearance, GST/HST and any provincial sales tax; request a quote and we confirm the delivered total before you pay."],
      ],
    },
    fr: {
      description: "Lots d'iPhone et de téléphones en gros pour revendeurs : retours, surplus et générations mixtes, et quoi vérifier par appareil (IMEI, iCloud, opérateur).",
      heading: "Acheter des lots d'iPhone et de téléphones en gros",
      body: `Que vous cherchiez des téléphones Apple reconditionnés, d'occasion ou usagés en gros, les questions sont les mêmes : le format du lot, le sens des mentions d'état et les vérifications à faire sur chaque appareil avant de le revendre. « Auction » ne fait partie que de notre nom : chaque lot a un prix fixe, sans enchères.

### Formats de lots pour les téléphones

- **Les caisses (case packs)** sont le format habituel : un carton d'une même gamme ou de générations mixtes, compact et facile à entreposer. Voir toutes les [caisses](/lots?type=casepack). Pour Android, demandez aussi nos lots sur commande de [téléphones Galaxy](/lot/galaxy-smartphones-case-pack), de [tablettes](/lot/tablets-mixed-case-pack) et de [montres intelligentes](/lot/smartwatch-fitness-tracker-case-pack).
- **Les gaylords** conviennent aux accessoires nombreux et moins chers (étuis, chargeurs, câbles), comme le [gaylord d'accessoires de téléphone](/lot/phone-cases-accessories-gaylord).
- **Les palettes** servent surtout aux tablettes et portables mixtes, comme la [palette iPad et MacBook](/lot/ipad-macbook-mixed-pallet), et aux acheteurs en volume de [téléphones Android multimarques](/lot/unlocked-android-phones-pallet).

### Les mentions d'état et les grades

Chaque lot indique la provenance de la marchandise. **Le surplus neuf** est du stock invendu, en général scellé. **Les retours clients** ont été rapportés en magasin : certains semblent neufs, d'autres montrent une usure d'écran ou de batterie. Les revendeurs attribuent ensuite eux-mêmes un grade à chaque appareil, souvent une lettre (A pour comme neuf jusqu'à C, D ou E pour forte usure ou pièces). Les échelles varient d'un vendeur à l'autre : décrivez vos grades en mots simples. Réservez « reconditionné » aux téléphones réellement réparés et testés.

### À vérifier sur chaque appareil

- **IMEI et liste noire** : vérifiez chaque IMEI (Device Check Canada, Stolen Phone Checker aux États-Unis).
- **Verrouillage d'activation / iCloud** : la configuration doit se terminer sans demander l'ancien compte Apple.
- **Verrouillage opérateur** : Réglages > Général > Informations doit indiquer « Aucune restriction SIM ».
- **État de la batterie et historique des pièces** : notez la capacité maximale et tout message de pièce inconnue.
- **Fonctionnement** : écran, caméras, son, boutons, Face ID ou Touch ID, recharge.

La liste complète se trouve dans notre guide [Buying used iPhones in bulk](${GUIDE_IPHONE}) (en anglais). Chaque fiche de lot décrit son contenu et son état, qui varient d'un lot à l'autre. Pour plusieurs lots ou une livraison au Canada, [demandez une soumission](/order-list?mode=quote).`,
      faqHeading: "Lots de téléphones : questions fréquentes",
      faq: [
        ["Ces lots de téléphones sont-ils vendus aux enchères ?", "Non. « Auction » ne fait partie que de notre nom. Chaque lot se vend à prix fixe, affiché sur sa fiche ou, pour les lots « Prix sur demande », indiqué dans votre soumission : vous l'ajoutez à votre liste, puis vous commandez ou demandez une soumission, sans enchères."],
        ["Que signifient les grades A, B et C ?", "Les lettres décrivent l'état esthétique et fonctionnel : en général A pour comme neuf, B pour légère usure et C ou moins pour forte usure ou pièces. Il n'existe pas de norme unique ; nos lots sont décrits par provenance (retours clients, surplus neuf ou mixte) et vous classez chaque appareil après vos tests."],
        ["Les téléphones sont-ils vérifiés (IMEI, iCloud) ?", "Les téléphones sont vérifiés par IMEI avant l'expédition, comme l'indique chaque fiche de lot. Nous recommandons tout de même de refaire vos propres vérifications IMEI, verrouillage d'activation et opérateur sur chaque appareil à la réception."],
        ["L'état de chaque téléphone est-il garanti ?", "Non. Les lots de liquidation sont vendus tels que décrits, et des appareils d'un lot de retours ou mixte peuvent présenter des défauts d'écran, de batterie ou de fonctionnement. Prévoyez des unités à réparer ou à vendre pour pièces. Notre page retours explique les réclamations à l'arrivée."],
        ["Quel format choisir pour une première commande ?", "Une caisse (case pack) : le nombre d'appareils reste raisonnable, vous apprenez combien de temps prennent les tests et le classement, et l'entreposage est simple."],
        ["Peut-on acheter des lots de téléphones depuis le Canada ?", "Oui. Nous livrons dans toutes les provinces et tous les territoires, avec des prix en CAD ou en USD. Prévoyez le dédouanement, la TPS/TVH et la taxe provinciale ; demandez une soumission et nous confirmons le total livré avant le paiement."],
      ],
    },
    es: {
      description: "Lotes de iPhone y celulares al por mayor para revendedores: devoluciones, excedentes y generaciones mixtas, y qué revisar en cada equipo (IMEI, iCloud).",
      heading: "Comprar lotes de iPhone y celulares al por mayor",
      body: `Ya busques celulares Apple reacondicionados, seminuevos o usados al por mayor, las preguntas son las mismas: en qué formato llega el lote, qué significan los términos de condición y qué revisar en cada equipo antes de venderlo. «Auction» es solo parte de nuestro nombre: cada lote tiene precio fijo, sin subastas ni pujas.

### Formatos de lote para celulares

- **Las cajas (case packs)** son el formato habitual: un cartón de una misma línea o de generaciones mixtas, compacto y fácil de guardar. Ver todas las [cajas](/lots?type=casepack). Para Android también conseguimos por encargo [celulares Galaxy](/lot/galaxy-smartphones-case-pack), [tabletas](/lot/tablets-mixed-case-pack) y [relojes inteligentes](/lot/smartwatch-fitness-tracker-case-pack).
- **Los gaylords** sirven para accesorios de alto volumen (fundas, cargadores, cables), como el [gaylord de accesorios para celular](/lot/phone-cases-accessories-gaylord).
- **Los palés** se usan sobre todo para tabletas y laptops mixtas, como el [palé de iPad y MacBook](/lot/ipad-macbook-mixed-pallet), y para compradores por volumen de [celulares Android de marcas surtidas](/lot/unlocked-android-phones-pallet).

### Condición y grados, explicados

Cada lote indica de dónde viene la mercancía. **El excedente nuevo** es inventario sin vender, normalmente sellado. **Las devoluciones de clientes** fueron regresadas a la tienda: algunas parecen nuevas y otras muestran desgaste de pantalla o batería. Luego el revendedor asigna un grado a cada equipo, a menudo con letras (A para como nuevo hasta C, D o E para mucho desgaste o piezas). Las escalas cambian de un vendedor a otro, así que describe tus grados con palabras claras. Usa «reacondicionado» solo para equipos que de verdad se repararon y probaron.

### Qué revisar en cada equipo

- **IMEI y lista negra**: consulta cada IMEI (Stolen Phone Checker en EE. UU., Device Check Canada en Canadá).
- **Bloqueo de activación / iCloud**: la configuración debe terminar sin pedir la cuenta de Apple anterior.
- **Bloqueo de operador**: Ajustes > General > Información debe mostrar «Sin restricciones de SIM».
- **Salud de la batería e historial de piezas**: anota la capacidad máxima y cualquier aviso de pieza desconocida.
- **Funcionamiento**: pantalla, cámaras, audio, botones, Face ID o Touch ID y carga.

La lista completa está en nuestra guía [Buying used iPhones in bulk](${GUIDE_IPHONE}) (en inglés). Cada ficha de lote describe su contenido y condición, que varían de un lote a otro. Para varios lotes o envío a Canadá, [pide una cotización](/order-list?mode=quote).`,
      faqHeading: "Lotes de celulares: preguntas frecuentes",
      faq: [
        ["¿Estos lotes de celulares se venden en subasta?", "No. «Auction» es solo parte de nuestro nombre. Cada lote se vende a precio fijo, indicado en su ficha o, en los lotes con «Precio a consultar», en tu cotización: lo agregas a tu lista y haces el pedido o pides una cotización, sin pujas."],
        ["¿Qué significan los grados A, B y C?", "Las letras describen la condición estética y de funcionamiento: por lo general A es como nuevo, B tiene desgaste leve y C o menos tiene mucho desgaste o es para piezas. No hay un estándar único; nuestros lotes se describen por origen (devoluciones, excedente nuevo o mixto) y tú asignas el grado de cada equipo después de probarlo."],
        ["¿Se revisan los celulares por IMEI e iCloud?", "Los celulares se revisan por IMEI antes del envío, como explica cada ficha de lote. Aun así recomendamos repetir tus propias revisiones de IMEI, bloqueo de activación y bloqueo de operador en cada equipo al recibir el lote."],
        ["¿Se garantiza la condición de cada celular?", "No. Los lotes de liquidación se venden tal como se describen, y algunos equipos de un lote de devoluciones o mixto pueden tener fallas de pantalla, batería o funcionamiento. Calcula algunas unidades para reparar o vender como piezas. Nuestra página de devoluciones explica los reclamos al recibir."],
        ["¿Qué formato conviene para un primer pedido?", "Una caja (case pack): mantiene un número manejable de equipos, te enseña cuánto tardan las pruebas y la clasificación, y es fácil de guardar."],
        ["¿Pueden comprar revendedores en Canadá?", "Sí. Entregamos en todas las provincias y territorios, con precios en CAD o USD. Considera el despacho de aduanas, el GST/HST y el impuesto provincial; pide una cotización y confirmamos el total entregado antes del pago."],
      ],
    },
  },
  apparel: {
    en: {
      description: "Clothing and shoe liquidation pallets from department-store returns, shelf pulls and warehouse-club overstock, with how to sort, size and price them.",
      heading: "Department-store and warehouse-club apparel liquidation",
      body: `Many resellers search for clothing liquidation by the name of the store they shop at. What actually matters is the channel the goods came from, because that decides how the lot looks when you open it. Our apparel and footwear lots are described by channel and condition, never by a promise about one retailer, and every lot has a fixed price, with no bidding ("Auction" is only part of our name).

### The three channels behind most clothing lots

- **Department-store returns and shelf pulls.** Mall-style stores pull seasonal stock, end-of-line sizes and items from returns counters. Expect mixed women's, men's and kids' clothing, activewear, shoes and accessories, often still tagged, as in our [department store apparel pallet](/lot/department-store-apparel-pallet) and [athletic shoes pallet](/lot/athletic-shoes-pallet).
- **Warehouse-club overstock.** Membership warehouse stores buy deep in a few lines, so their surplus tends to be new, sealed multipacks and basics in larger runs of the same item, like the [warehouse club apparel pallet](/lot/warehouse-club-apparel-pallet). Less variety, easier to list.
- **Online returns.** Polybagged tops, dresses, activewear and denim sent back by web shoppers, usually for fit. See the [online-return apparel gaylord](/lot/amazon-apparel-gaylord).

Footwear has its own lots: [boxed mixed footwear](/lot/shoebox-mixed-footwear-pallet), and seasonal lines such as [winter outerwear](/lot/winter-outerwear-pallet) and [heavy-duty workwear](/lot/carhartt-workwear-pallet). Volume buyers who sort by weight can look at the [clothing bale truckload](/lot/clothing-bales-truckload).

### Sorting a clothing lot

1. **Separate by condition first:** tagged new, untagged like-new, and pieces needing a wash, a button or a stain check.
2. **Then by size and department,** so you see which sizes you actually received before you plan racks or listings.
3. **Pair shoes as you go** and set aside singles; boxed shoes with damaged boxes still sell, but say so.
4. **Pull anything with safety concerns**, such as children's items under a recall; check recalls at cpsc.gov or Health Canada.

Clothing sells best when it matches the season, so time an outerwear order for autumn and activewear for the new year. In Canada, garments need a bilingual fibre-content label, which most branded pieces already carry. Each lot page lists typical contents; actual sizes, styles and condition vary from lot to lot. For a mixed order or delivery to Canada, [request a quote](/order-list?mode=quote).`,
      faqHeading: "Apparel lots: frequently asked questions",
      faq: [
        ["Do your clothing lots come from a specific retailer?", "We describe lots by channel (department-store returns and shelf pulls, warehouse-club overstock, online returns) and condition rather than promising a single store. Brands can appear in the item list when they are typical of the lot, but contents vary from lot to lot."],
        ["What is the difference between shelf pulls and customer returns in clothing?", "Shelf pulls were taken off the sales floor unsold, often for the end of a season, so most pieces are new and many still have tags. Customer returns were bought and brought back; some are unworn, others need a wash or a small repair."],
        ["Are sizes and styles guaranteed?", "No. Apparel lots are sold as described on the listing, and the size and style mix varies from lot to lot. Sort and count sizes when the lot arrives before you plan displays or listings."],
        ["Which apparel lot suits a first order?", "A single pallet or gaylord from one channel, such as new warehouse-club overstock, is the easiest to sort and list. Mixed returns pay off once you have a sorting routine and somewhere to sell lower grades."],
        ["Can I buy clothing lots in Canada?", "Yes. We deliver to every province and territory with pricing in CAD or USD. Allow for customs clearance and GST/HST; request a quote and we confirm the delivered total before you pay."],
      ],
    },
  },
  beauty: {
    en: {
      description: "Health and beauty liquidation lots from pharmacy shelf pulls and overstock: vitamins, skin care, cosmetics and fragrance, with expiry and labelling checks.",
      heading: "Pharmacy and drugstore health & beauty liquidation",
      body: `Searches for pharmacy or drugstore liquidation usually mean one thing: health and beauty stock that left a store shelf unsold. Our health and beauty lots are described by channel and condition, not by a promise about one chain, and every lot has a fixed price, with no bidding ("Auction" is only part of our name).

### Where health and beauty lots come from

- **Pharmacy shelf pulls.** Stores reset planograms, change packaging and clear seasonal displays, which pulls vitamins, skin care, oral care and first-aid items off the shelf. The [pharmacy health and beauty pallet](/lot/pharmacy-health-beauty-pallet) is this kind of lot, and it is checked for expiry dates before shipping.
- **Cosmetics shelf pulls.** Discontinued shades and display resets produce [makeup and cosmetics gaylords](/lot/makeup-cosmetics-gaylord): palettes, lip products and nail polish in high counts.
- **Brand and distributor overstock.** New, boxed surplus such as the [fragrance case pack](/lot/fragrance-case-pack), [body mists](/lot/victoria-secret-mists-case-pack) and [wigs and hair extensions](/lot/hair-wigs-case-pack). Case packs are a low-risk way to test a category.

### Checks before you list

1. **Expiry and lot codes.** Sort by date as soon as the lot arrives and sell the shortest-dated items first. Products without a printed date may carry a period-after-opening symbol instead.
2. **Seals and tamper evidence.** Set aside anything opened, swatched or with a broken seal; most marketplaces will not accept it as new.
3. **Labels in Canada.** Cosmetics sold in Canada need bilingual English and French labelling, and vitamins and supplements are natural health products that should carry an NPN. US-only packaging may suit export or a US sales channel better.
4. **Marketplace rules.** Several online marketplaces restrict topicals, supplements and fragrance or require approval; check before you buy for a channel.

Store beauty stock cool and dry, away from direct sun, especially fragrance and nail polish. Each lot page lists typical contents; actual items and dates vary from lot to lot. For several lots or delivery to Canada, [request a quote](/order-list?mode=quote).`,
      faqHeading: "Health & beauty lots: frequently asked questions",
      faq: [
        ["Do your health and beauty lots come from a specific pharmacy chain?", "We describe lots by channel (pharmacy and cosmetics shelf pulls, brand overstock) and condition rather than promising a single chain. Brands can appear in a lot's item list when they are typical of it, but contents vary from lot to lot."],
        ["How are expiry dates handled?", "The pharmacy health and beauty pallet is checked for expiry dates before shipping, as its lot page explains. We still recommend sorting every lot by date on arrival and selling short-dated items first."],
        ["Is the condition of every item guaranteed?", "No. Lots are sold as described on the listing. Shelf pulls are mostly new, but some boxes can be dented or items opened. Set those aside and price or dispose of them separately."],
        ["Can I resell vitamins and supplements from a lot?", "Usually yes, if they are sealed and in date, but rules depend on where you sell. Some marketplaces need approval for supplements and topicals, and in Canada natural health products should carry an NPN. Check your channel's rules first."],
        ["Which beauty lot is best for a first order?", "A case pack such as fragrance or body mists keeps the count manageable and the products easy to list. Mixed pharmacy pallets suit bin stores, discount shops and flea market booths that can move many low-price items."],
      ],
    },
  },
  appliances: {
    en: {
      description: "Appliance liquidation pallets and truckloads from warehouse-club and big-box returns, shelf pulls and scratch-and-dent stock, with testing and freight tips.",
      heading: "Warehouse-club and big-box appliance liquidation",
      body: `Appliance resellers often search by the name of a warehouse club or home store, but the useful questions are the channel, the condition label and how the goods will reach you. Our appliance lots are described that way, never by a promise about one retailer, and every lot has a fixed price, with no bidding ("Auction" is only part of our name).

### The kinds of appliance lots

- **Warehouse-club shelf pulls and overstock.** Membership stores carry deep runs of a few countertop models, so their surplus is often several units of the same microwaves, toaster ovens and slow cookers, mostly unused with box wear, like the [microwaves and countertop appliances pallet](/lot/hamilton-beach-microwave-pallet).
- **Big-box customer returns.** Mixed small kitchen and floor-care returns: [countertop kitchen appliances](/lot/kitchen-appliance-pallet), [pressure cookers and vacuums](/lot/instant-pot-vacuum-mix-pallet), [cookware and small appliances](/lot/kitchen-cookware-small-appliances-pallet) and a [small household appliances gaylord](/lot/kenmore-black-decker-gaylord). Some units are like new, others need a part or a clean.
- **Seasonal and home-improvement returns.** [Window and portable air conditioners](/lot/air-conditioner-pallet) return in volume after summer.
- **Major appliances.** [Compact fridges, ranges and espresso machines](/lot/major-appliance-mixed-pallet) by the pallet, and the [scratch-and-dent major appliances truckload](/lot/scratch-dent-appliances-truckload) for outlets that can sell washers, dryers and refrigerators with cosmetic marks. Restaurant buyers can ask for the [commercial kitchen equipment pallet](/lot/commercial-kitchen-equipment-pallet), sourced to order.

### Test before you sell

1. **Power and core function:** heats, cools, spins or suctions as it should, with no burning smell or tripped breaker.
2. **Parts count:** turntables, carafes, filters, hoses, window kits and remotes are the parts most often missing.
3. **Recalls:** look up model numbers at cpsc.gov in the US or the Health Canada recalls site before you list.
4. **Grade honestly:** new in box, open box, used working, or for parts.

Large appliances need a dock, a forklift or liftgate delivery, so read our guide to [receiving liquidation freight](/guides/receiving-liquidation-freight-dock-liftgate-damage-claims) before you order a pallet of fridges or a truckload. Each lot page lists typical contents; actual models and condition vary from lot to lot. For a truckload or delivery to Canada, [request a quote](/order-list?mode=quote).`,
      faqHeading: "Appliance lots: frequently asked questions",
      faq: [
        ["Do your appliance lots come from a specific store?", "We describe lots by channel (warehouse-club shelf pulls and overstock, big-box customer returns, seasonal returns, scratch-and-dent) and condition rather than promising a single retailer. Brands can appear in the item list when they are typical of the lot, but contents vary."],
        ["Are returned appliances in working order?", "Not always. Returns can include units that work perfectly, units missing a part and units that need repair. Lots are sold as described on the listing, so test every unit and grade it before you price it."],
        ["What does scratch and dent mean for appliances?", "Scratch-and-dent appliances have cosmetic damage such as dents, scuffs or marked panels. The lot page describes the condition; check each machine on arrival and disclose the marks when you sell."],
        ["How are appliance pallets and truckloads delivered?", "By freight carrier. A loading dock or forklift is easiest; without one, ask for liftgate delivery when you request a quote. Inspect the load before you sign the delivery receipt."],
        ["Can I buy appliance lots for delivery to Canada?", "Yes. We deliver to every province and territory with pricing in CAD or USD. Allow for customs clearance, GST/HST and any provincial environmental handling fees on appliances; request a quote and we confirm the delivered total before you pay."],
      ],
    },
  },
  home: {
    fr: {
      description: "Lots de liquidation maison et saisonnier : retours de rénovation, terrasse, déco des fêtes, literie et tapis, à prix fixe, livrés aux États-Unis et au Canada.",
      heading: "Liquidation maison, rénovation et saisonnier : bien choisir son lot",
      body: `Beaucoup de revendeurs cherchent des lots de liquidation de grandes surfaces de rénovation : mobilier de terrasse, décorations des fêtes, articles d'entretien, petit outillage. Les vraies questions sont ailleurs que dans le nom du magasin : de quel canal vient la marchandise, dans quel état elle arrive et à quel moment de l'année la revendre. Nos lots sont décrits ainsi, à prix fixe et sans enchères (« Auction » ne fait partie que de notre nom).

### D'où viennent les lots maison et saisonniers

- **Retours clients de rénovation et de saison.** Ventilateurs, aspirateurs, articles d'extérieur et pièces de terrasse rapportés en magasin : certains sont neufs dans une boîte ouverte, d'autres incomplets ou marqués. Voir la [palette d'articles saisonniers d'extérieur](/lot/seasonal-outdoor-ride-on-pallet) et la [palette aspirateurs, ventilateurs et maison](/lot/lasko-shark-home-pallet).
- **Fin de saison et surplus des fêtes.** Après Noël, les invendus et retours de décorations, de sapins artificiels et de nettoyeurs de tapis repartent en liquidation : [sapins de Noël artificiels](/lot/christmas-trees-pallet), [nettoyeurs de tapis et décorations des fêtes](/lot/bissell-christmas-mixed-pallet).
- **Surstock neuf de décoration.** Stock invendu, en général emballé : [bougies parfumées](/lot/yankee-candle-case-pack) en caisse, [tapis décoratifs](/lot/rugs-pallet) et [literie et textiles de maison](/lot/bedding-home-textiles-pallet).
- **Outillage et motorisé d'extérieur.** Tondeuses, taille-bordures, souffleurs et nettoyeurs haute pression se trouvent dans la catégorie [outillage](/lots/tools), par exemple la [palette d'équipement motorisé d'extérieur](/lot/toro-ryobi-outdoor-power-pallet).

### Acheter à contre-saison

Le saisonnier se vend mieux quand on l'achète tôt. Les décorations des fêtes reçues en janvier se revendent à l'automne suivant ; le mobilier et les accessoires de terrasse achetés en fin d'été repartent au printemps. Prévoyez donc l'entreposage : des boîtes de sapins et de décorations prennent beaucoup de place pendant des mois. Pour un premier achat, une [caisse](/lots?type=casepack) ou une seule palette permet de tester votre clientèle avant de passer à plusieurs [palettes](/lots?type=pallet).

### Vérifier chaque article avant de le revendre

1. **Pièces et quincaillerie :** pieds de sapin, vis de meubles de terrasse, télécommandes, filtres et accessoires sont souvent absents des retours.
2. **Fonctionnement :** guirlandes lumineuses, ventilateurs et aspirateurs se testent sur une prise avant la mise en vente.
3. **Rappels :** vérifiez les numéros de modèle sur le site des rappels de Santé Canada ou sur cpsc.gov aux États-Unis.
4. **Classement honnête :** neuf, boîte ouverte, usagé fonctionnel ou pour pièces.

### Revendre au Québec et ailleurs au Canada

Nous livrons dans toutes les provinces, avec des prix en CAD ou en USD. Au Québec, l'étiquetage et les emballages destinés aux consommateurs doivent être offerts en français ; les produits électriques vendus au Canada doivent porter une marque de certification reconnue. Notre [guide d'achat pour le Québec](/guides/buying-liquidation-lots-quebec) explique le passage de la frontière et les taxes (TPS/TVQ), et la page [Canada](/canada) résume la livraison. Chaque fiche décrit le contenu habituel du lot ; le contenu réel et l'état varient d'un lot à l'autre. Pour plusieurs lots ou une livraison au Canada, [demandez une soumission](/order-list?mode=quote).`,
      faqHeading: "Lots maison et saisonniers : questions fréquentes",
      faq: [
        ["Ces lots proviennent-ils d'une chaîne de rénovation précise ?", "Chaque fiche indique la provenance et l'état annoncés (retours clients, surstock neuf ou état mixte), mais le contenu exact varie d'un lot à l'autre. Les noms de détaillants et de marques décrivent la provenance ou le contenu ; nous ne sommes affiliés à aucune de ces entreprises."],
        ["Ces lots sont-ils vendus aux enchères ?", "Non. « Auction » ne fait partie que de notre nom. Chaque lot a un prix fixe : vous l'ajoutez à votre liste de commande, puis vous commandez ou demandez une soumission, sans enchères."],
        ["Quand acheter des décorations de Noël et des articles de terrasse ?", "À contre-saison : les décorations et sapins après les fêtes, la terrasse et l'extérieur en fin d'été. Vous aurez la marchandise en main pour le début de la saison suivante, à condition d'avoir l'espace d'entreposage nécessaire."],
        ["L'état des articles retournés est-il garanti ?", "Non. Les lots sont vendus tels que décrits sur leur fiche. Dans les retours clients, certains articles sont comme neufs et d'autres incomplets ou à réparer : testez et classez chaque article avant de fixer votre prix. Notre page retours explique les réclamations à l'arrivée."],
        ["Livrez-vous les palettes maison et saisonnier au Québec ?", "Oui, dans tout le Québec et dans toutes les provinces et territoires, avec des prix en CAD ou en USD. Prévoyez le dédouanement, la TPS et la TVQ ; demandez une soumission et nous confirmons le total livré avant le paiement."],
        ["Sans quai de chargement, comment recevoir une palette ?", "Demandez une livraison avec hayon élévateur (liftgate) dans votre soumission. Inspectez la palette et notez tout dommage sur le bon de livraison avant de le signer."],
      ],
    },
  },
};
