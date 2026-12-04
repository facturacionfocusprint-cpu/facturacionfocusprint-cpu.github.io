// Genera index.html y las 5 páginas de servicio.  Uso:  node _src/build.js
const fs = require('fs'), path = require('path');
const { NEG, MSG, SVC, PF, REMOTE, REVIEWS } = require('./data');
const PAGES = require('./pages');
const ROOT = path.join(__dirname, '..');
const SITE = 'https://focusprint.mx';
const V = 'v=4';

const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const wa = k => `https://wa.me/${NEG.wa}?text=${encodeURIComponent(MSG[k] || MSG.general)}`;
const WAI = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.7 1.2 1.6 2 1.1 1 2 1.3 2.3 1.4.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.2Z"/></svg>';
const waBtn = (k, label, loc, cls = 'btn wa') => `<a class="${cls}" href="${wa(k)}" target="_blank" rel="noopener" data-srv="${k}" data-loc="${loc}">${WAI}${label}</a>`;
const WIDTH = id => (PF.find(p => p.img === id) || {}).w || [600, 1200];

// <picture> con AVIF, WebP y JPG de respaldo
function pic(id, alt, sizes, o = {}) {
  const w = WIDTH(id), ss = e => w.map(x => `/img/pf/${id}-${x}.${e} ${x}w`).join(', ');
  return `<picture><source type="image/avif" srcset="${ss('avif')}" sizes="${sizes}"><source type="image/webp" srcset="${ss('webp')}" sizes="${sizes}"><img src="/img/pf/${id}-600.jpg" alt="${esc(alt)}" width="800" height="1000"${o.pri ? ' fetchpriority="high"' : o.eager ? ' decoding="async"' : ' loading="lazy" decoding="async"'}></picture>`;
}
const rimg = (src, alt) => `<img src="${src}" alt="${esc(alt)}" width="800" height="1000" loading="lazy" decoding="async" referrerpolicy="no-referrer">`;

// ---------- piezas comunes ----------
function head(p) {
  const pre = p.preload ? (() => { const w = WIDTH(p.preload); return `<link rel="preload" as="image" type="image/avif" imagesrcset="${w.map(x => `/img/pf/${p.preload}-${x}.avif ${x}w`).join(', ')}" imagesizes="${p.preloadSizes}" fetchpriority="high">`; })() : '';
  return `<!doctype html>
<html lang="es-MX">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
<link rel="canonical" href="${SITE}${p.path}">
<meta name="theme-color" content="#f5f1e8">
<meta property="og:type" content="website">
<meta property="og:locale" content="es_MX">
<meta property="og:site_name" content="Focus Print">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:image" content="${SITE}/img/og/${p.og}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:url" content="${SITE}${p.path}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" sizes="64x64" href="/favicon.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800&family=IBM+Plex+Mono:wght@500&family=IBM+Plex+Sans:wght@400;600;700&display=swap" rel="stylesheet">
${pre}
<link rel="stylesheet" href="/fp.css?${V}">
<script type="application/ld+json">
${JSON.stringify(p.ld, null, 1)}
</script>
<script defer src="/fp.js?${V}"></script>
</head>`;
}

const ORDER = ['stickers', 'letreros', 'rotulacion', 'uv', 'bordado', 'laser'];
function header(active) {
  const dd = ORDER.map(k => { const s = SVC[k]; return `<a href="${s.url}" data-loc="menu">${pic(s.img, '', '64px')}<div><b>${s.short}</b><span>${s.menu}</span></div></a>`; }).join('');
  const mob = ORDER.map(k => { const s = SVC[k]; return `<a class="l" href="${s.url}" data-loc="menu-movil">${s.short} <small>›</small></a>`; }).join('');
  return `<a class="skip" href="#contenido">Saltar al contenido</a>
<header class="top"><div class="wrap">
  <a class="brand" href="/" aria-label="Focus Print, ir al inicio"><img src="/img/home/logo-focusprint.png" alt="Focus Print" width="155" height="44"></a>
  <nav class="nav" aria-label="Principal">
    <div class="dd"><button type="button" aria-expanded="false" aria-controls="dd-svc">Servicios<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/></svg></button>
      <div class="dd-panel" id="dd-svc" hidden>${dd}</div></div>
    <a href="/#trabajos">Trabajos</a><a href="/#nosotros" class="hide-md">Nosotros</a><a href="/#opiniones" class="hide-md">Opiniones</a><a href="/#contacto">Contacto</a>
  </nav>
  ${waBtn(active || 'general', 'Cotizar', 'encabezado', 'btn wa sm')}
  <button class="menu-btn" type="button" aria-expanded="false" aria-controls="mpanel"><i aria-hidden="true"></i><span>Menú</span></button>
</div>
<nav class="mpanel" id="mpanel" aria-label="Menú" hidden>
  <p class="grp">Servicios</p>${mob}
  <p class="grp">Focus Print</p><a class="l" href="/#trabajos">Trabajos</a><a class="l" href="/#nosotros">Nosotros</a><a class="l" href="/#opiniones">Opiniones</a><a class="l" href="/#contacto">Contacto</a>
  ${waBtn(active || 'general', 'Cotizar por WhatsApp', 'menu-movil', 'btn wa lg')}
</nav></header>`;
}

