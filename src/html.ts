import { CATS, LOTS, PAY_CA, PAY_US, SITE, TYPES, isPriced, toCur, type Lot, type PricedLot } from "./catalog";
import { LANGS, LANG_NAMES, fill, money, num, tk, type Lang, type T } from "./i18n";

// Google Ads (account 770-919-2011): tag + conversion labels
const ADS = { id: "AW-18579092076", quote: "AW-18579092076/tabqCLDghL0dEOzkmZtF", whatsapp: "AW-18579092076/om_1CLPghL0dEOzkmZtF" };

export const esc = (v: unknown) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** WhatsApp icon + chat link (prefilled message in the page language). */
export const WA_ICON = `<svg class="wa-i" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.8 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.1.1-1.8-.1-2.9-1-4.9-3.9-5-4.1-.2-.2-1.2-1.6-1.2-3s.8-2.2 1-2.5c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.7-.1l1.9.9c.3.1.5.2.6.3.1.2.1.7-.1 1.3Z"/></svg>`;
export const waUrl = (t: T) => `https://wa.me/${SITE.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(t.waMsg)}`;
/** Big green WhatsApp button. */
export const waBtn = (t: T, label = t.waChat, cls = "") => SITE.whatsapp ? `<a class="btn btn-wa ${cls}" href="${waUrl(t)}" target="_blank" rel="noopener">${WA_ICON}<span>${esc(label)}</span></a>` : "";

export type Page = {
  t: T; path: string; title: string; description: string; body: string;
  image?: string; jsonLd?: object[]; noindex?: boolean; scriptData?: Record<string, unknown>;
  /** Languages this page exists in (default: all). Guides are English only. */ alts?: Lang[]; ogType?: string; /** Use title as-is (no " | site name" suffix). */ rawTitle?: boolean;
};

export const link = (lang: Lang, path: string) => `/${lang}${path === "/" ? "/" : path}`;
/** Hides "[placeholder]" company details on public pages until the real ones are filled in. */
export const shown = (s: string) => (s.includes("[") ? "" : s);
export type Verify = { google?: string; bing?: string };
let VERIFY: Verify = {};
export const setVerify = (v: Verify) => { VERIFY = v; };

export const MARK = `<svg class="mk" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#173A2A"/><rect x="3.5" y="3.5" width="57" height="57" rx="11" fill="none" stroke="#C9A24E" stroke-opacity=".5" stroke-width="1.2"/><g fill="#C9A24E"><rect x="11" y="42" width="42" height="4.2" rx="1"/><rect x="12.5" y="46.2" width="7" height="4.4"/><rect x="28.5" y="46.2" width="7" height="4.4"/><rect x="44.5" y="46.2" width="7" height="4.4"/><rect x="11" y="50.6" width="42" height="3.6" rx="1"/></g><g transform="rotate(-28 37 30)"><rect x="35.3" y="6" width="3.4" height="20" rx="1.4" fill="#F3ECDB"/><rect x="26" y="24.5" width="22" height="11" rx="2.4" fill="#F3ECDB"/><rect x="29.6" y="24.5" width="2.2" height="11" fill="#C9A24E"/><rect x="42.2" y="24.5" width="2.2" height="11" fill="#C9A24E"/></g><g stroke="#C9A24E" stroke-width="1.8" stroke-linecap="round" fill="none"><path d="M51.5 33.5l3.4-2.2"/><path d="M52.5 38.4h4"/><path d="M20 37.5l-3.6-1.6"/></g></svg>`;
export const LOGO = `<span class="logo">${MARK}<span class="logo-t"><b>Liquidation</b><b>Auction Center</b></span></span>`;

export const lotTitle = (t: T, l: Lot) => l.title[t.lang];
export const lotName = (t: T, l: Lot) => l.name[t.lang];
export const unitWord = (t: T, l: Lot) => tk(t, `u:${l.unit}`);
export const cpu = (l: PricedLot) => l.price / l.units;
export const price = (t: T, usd: number, dec = false) => money(toCur(usd, t.cur), t, dec);

