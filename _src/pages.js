// Contenido de cada página. Textos sin promesas de duración, precios ni tiempos: esos se confirman al cotizar.
module.exports = function (C) {
  const { NEG, SVC, PF, REMOTE, REVIEWS, ORDER, esc, wa, waBtn, WAI, pic, pfItem, head, header, footer, contact, dialog, crumbsLd, bizRef, business, SITE } = C;
  const stars = '<span class="stars" aria-hidden="true">★★★★★</span>';
  const ratingLink = (loc) => `<a href="${NEG.maps}" target="_blank" rel="noopener" data-loc="${loc}">${stars} <b>${NEG.rating}</b> en Google · ${NEG.opiniones}</a>`;
  const CATS = [['todos', 'Todos'], ['stickers', 'Stickers'], ['letreros', 'Letreros'], ['fachadas', 'Fachadas'], ['rotulacion', 'Rotulación'], ['uv', 'Impresión UV'], ['bordado', 'Bordado'], ['displays', 'Displays y promocionales']];
  const filters = list => `<div class="filters" role="group" aria-label="Filtrar trabajos por categoría">${CATS.map(([k, l]) => {
    const n = k === 'todos' ? list.length : list.filter(p => (' ' + p.cats + ' ').includes(' ' + k + ' ')).length;
    return n ? `<button type="button" data-filter="${k}" aria-pressed="${k === 'todos'}">${l}<span>${n}</span></button>` : '';
  }).join('')}</div>`;

  const fig = (id, alt, b, t, sizes) => `<li><figure style="margin:0">${pic(id, alt, sizes || '(max-width:600px) 92vw, (max-width:900px) 46vw, 420px')}<figcaption class="cap"><b>${b}</b>${t}</figcaption></figure></li>`;
  const premium = (loc, link, linkTxt) => `<section class="prem" id="premium" aria-labelledby="h-prem"><div class="wrap prem-g">
  <div class="prem-t">
    <p class="kick">Stickers premium</p>
    <h2 id="h-prem">Stickers que se <span>sienten</span> al tacto</h2>
    <p class="lead">Para marcas que cuidan cada detalle: acabados que se ven distinto con la luz y se notan con el dedo. Te ayudamos a elegir el que mejor va con tu diseño y con el lugar donde se va a pegar.</p>
    <ul class="fin">
      <li><b>Relieve</b>Capas de barniz que se sienten al tacto.</li>
      <li><b>Barniz a registro</b>Brillo solo en el logotipo o en los detalles que elijas.</li>
      <li><b>Holográfico</b>Vinil que refleja la luz en tonos arcoíris.</li>
      <li><b>Metalizado</b>Oro o plata, con efecto tipo foil.</li>
      <li><b>Transparente</b>Sin fondo visible, con tinta blanca debajo del color.</li>
      <li><b>Corte a la forma</b>Con el contorno exacto de tu diseño.</li>
    </ul>
    <div class="acts">${waBtn('premium', 'Cotizar stickers premium', loc, 'btn wa')}<a class="tlink" href="${link}" data-loc="${loc}">${linkTxt}</a></div>
  </div>
  <ul class="prem-ph">${fig('pf-odycruz-relieve', 'Sticker negro con logotipo en barniz con relieve', 'Relieve', 'Odycruz · negro sobre negro', '(max-width:900px) 92vw, 440px')}${fig('pf-almada', 'Sticker con logotipo en barniz brillante en relieve', 'Barniz a registro', 'Almada', '(max-width:900px) 46vw, 290px')}${fig('pf-odycruz', 'Set de stickers negros troquelados con barniz en relieve', 'Troquelado', 'Odycruz · set de marca', '(max-width:900px) 46vw, 290px')}</ul>
</div></section>`;
  // ======================= INICIO =======================
  const svcCard = (k, i, big) => {
    const s = SVC[k];
    return `<article class="card${big ? ' big' : ''}" style="--acc:${s.acc}"><div class="ph">${pic(s.img, '', big ? '(max-width:600px) 100vw, (max-width:900px) 100vw, 640px' : '(max-width:600px) 100vw, (max-width:900px) 50vw, 420px')}</div>
  <div class="bd"><span class="num">0${i} · ${s.tags}</span><h3><a href="${s.url}" data-loc="servicios">${s.name}</a></h3><p class="ben">${s.ben}</p><p class="d">${s.d}</p>
  <div class="acts"><span class="go">${s.go} →</span>${waBtn(k, 'Cotizar', 'servicios-' + k, 'btn wa sm')}</div></div></article>`;
  };
  const sol = [
    { h: 'Restaurantes', k: 'restaurante', q: 'Que tu restaurante se vea desde la calle y se sienta igual adentro.', l: [['Letreros luminosos y neón LED', 'letreros'], ['Menús, displays y QR en acrílico', 'uv'], ['Señalización', 'uv'], ['Stickers y etiquetas para empaque', 'stickers'], ['Gráficos para vitrinas', 'rotulacion'], ['Uniformes bordados', 'bordado']] },
    { h: 'Comercios', k: 'comercio', q: 'Fachada, vitrina y punto de venta con la misma imagen.', l: [['Fachadas y letras 3D', 'letreros'], ['Viniles para vitrinas', 'rotulacion'], ['Lonas y publicidad impresa', 'rotulacion'], ['Etiquetas', 'stickers'], ['Señalética', 'uv']] },
    { h: 'Empresas', k: 'empresa', q: 'Tu imagen en vehículos, oficinas y en tu equipo.', l: [['Rotulación de flotillas', 'rotulacion'], ['Uniformes y bordados', 'bordado'], ['Credenciales', null], ['Señalización de oficinas', 'uv'], ['Material corporativo y regalos', 'uv']] },
    { h: 'Marcas y emprendedores', k: 'marca', q: 'Desde tu primera etiqueta hasta tu línea de productos.', l: [['Stickers', 'stickers'], ['Etiquetas para producto', 'stickers'], ['Sellos y stickers para empaques', 'stickers'], ['Productos personalizados con impresión UV', 'uv'], ['Artículos promocionales', 'uv']] },
  ];
  const home = `${head({
    title: 'Imprenta, letreros e impresión UV en Culiacán | Focus Print', path: '/', og: 'inicio',
    desc: 'Taller de producción gráfica en Culiacán desde 2017: stickers, letreros luminosos, rotulación, impresión UV, bordado y corte láser. Cotiza por WhatsApp.',
    preload: 'pf-nine', preloadSizes: '(max-width:900px) 92vw, 520px',
    ld: { '@context': 'https://schema.org', '@graph': [business, { '@type': 'WebSite', '@id': SITE + '/#web', url: SITE + '/', name: 'Focus Print', inLanguage: 'es-MX', publisher: bizRef }] },
  })}
<body data-page="inicio">
${header()}
<main id="contenido">
<section class="hero" aria-labelledby="h1"><div class="wrap">
  <div>
    <h1 id="h1">Diseñamos, fabricamos e instalamos la imagen de tu <em>negocio</em></h1>
    <p class="lead">Somos un taller de producción gráfica en Culiacán: stickers y etiquetas, letreros luminosos, rotulación, impresión UV, bordado y corte láser. Desde una hoja de stickers hasta la fachada completa o la flotilla de tu empresa.</p>
    <div class="cta" data-hero-cta>${waBtn('general', 'Cotiza por WhatsApp', 'hero', 'btn wa lg')}<a class="tlink" href="#trabajos">Ver proyectos reales ↓</a></div>
    <ul class="trust">
      <li><b>Desde 2017</b>Taller en Culiacán</li>
      <li><b>Producción propia</b>Imprimimos, cortamos y bordamos aquí</li>
      <li><b>Instalación</b>En Culiacán y Navolato</li>
      <li><a href="${NEG.maps}" target="_blank" rel="noopener" data-loc="hero"><b>${NEG.rating} ${stars}</b>En Google, ${NEG.opiniones}</a></li>
    </ul>
  </div>
  <div class="mosaic">
    <figure class="m1">${pic('pf-nine', 'Letreros luminosos de NINE Sushi Bar instalados sobre la barra del local', '(max-width:900px) 92vw, 520px', { pri: 1 })}<figcaption class="cap"><b>NINE Sushi Bar</b>Letreros luminosos</figcaption></figure>
    <figure class="m3">${pic('pf-am-frente', 'Camioneta de servicio rotulada', '(max-width:900px) 46vw, 300px', {eager:1})}</figure>
    <figure class="m2">${pic('pf-chinochilo', 'Stickers troquelados a todo color', '(max-width:900px) 46vw, 300px', {eager:1})}</figure>
  </div>
</div></section>

<section id="servicios" aria-labelledby="h-serv"><div class="wrap">
  <div class="sec-h"><div><p class="kick">Servicios</p><h2 id="h-serv">Lo que hacemos en el taller</h2></div>
    <p>Seis procesos bajo el mismo techo. Entra a cada uno para ver materiales, acabados y trabajos, o cotiza directo: el mensaje de WhatsApp ya va listo para llenar.</p></div>
  <div class="svc">
    ${svcCard('letreros', 1, 1)}
    ${svcCard('stickers', 2, 1)}
    ${svcCard('rotulacion', 3)}
    ${svcCard('uv', 4)}
    ${svcCard('bordado', 5)}
    <article class="card laser" id="laser"><div class="ph">${pic(SVC.laser.img, 'Termo con nombre grabado en láser dentro de la máquina', '(max-width:900px) 100vw, 520px')}</div>
      <div class="bd"><span class="num">06 · ${SVC.laser.tags}</span><h3><a href="${SVC.laser.url}" data-loc="servicios">${SVC.laser.name}</a></h3><p class="ben">${SVC.laser.ben}</p><p class="d">${SVC.laser.d}</p>
      <ul class="also"><li>Corte láser y CNC de acrílico, MDF y madera</li><li>Grabado láser de nombres y logotipos</li><li>Displays, exhibidores y portamenús</li><li>Letras y piezas para letreros</li><li>Reconocimientos y placas</li><li>Regalos corporativos</li></ul>
      <div class="acts"><a class="tlink" href="${SVC.laser.url}" data-loc="servicios-laser">Ver corte y grabado láser →</a>${waBtn('laser', 'Cotizar corte o grabado', 'servicios-laser', 'btn wa')}</div></div></article>
  </div>
</div></section>

${premium('premium-inicio', '/stickers-culiacan#premium', 'Ver stickers premium →')}

<section class="dark" id="trabajos" aria-labelledby="h-trab"><div class="wrap">
  <div class="sec-h"><div><p class="kick">Portafolio</p><h2 id="h-trab">Nuestro trabajo habla por nosotros</h2></div>
    <p>Proyectos reales entregados a restaurantes, comercios, empresas e instituciones. Toca una foto para ver la ficha del trabajo.</p></div>
  ${filters(PF)}
  <ul class="pf" data-pf data-limit="14">${PF.map(p => pfItem(p, true)).join('')}</ul>
  <div class="pf-more"><span data-pf-more hidden><button class="btn line" type="button">Ver los ${PF.length} trabajos</button></span><a class="tlink" href="${NEG.ig}" target="_blank" rel="noopener" style="border-color:var(--aqua)">Más en Instagram @focusprintmx</a></div>
</div></section>

<section class="why" id="nosotros" aria-labelledby="h-why"><div class="wrap">
  <div><p class="kick">Por qué Focus Print</p><h2 id="h-why">Un solo taller, de la idea a la instalación</h2>
    <p class="lead" style="margin-top:20px">Desde 2017 trabajamos para negocios de Culiacán. Tenemos el diseño, las máquinas y el equipo de instalación en el mismo lugar, así que no dependemos de terceros para entregarte tu proyecto.</p></div>
  <div>
    <ol class="pillars">
      <li><span class="n">01</span><h3>Diseño</h3><p>Adaptamos tu logotipo a cada pieza: una fachada, un uniforme o un sticker. Si no tienes el archivo listo, lo preparamos contigo.</p></li>
      <li><span class="n">02</span><h3>Tecnología</h3><p>Impresión UV en cama plana, en rollo y rotativa; corte láser y CNC; bordado industrial e impresión DTF.</p></li>
      <li><span class="n">03</span><h3>Producción propia</h3><p>Fabricamos en nuestro taller de Culiacán y controlamos cada paso, del archivo a la pieza terminada.</p></li>
      <li><span class="n">04</span><h3>Instalación</h3><p>Nuestro equipo instala letreros, viniles y rotulación en Culiacán y Navolato. También enviamos a otras ciudades.</p></li>
    </ol>
    <p class="facts"><span><b>Desde 2017</b> en Culiacán</span><span><b>Atendemos</b> negocios, empresas, marcas e instituciones</span><span><b>Trabajamos</b> desde una pieza hasta pedidos por volumen</span></p>
  </div>
  <ul class="shop">${fig('pf-colegio','Bordadora industrial del taller bordando en hilo rojo','En el taller','Bordado industrial','(max-width:600px) 92vw, 420px')}${fig('pf-termo','Máquina láser grabando un nombre en un termo','En el taller','Grabado láser','(max-width:600px) 92vw, 420px')}${fig('pf-parches-mano','Lote de parches bordados recién terminados','En el taller','Parches listos para entrega','(max-width:600px) 92vw, 420px')}</ul>
</div></section>

<section id="soluciones" aria-labelledby="h-sol"><div class="wrap">
  <div class="sec-h"><div><p class="kick">Según tu negocio</p><h2 id="h-sol">Esto es lo que resolvemos para ti</h2></div>
    <p>No tienes que saber el nombre del material o de la técnica. Dinos qué tipo de negocio tienes y qué quieres lograr; nosotros te proponemos cómo hacerlo.</p></div>
  <ul class="sol">${sol.map(s => `<li class="s"><h3>${s.h}</h3><p class="q">${s.q}</p><ul>${s.l.map(([t, k]) => `<li>${k ? `<a href="${SVC[k].url}" data-loc="soluciones">${t}</a>` : t}</li>`).join('')}</ul><div class="acts">${waBtn(s.k, 'Cotizar para mi negocio', 'soluciones-' + s.k, 'btn wa sm')}</div></li>`).join('')}</ul>
</div></section>

<section class="alt" id="proceso" aria-labelledby="h-proc"><div class="wrap">
  <div class="sec-h"><div><p class="kick">Cómo trabajamos</p><h2 id="h-proc">Tres pasos, sin formularios</h2></div><p>Todo por WhatsApp, con una persona del taller del otro lado.</p></div>
  <ol class="steps">
    <li><span class="n">1</span><h3>Nos compartes tu idea</h3><p>Tu logo, medidas o cantidad, y fotos del lugar, del vehículo o de una referencia que te guste.</p></li>
    <li><span class="n">2</span><h3>Te asesoramos y cotizamos</h3><p>Te recomendamos material y acabado según el uso, y te enviamos propuesta y precio.</p></li>
    <li><span class="n">3</span><h3>Fabricamos y entregamos</h3><p>Producimos en nuestro taller y entregamos, enviamos o instalamos.</p></li>
  </ol>
</div></section>

<section class="rev" id="opiniones" aria-labelledby="h-rev"><div class="wrap">
  <h2 class="sr" id="h-rev">Opiniones de clientes en Google</h2>
  <figure class="big"><blockquote>${esc(REVIEWS.big.q)}</blockquote><figcaption>${REVIEWS.big.who} · <a href="${NEG.maps}" target="_blank" rel="noopener">opinión en Google</a></figcaption></figure>
  <div class="score"><b>${NEG.rating}</b><span class="stars" role="img" aria-label="5 de 5 estrellas">★★★★★</span><p>Calificación en Google, con ${NEG.opiniones} de clientes.</p><a class="btn wa" style="background:var(--paper);border-color:var(--paper);color:var(--ink)" href="${NEG.maps}" target="_blank" rel="noopener" data-loc="opiniones">Leer opiniones en Google</a></div>
  <div class="small">${REVIEWS.small.map(r => `<figure><blockquote>“${esc(r.q)}”</blockquote><figcaption>${r.who} · <a href="${NEG.maps}" target="_blank" rel="noopener">Google</a></figcaption></figure>`).join('')}</div>
</div></section>

<section class="close" aria-labelledby="h-close"><div class="wrap">
  <h2 id="h-close">Cuéntanos qué necesitas <span>y te cotizamos</span></h2>
  <p class="lead">Elige el servicio y se abre WhatsApp con un mensaje listo para llenar. Adjunta tu logo o fotos y listo.</p>
  <div class="pick">${ORDER.map(k => `<a href="${wa(k)}" target="_blank" rel="noopener" data-srv="${k}" data-loc="cierre">${WAI}${SVC[k].short}</a>`).join('')}<a href="${wa('premium')}" target="_blank" rel="noopener" data-srv="premium" data-loc="cierre">${WAI}Stickers premium</a><a href="${wa('general')}" target="_blank" rel="noopener" data-srv="general" data-loc="cierre">${WAI}Otro proyecto</a></div>
  <p class="row"><span>${NEG.horario}</span><span>Llámanos: <a href="tel:${NEG.tel1.href}" data-loc="cierre">${NEG.tel1.txt}</a> · <a href="tel:${NEG.tel2.href}" data-loc="cierre">${NEG.tel2.txt}</a></span></p>
</div></section>

${contact('general')}
</main>
${footer('general')}
${dialog()}
</body>
</html>
`;

  // ======================= SERVICIOS =======================
  function servicePage(S) {
    const s = SVC[S.key];
    const rel = PF.filter(p => S.cats.some(c => (' ' + p.cats + ' ').includes(' ' + c + ' '))).concat(REMOTE.filter(p => S.cats.some(c => (' ' + p.cats + ' ').includes(' ' + c + ' '))));
    const ld = {
      '@context': 'https://schema.org', '@graph': [
        { '@type': 'Service', '@id': SITE + s.url + '#servicio', name: S.h1, serviceType: S.serviceType, description: S.desc, url: SITE + s.url,
          areaServed: [{ '@type': 'City', name: 'Culiacán' }, { '@type': 'City', name: 'Navolato' }], provider: Object.assign({}, business, { hasOfferCatalog: undefined }) },
        { '@type': 'FAQPage', mainEntity: S.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
        crumbsLd(s.name, s.url),
      ]
    };
    const others = ORDER.filter(k => k !== S.key);
    return {
      file: s.url.slice(1) + '.html', html: `${head({ title: S.title, desc: S.desc, path: s.url, og: S.og || S.key, preload: S.hero[0], preloadSizes: '(max-width:900px) 92vw, 560px', ld })}
<body data-page="${S.key}" class="s-${S.key}">
${header(S.key)}
<main id="contenido">
<section class="hero s-hero" aria-labelledby="h1"><div class="wrap">
  <div>
    <nav class="crumbs" aria-label="Ruta"><ol><li><a href="/">Inicio</a></li><li aria-current="page">${s.name}</li></ol></nav>
    <h1 id="h1">${S.h1html}</h1>
    <p class="lead">${S.lead}</p>
    <div class="cta" data-hero-cta>${waBtn(S.key, 'Cotiza por WhatsApp', 'hero', 'btn wa lg')}<a class="tlink" href="#trabajos">Ver trabajos ↓</a></div>
    <ul class="trust">${S.trust.map(([b, t]) => `<li><b>${b}</b>${t}</li>`).join('')}<li>${ratingLink('hero').replace('<b>', '<b style="display:inline;font:inherit;text-transform:none">')}</li></ul>
  </div>
  <div class="mosaic">
    <figure class="m1">${pic(S.hero[0], S.heroAlt[0], '(max-width:900px) 92vw, 560px', { pri: 1 })}<figcaption class="cap">${S.heroCap}</figcaption></figure>
  </div>
</div></section>

<section class="alt" aria-labelledby="h-intro"><div class="wrap intro">
  <div><p class="kick">${S.kick}</p><h2 id="h-intro">${S.introH}</h2></div>
  <div class="txt">${S.intro.map(p => `<p>${p}</p>`).join('')}</div>
</div></section>

${S.feature}

<section id="acabados" aria-labelledby="h-var"><div class="wrap">
  <div class="sec-h"><div><p class="kick">Variantes y materiales</p><h2 id="h-var">${S.varH}</h2></div><p>${S.varP}</p></div>
  ${S.variants}
</div></section>

<section class="alt" aria-labelledby="h-apps"><div class="wrap twocol">
  <div><p class="kick">Aplicaciones</p><h2 id="h-apps">${S.appsH}</h2>
    <ul class="checks" style="margin-top:28px">${S.apps.map(([b, t]) => `<li><b>${b}</b><span>${t}</span></li>`).join('')}</ul></div>
  <div><p class="kick">Ventajas</p><h2>Por qué hacerlo con nosotros</h2>
    <ul class="checks" style="margin-top:28px">${S.pros.map(([b, t]) => `<li><b>${b}</b><span>${t}</span></li>`).join('')}</ul></div>
</div></section>

<section class="dark" id="trabajos" aria-labelledby="h-trab"><div class="wrap">
  <div class="sec-h"><div><p class="kick">Proyectos relacionados</p><h2 id="h-trab">${S.relH}</h2></div><p>Toca una foto para ver la ficha del trabajo.</p></div>
  <ul class="pf" data-pf>${rel.map(p => pfItem(p, false)).join('')}</ul>
  <div class="pf-more"><a class="tlink" href="/#trabajos" style="border-color:var(--aqua)">Ver todo el portafolio</a></div>
</div></section>

<section id="proceso" aria-labelledby="h-proc"><div class="wrap">
  <div class="sec-h"><div><p class="kick">Cómo cotizar</p><h2 id="h-proc">Sin formularios: todo por WhatsApp</h2></div><p>${S.procP}</p></div>
  <ol class="steps">
    <li><span class="n">1</span><h3>Nos mandas los datos</h3><p>${S.step1}</p></li>
    <li><span class="n">2</span><h3>Te asesoramos</h3><p>Te recomendamos material y acabado según el uso, y te enviamos propuesta y precio.</p></li>
    <li><span class="n">3</span><h3>Fabricamos</h3><p>Producimos en nuestro taller de Culiacán y entregamos, enviamos o instalamos.</p></li>
  </ol>
</div></section>

<section class="alt" aria-labelledby="h-faq"><div class="wrap">
  <div class="sec-h"><div><p class="kick">Preguntas frecuentes</p><h2 id="h-faq">Lo que más nos preguntan</h2></div><p>¿Tienes otra duda? Escríbenos por WhatsApp y te respondemos.</p></div>
  <div class="faq">${S.faq.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
</div></section>

<section class="close" aria-labelledby="h-close"><div class="wrap">
  <h2 id="h-close">${S.ctaH}</h2>
  <p class="lead">Se abre WhatsApp con un mensaje listo para llenar. Adjunta tu diseño o fotos y te cotizamos.</p>
  <div class="cta">${waBtn(S.key, 'Cotizar ' + s.short.toLowerCase() + ' por WhatsApp', 'cierre', 'btn wa lg')}<a class="btn line lg" href="tel:${NEG.tel1.href}" data-loc="cierre">Llamar al ${NEG.tel1.txt}</a></div>
</div></section>

<section aria-labelledby="h-otros"><div class="wrap">
  <div class="sec-h"><div><p class="kick">También hacemos</p><h2 id="h-otros">Otros servicios del taller</h2></div><p>Si tu proyecto lleva varias cosas, cotízalo todo junto.</p></div>
  <div class="others">${others.map(k => `<a href="${SVC[k].url}" data-loc="otros">${pic(SVC[k].img, '', '(max-width:600px) 50vw, 260px')}<b>${SVC[k].name}</b></a>`).join('')}</div>
</div></section>

${contact(S.key)}
</main>
${footer(S.key)}
${dialog()}
</body>
</html>
`};
  }

  const closeups = (h, p, items) => `<section aria-labelledby="h-cerca"><div class="wrap">
  <div class="sec-h"><div><p class="kick">De cerca</p><h2 id="h-cerca">${h}</h2></div><p>${p}</p></div>
  <ul class="groups" style="gap:clamp(14px,1.6vw,22px)">${items}</ul>
</div></section>`.replace('<ul class="groups"', '<ul class="pairs-3"');
  const vg = items => `<ul class="vgrid">${items.map(([h, p, t]) => `<li><h3>${h}</h3><p>${p}</p>${t ? `<p class="tags">${t}</p>` : ''}</li>`).join('')}</ul>`;
  const groups = items => `<ul class="groups">${items.map(([h, p, l], i) => `<li><span class="n">0${i + 1}</span><h3>${h}</h3><p>${p}</p>${l ? `<ul>${l.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}</li>`).join('')}</ul>`;

  const stickers = servicePage({
    key: 'stickers', cats: ['stickers'], serviceType: 'Impresión de stickers personalizados',
    title: 'Stickers personalizados y premium en Culiacán | Focus Print',
    desc: 'Stickers personalizados y premium en Culiacán: relieve, barniz a registro, vinil holográfico, metalizado y transparente, troquelados a la forma. Cotiza por WhatsApp.',
    h1: 'Stickers personalizados y premium en Culiacán', h1html: 'Stickers personalizados y premium en <em>Culiacán</em>',
    lead: 'Stickers y etiquetas impresos en UV, cortados a la forma exacta de tu diseño o entregados en hoja o en rollo. Pedidos pequeños o por volumen, hechos en nuestro taller.',
    trust: [['Acabados premium', 'Relieve, holográfico, metalizado'], ['Troquelado', 'A la forma de tu diseño']],
    hero: ['pf-odycruz'], heroAlt: ['Set de stickers negros troquelados con barniz en relieve para estudio de tatuajes'], heroCap: '<b>Odycruz Tattoo Studio</b>Barniz en relieve sobre vinil negro',
    kick: 'Stickers y etiquetas', introH: 'El detalle que tu cliente toca',
    intro: ['Un sticker muchas veces es lo primero que alguien toca de tu marca: el sello de una caja, la etiqueta de un frasco, el regalo que va dentro de la bolsa. Por eso tratamos el vinil, la tinta y el acabado como parte del diseño.',
      'Imprimimos en UV sobre vinil blanco, transparente, holográfico o metalizado y, si tu diseño lo pide, le agregamos barniz brillante o mate, barniz solo en algunas zonas o relieve que se siente al tacto.'],
    feature: premium('premium-pagina', '#acabados', 'Comparar viniles y acabados ↓'),
    varH: 'Vinil y acabados', varP: 'Todos impresos en UV. Si no sabes cuál elegir, dinos dónde se va a pegar y te recomendamos.',
    variants: `<table class="table"><thead><tr><th scope="col">Vinil</th><th scope="col">Cómo se ve</th><th scope="col">Ideal para</th></tr></thead><tbody>
<tr><th scope="row">Blanco</th><td data-l="Cómo se ve">Colores vivos sobre fondo blanco</td><td data-l="Ideal para">Marcas, productos, laptops, termos</td></tr>
<tr><th scope="row">Transparente</th><td data-l="Cómo se ve">Sin fondo visible; tinta blanca debajo del color</td><td data-l="Ideal para">Botellas, frascos, vitrinas, cosméticos</td></tr>
<tr><th scope="row">Holográfico</th><td data-l="Cómo se ve">Refleja la luz en tonos arcoíris</td><td data-l="Ideal para">Ediciones limitadas, sellos de autenticidad, merch</td></tr>
<tr><th scope="row">Metalizado</th><td data-l="Cómo se ve">Oro o plata, espejo o cepillado; efecto tipo foil</td><td data-l="Ideal para">Etiquetas premium, vinos y licores, joyería, invitaciones</td></tr>
</tbody></table>
<div style="margin-top:clamp(40px,5vw,64px)">${vg([
        ['Barniz brillante o mate', 'En todo el sticker, para cambiar cómo refleja la luz.'],
        ['Barniz a registro', 'Brillo solo en el logotipo o en los detalles que elijas.'],
        ['Relieve', 'Capas de barniz que se sienten al tacto.'],
        ['Corte a la forma', 'Troquelado con el contorno de tu diseño, con o sin borde blanco.'],
        ['En hoja', 'Varios diseños o tamaños en una misma hoja.'],
        ['Etiquetas en rollo', 'Para etiquetar producto de forma práctica.'],
      ])}</div>`,
    appsH: 'Para qué se usan', apps: [['Empaques y tiendas en línea', 'Cerrar bolsas y cajas, sellos de garantía y etiquetas de agradecimiento.'], ['Etiquetas de producto', 'Alimentos, bebidas, velas, salsas y cosméticos.'], ['Marcas y eventos', 'Merch, marcas de ropa, restaurantes y campañas de temporada.']],
    pros: [['Hechos en nuestro taller', 'Imprimimos y cortamos aquí, sin intermediarios.'], ['Pedidos pequeños o por volumen', 'Dinos cuántas piezas necesitas y te cotizamos.'], ['Varios diseños en una orden', 'Puedes mezclar diseños y tamaños.'], ['Te ayudamos con el archivo', 'Si tu diseño no está listo para imprimir, lo preparamos contigo.']],
    relH: 'Stickers que hemos hecho', procP: 'Con tu diseño, la medida y la cantidad podemos cotizarte.',
    step1: 'Tu diseño, la medida, la cantidad y el tipo de vinil o acabado que te interesa.',
    faq: [['¿Dónde hacen stickers personalizados en Culiacán?', 'En Focus Print, taller de producción gráfica en Blvd. Emiliano Zapata 1195, Los Pinos, Culiacán. Imprimimos y cortamos los stickers aquí mismo; cotiza por WhatsApp al 667 698 9710.'],
      ['¿Quién hace stickers con relieve, holográficos o metalizados en Culiacán?', 'En Focus Print hacemos stickers premium con relieve que se siente al tacto, barniz a registro, vinil holográfico, metalizado oro o plata y vinil transparente, cortados a la forma de tu diseño.'],
      ['¿Hacen etiquetas para producto?', 'Sí. Hacemos etiquetas para alimentos, bebidas, velas, salsas y cosméticos, en hoja o en rollo, en pedidos pequeños o por volumen.'],
      ['¿Cuál es el pedido mínimo?', 'Hacemos pedidos pequeños y por volumen; dinos cuántas piezas necesitas y te cotizamos.'],
      ['¿Los stickers resisten el agua y el sol?', 'La impresión UV sobre vinil tolera el agua y el uso diario. Cuánto dura depende del vinil, del acabado y de dónde se va a pegar; cuéntanos el uso y te recomendamos el material adecuado.'],
      ['¿Puedo pedir varios diseños?', 'Sí, en una misma orden puedes mezclar diseños y tamaños.'],
      ['¿Qué archivo necesito?', 'De preferencia vectorial (PDF, AI o CorelDRAW) o una imagen en alta resolución. Si no lo tienes, te ayudamos con el diseño.'],
      ['¿Hacen envíos?', 'Sí, entregamos en Culiacán y enviamos a otras ciudades.']],
    ctaH: '¿Listo para <span>tus stickers?</span>',
  });

  const letreros = servicePage({
    key: 'letreros', cats: ['letreros', 'fachadas'], serviceType: 'Fabricación e instalación de letreros y anuncios',
    title: 'Letreros luminosos, neón LED y letras 3D en Culiacán | Focus Print',
    desc: 'Fabricamos e instalamos letreros luminosos, neón LED, letras 3D, cajas de luz y fachadas de Alucobond en Culiacán y Navolato. Cotiza por WhatsApp con foto de tu fachada.',
    h1: 'Letreros luminosos, letras 3D y anuncios en Culiacán', h1html: 'Letreros luminosos, letras 3D y anuncios en <em>Culiacán</em>',
    lead: 'Diseñamos, fabricamos e instalamos letreros para fachadas e interiores en Culiacán y Navolato. Cortamos en CNC y láser y armamos las estructuras en nuestro propio taller, así que controlamos cada paso, del diseño a la instalación.',
    trust: [['Taller propio', 'Corte CNC, láser y estructuras'], ['Instalación', 'Culiacán y Navolato']],
    hero: ['pf-capprichito'], heroAlt: ['Fachada nocturna del restaurante Capprichito Bello con letras 3D iluminadas y neón LED'], heroCap: '<b>Capprichito Bello</b>Letras 3D iluminadas y neón LED',
    kick: 'Letreros y anuncios', introH: 'Tu fachada trabaja las 24 horas',
    intro: ['Un buen letrero hace que te encuentren y que te recuerden. Antes de fabricar, revisamos dónde va, desde qué distancia se tiene que leer y si necesita verse de noche.',
      'Te ayudamos a elegir: letras 3D sin luz para interiores y oficinas, letras o cajas iluminadas para que te vean de noche, neón LED para un detalle de marca, y fachadas de Alucobond cuando el local necesita una imagen completa.'],
    feature: `<section aria-labelledby="h-dn"><div class="wrap">
  <div class="sec-h"><div><p class="kick">Proyectos instalados</p><h2 id="h-dn">De día y de noche</h2></div><p>Un letrero se diseña para las dos luces. Así se ven algunos de nuestros trabajos ya instalados.</p></div>
  <div class="pairs">
    <div class="d"><h3><i aria-hidden="true"></i>De día</h3><ul>${fig('pf-vim', 'Letras 3D metálicas de VIM Group', 'VIM Group', 'Letras 3D', '(max-width:600px) 46vw, 300px')}${fig('pf-meibum-fachada', 'Anuncio de fachada de la clínica MeiBum', 'MeiBum', 'Anuncio de fachada', '(max-width:600px) 46vw, 300px')}</ul></div>
    <div class="n"><h3><i aria-hidden="true"></i>De noche</h3><ul>${fig('pf-casanova', 'Letrero iluminado de Casanova de noche', 'Casanova', 'Letrero iluminado', '(max-width:600px) 46vw, 300px')}${fig('pf-chente', 'Letrero de neón LED azul de Nevería Chente', 'Nevería Chente', 'Neón LED', '(max-width:600px) 46vw, 300px')}</ul></div>
  </div>
</div></section>`,
    varH: 'Lo que fabricamos', varP: 'Medidas, materiales e iluminación se definen para cada proyecto. Con una foto del lugar te proponemos opciones.',
    variants: vg([
      ['Letreros luminosos', 'Cajas de luz LED en lona translúcida, acrílico o aluminio, de una o dos caras.', 'Fachadas · Anuncios de bandera'],
      ['Neón LED', 'Tu logotipo o frase en luz de colores sobre acrílico; ligero y de bajo consumo.', 'Interiores · Detalles de marca'],
      ['Letras 3D y corpóreas', 'En acrílico, PVC, MDF o aluminio, con o sin iluminación.', 'Fachadas · Recepciones · Oficinas'],
      ['Fachadas de Alucobond', 'Panel de aluminio compuesto, combinado con letras 3D y cajas de luz.', 'Locales · Plazas'],
      ['Tótems y espectaculares', 'Estructura metálica de nuestro taller e impresión de gran formato.', 'Plazas · Carreteras'],
      ['Señalética, menús y displays', 'Señales, directorios, menús y displays para restaurantes y negocios.', 'Restaurantes · Oficinas'],
    ]),
    appsH: 'Dónde los instalamos', apps: [['Restaurantes y bares', 'Fachada, barra, neón de marca y menús.'], ['Comercios y plazas', 'Anuncios de fachada, cajas de luz y letras 3D.'], ['Oficinas y recepciones', 'Letras 3D para muros y salas de juntas.'], ['Clínicas y consultorios', 'Anuncios de fachada y señalética interior.']],
    pros: [['Fabricación propia', 'Cortamos en CNC y láser y armamos estructuras en nuestro taller.'], ['Instalación con nuestro equipo', 'Instalamos en Culiacán y Navolato; te lo confirmamos al cotizar.'], ['Diseño adaptado', 'Adaptamos tu logotipo a la fachada y al espacio.'], ['Trabajos que puedes ver', 'Te mostramos letreros instalados en la ciudad.']],
    relH: 'Letreros y fachadas que hemos hecho', procP: 'Con una foto de tu fachada y las medidas aproximadas podemos empezar.',
    step1: 'Una foto de tu fachada o del lugar, las medidas aproximadas y tu logotipo.',
    faq: [['¿Quién hace letreros luminosos y de neón LED en Culiacán?', 'Focus Print fabrica e instala letreros luminosos, neón LED, letras 3D, cajas de luz, fachadas de Alucobond y tótems en Culiacán. El taller está en Blvd. Emiliano Zapata 1195, Los Pinos; cotiza por WhatsApp al 667 698 9710.'],
      ['¿Instalan letreros en Navolato?', 'Sí. Nuestro equipo instala en Culiacán y Navolato, y también enviamos a otras ciudades.'],
      ['¿Incluye instalación?', 'Instalamos en Culiacán y Navolato; te lo confirmamos en la cotización.'],
      ['¿Qué tipo de letrero me conviene?', 'Depende de dónde va, desde qué distancia se tiene que leer y si necesitas que se vea de noche. Con una foto del lugar y las medidas te recomendamos opciones.'],
      ['¿Cuánto consume un letrero LED?', 'La iluminación LED consume mucho menos que el neón de vidrio o los tubos fluorescentes. El consumo exacto depende del tamaño y del tipo de letrero.'],
      ['¿Me ayudan con el diseño?', 'Sí, adaptamos tu logotipo a la fachada.']],
    ctaH: '¿Quieres que tu negocio <span>se vea de día y de noche?</span>',
  });

  const rotulacion = servicePage({
    key: 'rotulacion', cats: ['rotulacion'], serviceType: 'Rotulación de vehículos e impresión de gran formato',
    title: 'Rotulación de vehículos, lonas y vinil en Culiacán | Focus Print',
    desc: 'Rotulación de autos, camionetas y flotillas, lonas, vinil para vitrinas, microperforado, esmerilado y vinil de piso en Culiacán. Impresión de gran formato e instalación.',
    h1: 'Rotulación de vehículos y gran formato en Culiacán', h1html: 'Rotulación de vehículos y gran formato en <em>Culiacán</em>',
    lead: 'Rotulamos autos, camionetas y flotillas, e imprimimos en gran formato para fachadas, vitrinas y muros en Culiacán y Navolato. Lo instala nuestro propio equipo.',
    trust: [['Total o parcial', 'Diseño adaptado a tu modelo'], ['Instalación', 'Con nuestro equipo']],
    hero: ['pf-am-lateral'], heroAlt: ['Camioneta de AM Limpieza rotulada con logotipo y siluetas de trabajadores'], heroCap: '<b>AM Limpieza</b>Rotulación de camioneta de trabajo',
    kick: 'Rotulación y gran formato', introH: 'Publicidad que se mueve contigo',
    intro: ['Un vehículo rotulado anuncia tu negocio en cada calle por la que pasa. Adaptamos el diseño a la forma de tu modelo para que el logotipo, los servicios y el teléfono se lean bien desde lejos.',
      'También imprimimos en gran formato: lonas, viniles para vitrinas, microperforado, esmerilado, vinil decorativo y papel tapiz para que tu local se vea igual que tus vehículos.'],
    feature: `<section aria-labelledby="h-vistas"><div class="wrap">
  <div class="sec-h"><div><p class="kick">Un mismo proyecto</p><h2 id="h-vistas">Tres vistas de una camioneta rotulada</h2></div><p>El diseño tiene que funcionar de lado, de atrás y en movimiento. Así quedó la camioneta de AM Limpieza.</p></div>
  <ul class="pairs-3">${fig('pf-am-frente', 'Costado y puerta trasera de la camioneta rotulada', 'Costado', 'El diseño continúa entre paneles')}${fig('pf-am-lateral', 'Costado de la camioneta rotulada', 'Lateral', 'Logotipo, servicios y siluetas')}${fig('pf-am-trasera', 'Vista trasera de la camioneta rotulada', 'Trasera', 'Logotipo y teléfono a la vista')}</ul>
</div></section>`,
    varH: 'Servicios de rotulación y gran formato', varP: 'Elegimos el vinil según la superficie y el uso. En exterior agregamos laminado de protección cuando el trabajo lo requiere.',
    variants: vg([
      ['Rotulación de vehículos', 'Autos y camionetas, total o parcial, con el diseño adaptado a tu modelo.', 'Vinil impreso · Vinil de corte'],
      ['Flotillas', 'El mismo diseño adaptado a cada unidad de tu empresa.', 'Empresas de servicio · Reparto'],
      ['Lonas y banners', 'Front o translúcidas para cajas de luz, con dobladillo y ojillos o en bastidor.', 'Fachadas · Eventos'],
      ['Vinil para vitrinas', 'Vinil de corte, impreso y esmerilado para horarios, logotipos y promociones.', 'Locales · Oficinas'],
      ['Microperforado', 'Tu publicidad se ve desde afuera y desde adentro se conserva la visibilidad.', 'Medallones · Ventanas'],
      ['Vinil decorativo y papel tapiz', 'Murales con tu marca para oficinas, restaurantes y recepciones.', 'Muros · Recepciones'],
      ['Vinil de piso', 'Señalización de filas, promociones y logotipos para eventos y tiendas.', 'Tiendas · Eventos'],
      ['Gráficos para muros', 'Impresión de gran formato para decorar o señalizar espacios.', 'Interiores'],
    ]),
    appsH: 'Para qué la usan nuestros clientes', apps: [['Empresas de servicio y flotillas', 'Camionetas de trabajo, reparto y unidades de servicio.'], ['Locales y vitrinas', 'Logotipo, horarios y promociones en cristal.'], ['Oficinas y recepciones', 'Esmerilado para privacidad y murales con tu marca.'], ['Eventos y promociones', 'Lonas, banners y vinil de piso.']],
    pros: [['Diseño adaptado a tu modelo', 'Acomodamos el diseño a puertas, ventanas y curvas.'], ['Total o parcial', 'Desde un logotipo en la puerta hasta el vehículo completo.'], ['Instalación con nuestro equipo', 'No subcontratamos la instalación.'], ['Material según el uso', 'Te recomendamos vinil y protección según dónde va y cuánto se expone al sol.']],
    relH: 'Rotulación y viniles que hemos hecho', procP: 'Para vehículos necesitamos marca, modelo, año y fotos; para locales, fotos y medidas.',
    step1: 'Fotos y medidas del lugar, o marca, modelo y año de tu vehículo con fotos de los costados, y tu logotipo.',
    faq: [['¿Dónde rotulan camionetas y flotillas en Culiacán?', 'En Focus Print rotulamos autos, camionetas y flotillas completas; imprimimos e instalamos con nuestro propio equipo en Culiacán y Navolato. Cotiza por WhatsApp al 667 698 9710.'],
      ['¿Hacen vinil para vitrinas y cristales?', 'Sí: vinil impreso o de corte para vitrinas, microperforado, vinil esmerilado y gráficos para muros.'],
      ['¿Qué necesito para cotizar la rotulación de mi vehículo?', 'Marca, modelo y año, fotos de los costados y tu logotipo.'],
      ['¿Rotulan flotillas completas?', 'Sí. Adaptamos el mismo diseño a cada unidad de tu flotilla.'],
      ['¿El vinil daña la pintura o el cristal?', 'Si la pintura es original y está en buen estado, un vinil de calidad bien instalado y retirado no debería dañarla. Te lo confirmamos al revisar tu vehículo.'],
      ['¿Cuánto dura una lona o un vinil en exterior?', 'Depende del material y de la exposición al sol; te recomendamos la mejor opción al cotizar.']],
    ctaH: '¿Tu vehículo o tu local <span>necesitan imagen?</span>',
  });

  const uv = servicePage({
    key: 'uv', cats: ['uv'], serviceType: 'Impresión UV directa sobre materiales',
    title: 'Impresión UV en Culiacán sobre acrílico, MDF y termos | Focus Print',
    desc: 'Impresión UV a todo color en Culiacán sobre acrílico, MDF, PVC, aluminio, vidrio, madera, termos, canvas, lonas y viniles. Tinta blanca, barniz y relieve. Cotiza por WhatsApp.',
    h1: 'Impresión UV en Culiacán', h1html: 'Impresión UV en <em>Culiacán</em>',
    lead: 'Imprimimos a todo color directamente sobre acrílico, MDF, PVC, aluminio, vidrio, madera, termos y vasos, y en rollo sobre canvas, papel fotográfico, lonas y viniles. Desde una pieza hasta pedidos por volumen.',
    trust: [['3 tipos de impresión', 'Cama plana, rollo y rotativa'], ['Desde 1 pieza', 'Hasta pedidos por volumen']],
    hero: ['pf-boleto'], heroAlt: ['Pieza metálica en forma de boleto con impresión en negro'], heroCap: '<b>Pieza promocional</b>Impresión sobre lámina metálica',
    kick: 'Impresión UV', introH: 'Imprimimos directo sobre la pieza',
    intro: ['La tinta UV se cura al instante con luz ultravioleta, así que podemos imprimir directamente sobre materiales rígidos, en rollo y sobre piezas cilíndricas como termos y vasos.',
      'Trabajamos por capas: tinta blanca para materiales transparentes u oscuros, color, barniz mate o brillante y relieve. Si tu material no está en la lista, pregúntanos y hacemos una prueba.'],
    feature: closeups('Acabados de cerca', 'Barniz, relieve y color sobre distintos materiales, en trabajos entregados.',
      fig('pf-odycruz-relieve', 'Sticker negro con barniz con relieve', 'Barniz con relieve', 'Sobre vinil negro') +
      fig('pf-almada', 'Sticker con barniz brillante a registro', 'Barniz a registro', 'Brillo solo en el logotipo') +
      fig('pf-elota', 'Placa de obra impresa a color', 'Placa impresa', 'Color y texto fino')),
    varH: 'Qué imprimimos, por tipo de aplicación', varP: 'Medidas máximas de impresión y grosores: te los confirmamos según tu material y tu pieza.',
    variants: groups([
      ['Materiales rígidos', 'Impresión en cama plana, directo sobre la placa.', ['Acrílico', 'MDF y madera', 'PVC (trovicel) y coroplast', 'Aluminio compuesto', 'Vidrio: pregúntanos por tu pieza y hacemos una prueba']],
      ['Materiales en rollo', 'Impresión de gran formato en rollo.', ['Canvas para fotografías y arte', 'Papel fotográfico y pósters', 'Lonas traslúcidas para cajas de luz', 'Vinil microperforado', 'Vinil para stickers']],
      ['Objetos cilíndricos', 'Impresión rotativa a todo color alrededor de la pieza.', ['Termos', 'Vasos', 'Botellas']],
      ['Artículos promocionales', 'Piezas con tu logotipo para eventos, clientes y equipo.', ['Placas y reconocimientos', 'Llaveros de acrílico', 'Displays y exhibidores', 'Regalos corporativos', 'Prototipos para validar un diseño']],
      ['Tinta blanca', 'Una capa blanca debajo del color para que se vea vivo sobre transparentes u oscuros.', ['Acrílico transparente', 'Vinil transparente con doble vista', 'Materiales oscuros']],
      ['Barniz y relieve', 'Acabados que cambian cómo se ve y se siente la pieza.', ['Barniz mate o brillante', 'Barniz a registro (solo en algunas zonas)', 'Relieve y texturas al tacto']],
    ]),
    appsH: 'Usos más comunes', apps: [['Señalética', 'Señales, directorios y placas para oficinas, plazas y hospitales.'], ['Placas y reconocimientos', 'Acrílico y MDF impresos a todo color.'], ['QR para restaurantes', 'Códigos QR en acrílico para menús y reseñas de Google.'], ['Regalos corporativos', 'Termos y vasos con tu logotipo para eventos y fin de año.'], ['Displays y exhibidores', 'Material punto de venta para tiendas y restaurantes.']],
    pros: [['Desde una pieza', 'Imprimimos una sola pieza o pedidos por volumen.'], ['Tres tipos de impresión', 'Cama plana, rollo y rotativa en el mismo taller.'], ['Acabados por capas', 'Tinta blanca, barniz y relieve.'], ['Pruebas antes de producir', 'Hacemos prototipos para validar el diseño.']],
    relH: 'Impresión UV que hemos hecho', procP: 'Con la pieza o el material, las medidas y la cantidad podemos cotizarte.',
    step1: 'Tu idea, logotipo o una foto de la pieza, con medidas, cantidad y el acabado que te interesa.',
    faq: [['¿Dónde hacen impresión UV en Culiacán?', 'En Focus Print imprimimos en UV a todo color sobre acrílico, MDF, PVC, aluminio, vidrio, madera, termos y vasos, con tinta blanca, barniz y relieve. El taller está en Blvd. Emiliano Zapata 1195, Los Pinos, Culiacán.'],
      ['¿Pueden imprimir termos o vasos con mi logotipo?', 'Sí. Imprimimos directo sobre termos y vasos con impresión UV, desde una pieza hasta pedidos por volumen.'],
      ['¿Hacen pocas piezas?', 'Sí. Imprimimos desde una pieza hasta pedidos por volumen.'],
      ['¿Qué archivo necesito?', 'De preferencia vectorial (PDF, AI o CorelDRAW) o una imagen en alta resolución. Si no lo tienes, te ayudamos con el diseño.'],
      ['¿La impresión UV sirve para exterior?', 'Depende del material, del acabado y de cuánto sol recibe la pieza. Para piezas en exterior te recomendamos el material y el acabado adecuados al cotizar.'],
      ['¿Cuál es la medida máxima de impresión?', 'Depende del tipo de impresión y del material. Mándanos las medidas de tu pieza y te confirmamos.'],
      ['¿Cuánto tardan?', 'Depende de la cantidad y el material; te confirmamos la fecha de entrega al cotizar.']],
    ctaH: '¿Tienes una pieza <span>que quieres imprimir?</span>',
  });

  const bordado = servicePage({
    key: 'bordado', cats: ['bordado'], serviceType: 'Bordado de uniformes, gorras y parches',
    title: 'Bordado de uniformes y gorras en Culiacán | Focus Print',
    desc: 'Bordamos tu logotipo en uniformes, camisas, gorras y chamarras en Culiacán. Parches bordados, digitalización de logotipos y playeras DTF. Cotiza por WhatsApp.',
    h1: 'Bordado de uniformes y gorras en Culiacán', h1html: 'Bordado de uniformes y gorras en <em>Culiacán</em>',
    lead: 'Bordamos el logotipo de tu empresa, equipo o marca en uniformes, camisas, polos, chamarras, mandiles y gorras, con colores fieles a tu marca. Digitalizamos tu logo y lo producimos en nuestro taller.',
    trust: [['Digitalización', 'Preparamos tu logo para bordar'], ['Prendas o gorras', 'Tú las traes o las conseguimos']],
    hero: ['pf-colegio'], heroAlt: ['Bordadora industrial bordando el nombre de un colegio en hilo rojo'], heroCap: '<b>Uniforme escolar</b>Bordado en proceso',
    kick: 'Bordado y textil', introH: 'Tu logotipo, puntada por puntada',
    intro: ['Un bordado bien hecho empieza antes de la máquina: digitalizamos tu logotipo, es decir, lo convertimos en una ruta de puntadas pensada para la tela y el tamaño, para que el resultado quede limpio y fiel a tu marca.',
      'Después lo producimos en nuestras bordadoras. Para gorras usamos una bordadora especializada; para espaldas de chamarra, bordado en gran formato.'],
    feature: closeups('Puntadas, texturas y acabados', 'Acercamientos a trabajos reales: la orilla de un parche, el relleno de un logotipo, el hilo sobre la tela.',
      fig('pf-parches', 'Parches bordados con orilla gris', 'Parches', 'Relleno y orilla bordada') +
      fig('pf-focus-camisa', 'Logotipo bordado en camisa gris', 'Uniforme', 'Logotipo en dos colores') +
      fig('pf-parches-mano', 'Lote de parches bordados', 'Producción', 'Lote listo para entrega')),
    varH: 'Prendas, gorras y parches', varP: 'Cada superficie se borda distinto. Dinos la prenda, la cantidad y dónde va el logotipo.',
    variants: groups([
      ['Prendas', 'Logotipo bordado en pecho, manga o espalda.', ['Camisas y polos', 'Chamarras', 'Mandiles', 'Espaldas en gran formato']],
      ['Gorras', 'Frente y costados, en bordadora especializada para gorra.', ['Logotipo al frente', 'Detalles en costados']],
      ['Parches', 'Para coser o adherir en uniformes, gorras y mochilas.', ['Formas a la medida de tu diseño', 'Orilla bordada']],
      ['Digitalización de logotipos', 'Preparamos tu logo para que el bordado quede limpio y fiel.', null],
      ['Playeras DTF', 'Impresión a todo color en playeras y sudaderas, desde pocas piezas.', null],
    ]),
    appsH: 'Para quién bordamos', apps: [['Empresas', 'Uniformes para equipos de trabajo y atención al cliente.'], ['Restaurantes', 'Camisas, mandiles y gorras para cocina y servicio.'], ['Escuelas y equipos', 'Nombres, escudos y parches.'], ['Marcas', 'Gorras, parches y prendas para venta o promoción.']],
    pros: [['Digitalizamos tu logo', 'No necesitas un archivo especial para bordado.'], ['Tus prendas o las nuestras', 'Las dos opciones; te lo cotizamos como prefieras.'], ['Bordadora para gorras', 'Equipo especializado para frente y costados.'], ['Bordado y DTF', 'Si tu diseño tiene muchos colores, te proponemos DTF.']],
    relH: 'Bordados que hemos hecho', procP: 'Con tu logotipo, la prenda y la cantidad podemos cotizarte.',
    step1: 'Tu logotipo, el tipo de prenda, la cantidad y dónde va el bordado.',
    faq: [['¿Dónde bordan uniformes en Culiacán?', 'En Focus Print bordamos tu logotipo en uniformes, camisas, gorras y chamarras con bordado industrial en nuestro taller de Blvd. Emiliano Zapata 1195, Los Pinos, Culiacán. Cotiza por WhatsApp al 667 698 9710.'],
      ['¿Hacen parches bordados?', 'Sí. Hacemos parches bordados con tu logotipo para uniformes, gorras y equipos.'],
      ['¿Digitalizan (ponchan) mi logotipo para bordar?', 'Sí. Digitalizamos tu logotipo para bordado a partir de tu archivo o de una imagen clara.'],
      ['¿Qué necesito para cotizar?', 'Tu logotipo, el tipo de prenda, la cantidad y dónde va el bordado.'],
      ['¿Llevo mis prendas o ustedes las consiguen?', 'Las dos opciones; te lo cotizamos como prefieras.'],
      ['¿Hacen playeras estampadas?', 'Sí, con impresión DTF a todo color en playeras y sudaderas, desde pocas piezas.'],
      ['¿Cuánto tardan?', 'Depende de la cantidad; te confirmamos la fecha al cotizar.']],
    ctaH: '¿Uniformes nuevos <span>para tu equipo?</span>',
  });

  const laser = servicePage({
    key: 'laser', cats: ['laser'], serviceType: 'Corte y grabado láser y CNC', og: 'inicio',
    title: 'Corte y grabado láser en Culiacán: acrílico, MDF y madera | Focus Print',
    desc: 'Corte y grabado láser y CNC en Culiacán: acrílico, MDF y madera. Displays, portamenús, letras, reconocimientos, placas y regalos grabados. Cotiza por WhatsApp.',
    h1: 'Corte y grabado láser en Culiacán', h1html: 'Corte y grabado láser en <em>Culiacán</em>',
    lead: 'Cortamos y grabamos acrílico, MDF y madera en láser y CNC: displays, portamenús, letras para letreros, reconocimientos, placas y regalos corporativos. Desde una pieza hasta pedidos por volumen.',
    trust: [['Láser y CNC', 'Acrílico, MDF y madera'], ['Grabado', 'Nombres y logotipos']],
    hero: ['pf-termo'], heroAlt: ['Termo rojo con nombre grabado en láser dentro de la máquina'], heroCap: '<b>Termo personalizado</b>Grabado láser de un nombre',
    kick: 'Corte y grabado láser · CNC', introH: 'Piezas a la medida, cortadas aquí',
    intro: ['Con corte láser y CNC convertimos tu diseño en piezas exactas: un portamenú en acrílico, letras para un letrero, un display de mostrador o un reconocimiento.',
      'También grabamos nombres y logotipos para regalos personalizados y corporativos. Todo se hace en nuestro taller de Culiacán, junto con la impresión UV, los letreros y el bordado, así que puedes cotizar un proyecto completo en un solo lugar.'],
    feature: '',
    varH: 'Lo que cortamos y grabamos', varP: 'Si no sabes qué material elegir, dinos para qué es la pieza y te recomendamos.',
    variants: vg([
        ['Corte láser y CNC', 'De acrílico, MDF y madera, con la forma exacta de tu diseño.'],
        ['Grabado láser', 'Nombres, logotipos y textos sobre la pieza.'],
        ['Displays y exhibidores', 'Para mostrador y punto de venta, incluidos portamenús.'],
        ['Letras y piezas para letreros', 'Letras cortadas que se integran a fachadas y anuncios.'],
        ['Reconocimientos y placas', 'Para empresas, escuelas e instituciones.'],
        ['Regalos corporativos', 'Piezas grabadas con el logotipo de tu empresa.'],
      ]),
    appsH: 'Para qué se usan', apps: [['Restaurantes y comercios', 'Portamenús, displays de mostrador y señalización.'], ['Empresas e instituciones', 'Reconocimientos, placas y regalos corporativos.'], ['Marcas y eventos', 'Piezas publicitarias y regalos personalizados.']],
    pros: [['Hecho en nuestro taller', 'Cortamos y grabamos aquí, sin intermediarios.'], ['Una pieza o por volumen', 'Dinos cuántas piezas necesitas y te cotizamos.'], ['Proyecto completo', 'Lo combinamos con impresión UV, letreros o bordado.'], ['Te ayudamos con el archivo', 'Si tu diseño no está listo para cortar, lo preparamos contigo.']],
    relH: 'Trabajos de corte y grabado', procP: 'Con tu diseño, las medidas y la cantidad podemos cotizarte.',
    step1: 'Tu diseño o referencia, el material, las medidas y la cantidad.',
    faq: [['¿Dónde hacen corte y grabado láser en Culiacán?', 'En Focus Print, taller de producción gráfica en Blvd. Emiliano Zapata 1195, Los Pinos, Culiacán. Cortamos y grabamos acrílico, MDF y madera en láser y CNC; cotiza por WhatsApp al 667 698 9710.'],
      ['¿Qué materiales cortan?', 'Acrílico, MDF y madera, entre otros materiales. Dinos qué pieza necesitas y te confirmamos.'],
      ['¿Graban nombres o logotipos en regalos?', 'Sí. Grabamos nombres y logotipos para regalos personalizados y corporativos.'],
      ['¿Hacen pocas piezas?', 'Sí, desde una pieza hasta pedidos por volumen.'],
      ['¿Qué archivo necesito?', 'De preferencia vectorial (PDF, AI o CorelDRAW). Si no lo tienes, te ayudamos con el diseño.']],
    ctaH: '¿Tienes una pieza <span>que quieres cortar o grabar?</span>',
  });

  return [{ file: 'index.html', html: home }, stickers, letreros, rotulacion, uv, bordado, laser];
};