function contact(srv) {
  return `<section class="ct" id="contacto" aria-labelledby="h-contacto"><div class="wrap">
  <div>
    <p class="kick">Contacto</p>
    <h2 id="h-contacto">Visítanos en el taller</h2>
    <dl>
      <dt>WhatsApp</dt><dd><a href="${wa(srv)}" target="_blank" rel="noopener" data-srv="${srv}" data-loc="contacto">${NEG.tel1.txt}</a></dd>
      <dt>Teléfonos</dt><dd><a href="tel:${NEG.tel1.href}" data-loc="contacto">${NEG.tel1.txt}</a> · <a href="tel:${NEG.tel2.href}" data-loc="contacto">${NEG.tel2.txt}</a></dd>
      <dt>Dirección</dt><dd>${NEG.dirCorta}</dd>
      <dt>Horario</dt><dd>${NEG.horario}</dd>
      <dt>Atendemos</dt><dd>${NEG.cobertura}</dd>
      <dt>Redes</dt><dd><a href="${NEG.ig}" target="_blank" rel="noopener">Instagram</a> · <a href="${NEG.fb}" target="_blank" rel="noopener">Facebook</a></dd>
    </dl>
    <div class="cta">${waBtn(srv, 'Cotizar por WhatsApp', 'contacto', 'btn wa lg')}<a class="btn line lg" href="${NEG.maps}" target="_blank" rel="noopener" data-dir data-loc="contacto">Cómo llegar</a></div>
  </div>
  <div class="map"><iframe title="Ubicación de Focus Print en Google Maps" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="${NEG.mapsEmbed}"></iframe></div>
</div></section>`;
}

function footer(srv) {
  const s = ORDER.map(k => `<li><a href="${SVC[k].url}" data-loc="pie">${SVC[k].name}</a></li>`).join('');
  return `<div class="cmyk" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
<footer><div class="wrap">
  <div class="cols">
    <div><a class="logo" href="/" aria-label="Focus Print, inicio"><img src="/img/home/logo-focusprint.png" alt="Focus Print" width="155" height="44" loading="lazy"></a>
      <p>Taller de producción gráfica en Culiacán desde 2017. Diseñamos, fabricamos e instalamos.</p><p style="margin-top:10px">${NEG.dirCorta}<br>${NEG.horario}</p></div>
    <div><h4>Servicios</h4><ul>${s}</ul></div>
    <div><h4>Focus Print</h4><ul><li><a href="/#trabajos">Trabajos</a></li><li><a href="/#nosotros">Nosotros</a></li><li><a href="/#proceso">Cómo trabajamos</a></li><li><a href="/#opiniones">Opiniones</a></li><li><a href="/#contacto">Contacto</a></li></ul></div>
    <div><h4>Contacto</h4><ul><li><a href="${wa(srv)}" target="_blank" rel="noopener" data-srv="${srv}" data-loc="pie">WhatsApp ${NEG.tel1.txt}</a></li><li><a href="tel:${NEG.tel1.href}" data-loc="pie">Tel. ${NEG.tel1.txt}</a></li><li><a href="tel:${NEG.tel2.href}" data-loc="pie">Tel. ${NEG.tel2.txt}</a></li><li><a href="${NEG.ig}" target="_blank" rel="noopener">Instagram</a></li><li><a href="${NEG.fb}" target="_blank" rel="noopener">Facebook</a></li><li><a href="${NEG.maps}" target="_blank" rel="noopener" data-dir data-loc="pie">Google Maps</a></li></ul></div>
  </div>
  <div class="legal"><span>© <span id="y">2026</span> Focus Print · ${NEG.legal}</span><span>Culiacán, Sinaloa</span></div>
</div></footer>
<a class="fab" href="${wa(srv)}" target="_blank" rel="noopener" data-srv="${srv}" data-loc="flotante" aria-label="Cotizar por WhatsApp">${WAI}Cotizar</a>`;
}

