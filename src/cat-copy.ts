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

Our full checklist is in the guide to [buying used iPhones in bulk](${GUIDE_IPHONE}). Each lot page describes its own contents and condition, which vary from lot to lot. For several lots, or delivery to Canada, [request a quote](/order-list?mode=quote).`,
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
};