/** Catalog card used in every listing. */
export function lotCard(t: T, l: Lot, eager = false) {
  if (!isPriced(l)) return quoteCard(t, l, eager);
  return `<article class="card" data-lot data-cat="${l.cat}" data-type="${l.type}" data-src="${l.source}" data-cond="${l.cond}" data-price="${l.price}" data-cpu="${cpu(l).toFixed(3)}" data-no="${l.no}" data-q="${esc((l.name.en + " " + l.name[t.lang] + " " + tk(t, `src:${l.source}`) + " " + l.no).toLowerCase())}">
<a class="card-img" href="${link(t.lang, `/lot/${l.slug}`)}"><img src="${l.img}-sm.webp" alt="${esc(lotTitle(t, l))}" width="480" height="360"${eager ? "" : ' loading="lazy"'} decoding="async"><span class="tag">${esc(t.lot)} ${l.no}</span><span class="chip c-${l.cond}">${esc(tk(t, `cond:${l.cond}`))}</span></a>
<div class="card-b"><p class="card-k">${esc(tk(t, `src:${l.source}`))} · ${esc(tk(t, `type:${l.type}`))}</p>
<h3 class="card-h"><a href="${link(t.lang, `/lot/${l.slug}`)}">${esc(lotName(t, l))}</a></h3>
<dl class="stats"><div><dt>${esc(t.units)}</dt><dd>~${num(l.units, t)}<small> ${esc(unitWord(t, l))}</small></dd></div><div><dt>${esc(t.estRetail)}</dt><dd>${price(t, l.retail)}</dd></div><div><dt>${esc(t.costUnit)}</dt><dd>${price(t, cpu(l), cpu(l) < 100)}</dd></div></dl>
<div class="card-f"><p class="card-p"><span>${esc(t.from)}</span> <b>${price(t, l.price)}</b></p><button class="add" type="button" data-add="${l.slug}" aria-label="${esc(t.addToList)}: ${esc(lotName(t, l))}">+ <span>${esc(t.addToList)}</span></button></div></div></article>`;
}

/** Card for a sourced-to-order lot: no price, no order button — the button opens the quote form with this lot. */
function quoteCard(t: T, l: Lot, eager: boolean) {
  return `<article class="card card-quote" data-lot data-cat="${l.cat}" data-type="${l.type}" data-src="${l.source}" data-cond="${l.cond}" data-no="${l.no}" data-q="${esc((l.name.en + " " + l.name[t.lang] + " " + tk(t, `src:${l.source}`) + " " + l.no).toLowerCase())}">
<a class="card-img" href="${link(t.lang, `/lot/${l.slug}`)}"><img src="${l.img}-sm.webp" alt="${esc(lotTitle(t, l))}" width="480" height="360"${eager ? "" : ' loading="lazy"'} decoding="async"><span class="tag">${esc(t.lot)} ${l.no}</span><span class="chip c-${l.cond}">${esc(tk(t, `cond:${l.cond}`))}</span></a>
<div class="card-b"><p class="card-k">${esc(tk(t, `src:${l.source}`))} · ${esc(tk(t, `type:${l.type}`))}</p>
<h3 class="card-h"><a href="${link(t.lang, `/lot/${l.slug}`)}">${esc(lotName(t, l))}</a></h3>
<dl class="stats"><div><dt>${esc(t.units)}</dt><dd>${esc(t.unitsVary)}</dd></div><div><dt>${esc(t.condition)}</dt><dd>${esc(tk(t, `cond:${l.cond}`))}</dd></div><div><dt>${esc(t.lotSize)}</dt><dd>${esc(tk(t, `type:${l.type}`))}</dd></div></dl>
<div class="card-f"><p class="card-p"><b>${esc(t.priceOnRequest)}</b></p><a class="add" href="${link(t.lang, "/order-list")}?add=${l.slug}&amp;mode=quote" aria-label="${esc(t.quoteThis)}: ${esc(lotName(t, l))}"><span>${esc(t.quoteThis)}</span></a></div></div></article>`;
}

