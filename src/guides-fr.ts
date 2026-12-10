// French versions of selected guides, served at /fr/guides/<same slug as English>.
// Owner decision 2026-12-10: French versions for the Quebec and New Brunswick province guides.
// Same rules as English guides: no prices or tax rates, no promised contents/condition, never describe
// bidding. Internal links in bodies get the /fr prefix; only link to pages that exist in French
// (not to English-only guides, which would redirect).

export type GuideFr = { title: string; seoTitle?: string; description: string; excerpt: string; body: string };

export const GUIDES_FR: Record<string, GuideFr> = {
  "buying-liquidation-lots-quebec": {
    title: "Acheter des lots de liquidation au Québec : transport, taxes et revente",
    seoTitle: "Lots de liquidation au Québec : transport, TPS/TVQ, revente",
    description: "Acheter des lots de liquidation américains au Québec : passage à Lacolle, TPS et TVQ, règles d'étiquetage en français et où revendre au Québec.",
    excerpt: "Faire venir des lots des États-Unis au Québec : transport par Lacolle et Stanstead, TPS et TVQ, règles d'étiquetage en français et canaux de revente québécois.",
    body: `Le Québec a une culture de la revente bien vivante, des friperies et boutiques d'occasion de Montréal aux vendeurs très actifs sur Marketplace et Kijiji à Québec, à Laval et en Estrie. Les revendeurs québécois ont aussi une règle que les autres provinces n'ont pas : les produits vendus au Québec doivent généralement porter du français sur l'emballage et dans les instructions. Bien planifier cet aspect fait partie de l'achat de lots américains pour le Québec.

## Où les revendeurs québécois vendent

Les acheteurs de lots de liquidation au Québec servent des clients à Montréal, Laval, Longueuil, Québec, Gatineau, Sherbrooke, Trois-Rivières, Saguenay et Drummondville. Montréal a une scène d'occasion et de vintage très forte, et la revente en ligne est active partout dans la province. Les magasins de liquidation et les commerces à bas prix de la grande région de Montréal et de Québec achètent de la marchandise générale.

- Facebook Marketplace et Kijiji partout au Québec.
- Magasins de liquidation et commerces à bas prix du Grand Montréal et de Québec.
- Marchés aux puces et marchés saisonniers pour les vendeurs avec un kiosque.
- Amazon.ca et eBay pour la vente en ligne.

## Faire entrer des lots américains au Québec

La plupart du fret américain destiné au Québec passe la frontière à **Lacolle–Champlain**, où l'Interstate 87 de l'État de New York devient l'**autoroute 15** vers Montréal. Le fret venant de la Nouvelle-Angleterre peut passer par **Stanstead–Derby Line** (I-91 vers l'autoroute 55) en Estrie. À partir de Montréal, les **autoroutes 20 et 40** mènent à Québec, et l'autoroute 50 et la 417 relient Gatineau à la région.

Chaque envoi transfrontalier est déclaré à l'Agence des services frontaliers du Canada (ASFC), généralement par un courtier en douane désigné avec le transporteur. Nous expédions les lots vers le Canada avec une facture commerciale et les renseignements dont votre courtier a besoin. Les droits, taxes et frais de courtage sont payés par l'acheteur. Consultez notre [page de livraison](/shipping) pour les délais estimés.

## Les taxes sur les lots que vous revendez

Le Québec applique la **TPS** fédérale et la **taxe de vente du Québec (TVQ)**, administrée par Revenu Québec. Sur les lots importés, la TPS est normalement perçue à la frontière, et les entreprises inscrites déclarent la TVQ dans leur déclaration. Un revendeur inscrit aux deux taxes peut généralement récupérer les taxes payées sur son inventaire grâce aux crédits et remboursements de taxe sur les intrants, puis il perçoit la TPS et la TVQ sur ses ventes.

Les règles changent : confirmez ce qui s'applique à votre entreprise auprès de [Revenu Québec](https://www.revenuquebec.ca/fr/entreprises/taxes/tpstvh-et-tvq/) ou de votre comptable.

## L'étiquetage en français

En vertu de la Charte de la langue française, les produits vendus au Québec doivent généralement porter du français sur l'emballage, les étiquettes, les instructions et les documents de garantie, et ces règles ont été resserrées ces dernières années. Une bonne partie de la marchandise de détail américaine n'est étiquetée qu'en anglais. Avant d'acheter, pensez aux articles que vous vendrez au Québec et à ceux que vous vendrez en ligne dans d'autres provinces, et vérifiez les règles en vigueur auprès de l'[Office québécois de la langue française](https://www.oqlf.gouv.qc.ca/).

## Météo, entreposage et réception

Les hivers québécois sont longs, froids et enneigés. Protégez les liquides, les piles et l'électronique du gel, et prévoyez de la marge pour les tempêtes sur les autoroutes 15, 20 et 40. Indiquez votre type de livraison lors de votre demande de soumission : une entreprise avec quai de chargement est la plus simple, tandis qu'une résidence ou un lieu sans quai demande un camion avec hayon élévateur. Vérifiez le lot et l'emballage avec le chauffeur avant de signer, et notez tout dommage visible sur le bon de livraison.

## Les formats de lots adaptés au Québec

- [Maison](/lots/home) et [électroménagers](/lots/appliances) : forte demande locale, et bien des articles sont bilingues.
- [Vêtements](/lots/apparel) : les acheteurs de mode d'occasion de Montréal.
- [Caisses (case packs)](/lots?type=casepack) : des lots plus petits facilitent la gestion de l'étiquetage article par article.

Les lots de liquidation sont vendus tels que décrits dans chaque annonce : le contenu et l'état varient d'un lot à l'autre, surtout pour les retours clients.

## Prochaines étapes

Parcourez le [catalogue](/lots) ou notre [page Canada](/canada), ajoutez des lots à votre liste et [demandez une soumission](/order-list?mode=quote) avec votre code postal pour connaître le transport avant de payer. Des questions sur l'origine d'un lot ou les documents? [Écrivez-nous](/contact).

Voir aussi notre guide pour le [Nouveau-Brunswick](/guides/buying-liquidation-lots-new-brunswick).

*Information générale, et non un avis fiscal ou douanier. Confirmez les règles en vigueur auprès de l'ASFC, d'un courtier en douane agréé ou de votre comptable.*`,
  },
  "buying-liquidation-lots-new-brunswick": {
    title: "Acheter des lots de liquidation au Nouveau-Brunswick : transport, TVH et revente",
    seoTitle: "Lots de liquidation au Nouveau-Brunswick : transport et TVH",
    description: "Acheter des lots de liquidation américains au Nouveau-Brunswick : postes frontaliers de Woodstock et St. Stephen, TVH, clientèle bilingue et revente.",
    excerpt: "Le Nouveau-Brunswick est la porte d'entrée du fret américain vers l'Atlantique. Postes frontaliers, TVH, clientèle bilingue et canaux de revente.",
    body: `Le Nouveau-Brunswick est le premier arrêt de la plupart du fret américain en route vers le Canada atlantique, et Moncton est devenue le centre de distribution de la région. Seule province officiellement bilingue au Canada, il compte aussi une clientèle francophone et anglophone, surtout dans le Nord-Est, la Péninsule acadienne et le Sud-Est.

## Où les revendeurs du Nouveau-Brunswick vendent

Les acheteurs de lots de liquidation servent des clients à Moncton et Dieppe, Saint John, Fredericton, Bathurst, Edmundston et Miramichi. Kijiji et Facebook Marketplace sont les principaux canaux de revente, et les petites villes comptent sur les groupes d'achat-vente locaux.

- Kijiji et Facebook Marketplace partout dans la province.
- Magasins à bas prix et d'occasion à Moncton, Saint John et Fredericton.
- Marchés fermiers et saisonniers pour les vendeurs avec un kiosque.
- Vente en ligne vers tout le Canada atlantique.

## Faire entrer des lots américains au Nouveau-Brunswick

Le fret américain entre au Nouveau-Brunswick depuis le Maine à **Woodstock–Houlton**, où l'Interstate 95 rejoint la **route transcanadienne (route 2)**, et à **St. Stephen–Calais**. De là, il dessert Fredericton, Moncton et Saint John, puis la Nouvelle-Écosse et l'Île-du-Prince-Édouard. Edmundston et le Nord-Ouest sont aussi reliés au Québec par l'autoroute 85.

Chaque envoi transfrontalier est déclaré à l'Agence des services frontaliers du Canada (ASFC), généralement par un courtier en douane désigné avec le transporteur. Nous expédions les lots vers le Canada avec une facture commerciale et les renseignements dont votre courtier a besoin. Les droits, taxes et frais de courtage sont payés par l'acheteur. Consultez notre [page de livraison](/shipping) pour les délais estimés.

## La TVH sur les lots que vous revendez

Le Nouveau-Brunswick applique la **taxe de vente harmonisée (TVH)**, qui combine la TPS fédérale et la part provinciale. Sur les lots importés, la TPS est normalement perçue à la frontière, et les revendeurs inscrits déclarent la part provinciale et leurs crédits de taxe sur les intrants dans leur déclaration de TPS/TVH. Ils perçoivent ensuite la TVH sur leurs ventes.

Les règles changent : confirmez ce qui s'applique à votre entreprise auprès de l'[Agence du revenu du Canada](https://www.canada.ca/fr/agence-revenu/services/impot/entreprises/sujets/tps-tvh-entreprises.html) ou de votre comptable.

## Vendre à une clientèle bilingue

Dans les régions francophones de la province, des annonces en français et en anglais rejoignent plus d'acheteurs. Les produits bilingues, fréquents dans la marchandise destinée au marché canadien, se vendent souvent plus facilement que les articles étiquetés en anglais seulement.

## Météo, entreposage et réception

Les hivers froids et enneigés et les printemps humides demandent un entreposage à l'intérieur, chauffé et surélevé. Les tempêtes peuvent ralentir le transport sur la Transcanadienne. Indiquez votre type de livraison lors de votre demande de soumission : un quai de chargement est le plus simple; sinon, il faut un camion avec hayon élévateur. Vérifiez le lot avec le chauffeur avant de signer et notez tout dommage visible sur le bon de livraison.

## Les formats de lots adaptés au Nouveau-Brunswick

- [Maison](/lots/home) et [marchandise générale](/lots/general) : une demande locale constante.
- [Outils](/lots/tools) : métiers, foresterie et bricoleurs.
- [Gaylords](/lots?type=gaylord) : une taille facile à gérer pour les petits commerces.

Les lots de liquidation sont vendus tels que décrits dans chaque annonce : le contenu et l'état varient d'un lot à l'autre, surtout pour les retours clients.

## Prochaines étapes

Parcourez le [catalogue](/lots) ou notre [page Canada](/canada), ajoutez des lots à votre liste et [demandez une soumission](/order-list?mode=quote) avec votre code postal pour connaître le transport avant de payer. Des questions? [Écrivez-nous](/contact).

Voir aussi notre guide pour le [Québec](/guides/buying-liquidation-lots-quebec).

*Information générale, et non un avis fiscal ou douanier. Confirmez les règles en vigueur auprès de l'ASFC, d'un courtier en douane agréé ou de votre comptable.*`,
  },
};