const dialog = () => `<dialog class="lb" id="lb" aria-labelledby="lb-t"><div class="in">
  <button class="x" type="button" aria-label="Cerrar">×</button>
  <div class="ph"><picture></picture></div>
  <div class="info"><p class="kick">Ficha del trabajo</p><h3 id="lb-t"></h3><dl></dl><p class="desc"></p>
    <div class="nav2 acts"><a class="btn wa" data-lb-wa href="#" target="_blank" rel="noopener" data-loc="ficha">${WAI}Quiero algo así</a><a class="btn line" data-lb-svc href="#"></a></div>
    <div class="nav2"><button class="btn line sm" type="button" data-prev>← Anterior</button><button class="btn line sm" type="button" data-next>Siguiente →</button></div>
  </div></div></dialog>`;

// tarjeta de portafolio (local o remota)
function pfItem(p, big) {
  const s = SVC[p.srv] || {};
  const thumb = p.src ? rimg(p.src, p.alt) : pic(p.img, p.alt, big ? '(max-width:600px) 100vw, (max-width:900px) 100vw, 640px' : '(max-width:900px) 50vw, 320px');
  const large = p.src ? rimg(p.src, p.alt).replace(' loading="lazy"', '') : pic(p.img, p.alt, '(max-width:900px) 94vw, 680px').replace(' loading="lazy"', '');
  const data = { id: p.id, client: p.client, type: p.type, tech: p.tech, mat: p.mat, place: p.place, desc: p.desc, srv: p.srv, wa: wa(p.srv), url: s.url && s.url.indexOf('#') < 0 ? s.url : '', svcname: (s.short || '').toLowerCase() };
  const attrs = Object.entries(data).filter(([, v]) => v).map(([k, v]) => `data-${k}="${esc(v)}"`).join(' ');
  return `<li data-cats="${p.cats}"${big && p.w2 ? ' class="w2"' : ''}><button type="button" ${attrs} aria-label="Ver ficha: ${esc(p.client)}, ${esc(p.type)}"><span class="im">${thumb}</span><span class="t"><b>${esc(p.client)}</b>${esc(p.type)}</span></button><template>${large}</template></li>`;
}

function crumbsLd(name, url) {
  return { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name, item: SITE + url }] };
}
const bizRef = { '@id': SITE + '/#negocio' };
const business = {
  '@type': ['LocalBusiness', 'ProfessionalService'], '@id': SITE + '/#negocio', name: 'Focus Print', legalName: NEG.legal,
  description: 'Taller de producción gráfica en Culiacán: stickers y etiquetas, letreros luminosos y letras 3D, rotulación de vehículos y gran formato, impresión UV, bordado y corte láser y CNC.',
  url: SITE + '/', image: SITE + '/img/og/inicio.jpg', logo: SITE + '/img/home/logo-focusprint.png',
  telephone: '+52 667 698 9710', priceRange: '$$', foundingDate: '2017-03',
  address: { '@type': 'PostalAddress', streetAddress: NEG.calle, addressLocality: NEG.ciudad, addressRegion: NEG.estado, postalCode: NEG.cp, addressCountry: 'MX' },
  geo: { '@type': 'GeoCoordinates', latitude: 24.7947388, longitude: -107.406468 },
  areaServed: [{ '@type': 'City', name: 'Culiacán' }, { '@type': 'City', name: 'Navolato' }],
  openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '07:00', closes: '17:00' }],
  contactPoint: [{ '@type': 'ContactPoint', telephone: '+52 667 698 9710', contactType: 'sales', availableLanguage: 'es' }, { '@type': 'ContactPoint', telephone: '+52 667 147 7638', contactType: 'customer service', availableLanguage: 'es' }],
  sameAs: [NEG.ig, NEG.fb, NEG.maps],
  hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Servicios', itemListElement: ORDER.filter(k => k !== 'laser').map(k => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: SVC[k].name, url: SITE + SVC[k].url } })).concat([{ '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Corte láser, grabado láser y CNC' } }]) },
};

const ctx = { NEG, MSG, SVC, PF, REMOTE, REVIEWS, ORDER, esc, wa, waBtn, WAI, pic, rimg, pfItem, head, header, footer, contact, dialog, crumbsLd, bizRef, business, SITE };
for (const page of PAGES(ctx)) {
  fs.writeFileSync(path.join(ROOT, page.file), page.html.replace(/\n{3,}/g, '\n\n'));
  console.log('ok', page.file, Math.round(page.html.length / 1024) + ' KB');
}