// Over 65 chars: cut at the last ", " or " — " (keeps whole phrases, e.g. no dangling "devoluciones de"), else at a word boundary.
const fitTitle = (s: string) => {
  if (s.length <= 65) return s;
  const head = s.slice(0, 66);
  const cut = Math.max(head.lastIndexOf(", "), head.lastIndexOf(" — "));
  if (cut >= 35) return head.slice(0, cut);
  return head.replace(/\s+\S*$/, "").replace(/[\s—–|,:-]+$/, "");
};
export function layout(pg: Page) {
  const { t } = pg;
  const L = t.lang;
  const url = SITE.url + link(L, pg.path);
  const alts = pg.alts ?? LANGS;
  const alternates = alts.map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE.url}${link(l, pg.path)}">`).join("") +
    `<link rel="alternate" hreflang="x-default" href="${SITE.url}${link("en", pg.path)}">`;
  const title = fitTitle(pg.rawTitle || pg.title.includes(SITE.name) || pg.title.length + SITE.name.length + 3 > 65 ? pg.title : `${pg.title} | ${SITE.name}`);
  // Meta description 110–160 chars: pad short ones with the site tagline, clip long ones at a word boundary.
  { let d = pg.description; if (d.length < 110) d = `${d.replace(/\s*$/, "")}${/[.!?]$/.test(d) ? "" : "."} ${t.footerTag}`; if (d.length > 160) d = d.slice(0, 159).replace(/\s+\S*$/, "") + "…"; pg = { ...pg, description: d }; }
  const image = pg.image ?? `${SITE.url}/og-default.jpg`;
  const nav: [string, string][] = [["/lots", t.navLots], ["/truckloads", t.navTruckloads], ["/how-it-works", t.navHow], ["/shipping", t.navShipping], ["/faq", t.navFaq], ["/contact", t.navContact]];
  const other = t.cur === "USD" ? "CAD" : "USD";
  const clientT = { lot: t.lot, added: t.added, addToList: t.addToList, remove: t.remove, sending: t.sending, error: t.error, listEmpty: t.listEmpty, contactOk: t.contactOk, lotsCount: t.lotsCount, wireOnly: t.wireOnly, approx: t.approx };
  const tel = SITE.phone.replace(/[^\d+]/g, "");
  return `<!doctype html><html lang="${t.locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(pg.description)}">
${pg.noindex ? `<meta name="robots" content="noindex,follow">` : `<link rel="canonical" href="${url}">${alternates}`}
<meta property="og:site_name" content="${SITE.name}"><meta property="og:type" content="${pg.ogType ?? "website"}"><meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(pg.description)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${esc(image)}">
<meta property="og:locale" content="${t.locale.replace("-", "_")}"><meta name="twitter:card" content="summary_large_image">
${VERIFY.google ? `<meta name="google-site-verification" content="${esc(VERIFY.google)}">` : ""}${VERIFY.bing ? `<meta name="msvalidate.01" content="${esc(VERIFY.bing)}">` : ""}
<meta name="theme-color" content="#0E2219"><link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/fraunces.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/fonts/inter.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/styles.css?v=7">
<script async src="https://www.googletagmanager.com/gtag/js?id=${ADS.id}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ADS.id}');gtag('config','G-M839T153TN');${pg.path === "/thanks" ? `gtag('event','conversion',{send_to:'${ADS.quote}',value:1.0,currency:'USD'});` : ""}document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href*="wa.me/"]');if(a)gtag('event','conversion',{send_to:'${ADS.whatsapp}',value:1.0,currency:'USD'});},true);</script>
${(pg.jsonLd ?? []).map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, "\\u003c")}</script>`).join("")}
</head><body>
<a class="skip" href="#main">${esc(t.skip)}</a>
<div class="util"><div class="wrap util-in"><span>${esc(t.util)}</span>
<span class="util-r">${SITE.whatsapp ? `<a class="util-wa" href="${waUrl(t)}" target="_blank" rel="noopener">${WA_ICON}<b>${esc(t.waShort)} ${esc(SITE.whatsapp)}</b></a>` : ""}<a class="cur" href="?cur=${other}" rel="nofollow" title="${esc(t.currency)}"><b>${t.cur}</b> · ${other}</a>
<details class="langs"><summary aria-label="${esc(t.language)}">${L.toUpperCase()} ▾</summary><div class="langs-menu">${LANGS.map((l) => `<a hreflang="${l}" lang="${l}" href="${link(l, alts.includes(l) ? pg.path : "/")}"${l === L ? ' aria-current="true"' : ""}>${LANG_NAMES[l]}</a>`).join("")}</div></details></span></div></div>
<header class="hd"><div class="wrap hd-in">
<a href="${link(L, "/")}" class="hd-logo" aria-label="${SITE.name}">${LOGO}</a>
<nav class="hd-nav" aria-label="Main">${nav.map(([p, n]) => `<a href="${link(L, p)}"${pg.path === p ? ' aria-current="page"' : ""}>${esc(n)}</a>`).join("")}</nav>
${SITE.whatsapp ? `<a class="hd-wa" href="${waUrl(t)}" target="_blank" rel="noopener" aria-label="${esc(t.waChat)} ${esc(SITE.whatsapp)}">${WA_ICON}<span class="hd-wa-t"><small>${esc(t.waShort)}</small><b>${esc(SITE.whatsapp)}</b></span></a>` : ""}
<a class="hd-list" href="${link(L, "/order-list")}"><span>${esc(t.navList)}</span><b data-listcount>0</b></a>
<button class="burger" type="button" aria-label="Menu" data-burger><i></i><i></i></button>
</div></header>
<main id="main">${pg.body}</main>
<footer class="ft"><div class="wrap">
<div class="ft-top"><p class="ft-big">${esc(t.footerTag)}</p><a class="btn btn-brass" href="${link(L, "/lots")}">${esc(t.ctaBrowse)} →</a></div>
<div class="ft-grid">
<div>${LOGO}<p class="small">${[SITE.company, shown(SITE.address1), shown(SITE.address2)].filter(Boolean).map(esc).join("<br>")}<br><a href="mailto:${SITE.email}">${SITE.email}</a>${SITE.phone ? `<br><a href="tel:${tel}">${esc(SITE.phone)}</a>` : ""}${SITE.whatsapp ? `<br><a href="https://wa.me/${SITE.whatsapp.replace(/\D/g, "")}">WhatsApp ${esc(SITE.whatsapp)}</a>` : ""}</p></div>
<div><h4>${esc(t.shop_)}</h4>${CATS.map((c) => `<a href="${link(L, `/lots/${c}`)}">${esc(tk(t, `cat:${c}`))}</a>`).join("")}</div>
<div><h4>${esc(t.lotSize)}</h4>${TYPES.map((x) => `<a href="${link(L, `/lots?type=${x}`)}">${esc(tk(t, `type:${x}`))}</a>`).join("")}<a href="${link(L, "/usa")}">${esc(t.usPage)}</a><a href="${link(L, "/canada")}">${esc(t.caPage)}</a></div>
<div><h4>${esc(t.help_)}</h4><a href="${link(L, "/how-it-works")}">${esc(t.navHow)}</a><a href="${link(L, "/shipping")}">${esc(t.navShipping)}</a><a href="${link(L, "/returns")}">${esc(t.returnsTitle)}</a><a href="${link(L, "/faq")}">${esc(t.navFaq)}</a><a href="${link(L, "/about")}">${esc(t.aboutTitle)}</a><a href="/en/guides">${esc(t.guidesLink)}</a><a href="${link(L, "/contact")}">${esc(t.navContact)}</a></div>
<div><h4>${esc(t.legal)}</h4><a href="${link(L, "/terms")}">${esc(t.termsTitle)}</a><a href="${link(L, "/privacy")}">${esc(t.privacyTitle)}</a></div>
</div>
<p class="small ft-pay">${esc(t.weAccept)}: ${[...new Set([...PAY_US, ...PAY_CA])].map((m) => esc(tk(t, `pay:${m}`))).join(" · ")}</p>
<p class="small ft-tm">${esc(t.tmNote)}</p>
<p class="small ft-copy">© ${new Date().getUTCFullYear()} ${SITE.company}. ${esc(t.rights)}</p></div></footer>
${/^\/(order-list|thanks|contact)$/.test(pg.path) ? "" : `<a class="qfab" href="${link(L, "/order-list")}?mode=quote">${esc(t.ctaQuote)}</a>`}${SITE.whatsapp ? `<a class="wa" href="${waUrl(t)}" target="_blank" rel="noopener" aria-label="${esc(t.waChat)}">${WA_ICON}<span>${esc(t.waChat)}</span></a>` : ""}
<script>window.__T=${JSON.stringify(clientT)};window.__L=${JSON.stringify(L)};window.__CUR=${JSON.stringify(t.cur)};window.__LOCALE=${JSON.stringify(t.locale)};${pg.scriptData ? `window.__D=${JSON.stringify(pg.scriptData).replace(/</g, "\\u003c")};` : ""}</script>
<script src="/app.js?v=7" defer></script><script src="/motion.js?v=1" defer></script>
</body></html>`;
}

export const countIn = (f: (l: Lot) => boolean) => LOTS.filter(f).length;
export { fill };
