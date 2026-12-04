/* Focus Print · menú, portafolio y medición de clics. Sin dependencias. */
(function(){
var d=document,PAGE=d.body.getAttribute('data-page')||'inicio';

/* ---- medición: envía eventos a dataLayer (GTM) y gtag (GA4) solo si existen ---- */
function track(name,params){
 params=params||{};params.pagina=PAGE;
 window.dataLayer=window.dataLayer||[];window.dataLayer.push(Object.assign({event:name},params));
 if(typeof window.gtag==='function')window.gtag('event',name,params);
}
window.fpTrack=track;
if(PAGE!=='inicio')track('service_view',{servicio:PAGE});
d.addEventListener('click',function(e){
 var a=e.target.closest&&e.target.closest('a');if(!a)return;
 var h=a.getAttribute('href')||'';
 if(h.indexOf('wa.me/')>-1)track('whatsapp_click',{servicio:a.getAttribute('data-srv')||'general',ubicacion:a.getAttribute('data-loc')||''});
 else if(h.indexOf('tel:')===0)track('phone_click',{numero:h.slice(4),ubicacion:a.getAttribute('data-loc')||''});
 else if(a.hasAttribute('data-dir'))track('directions_click',{ubicacion:a.getAttribute('data-loc')||''});
 else if(/-culiacan$/.test(h))track('service_link_click',{destino:h.replace('/',''),ubicacion:a.getAttribute('data-loc')||''});
});

/* ---- menú de servicios (escritorio) ---- */
var dd=d.querySelector('.dd>button'),panel=dd&&d.getElementById(dd.getAttribute('aria-controls'));
function closeDD(f){if(!dd)return;dd.setAttribute('aria-expanded','false');panel.hidden=true;if(f)dd.focus()}
if(dd){
 dd.addEventListener('click',function(){var o=dd.getAttribute('aria-expanded')==='true';dd.setAttribute('aria-expanded',String(!o));panel.hidden=o});
 d.addEventListener('click',function(e){if(!e.target.closest('.dd'))closeDD()});
 d.addEventListener('keydown',function(e){if(e.key==='Escape'&&dd.getAttribute('aria-expanded')==='true')closeDD(true)});
 panel.addEventListener('focusout',function(e){if(!e.relatedTarget||!e.relatedTarget.closest('.dd'))closeDD()});
}

/* ---- menú móvil ---- */
var mb=d.querySelector('.menu-btn'),mp=mb&&d.getElementById(mb.getAttribute('aria-controls'));
function setM(o){mb.setAttribute('aria-expanded',String(o));mb.querySelector('span').textContent=o?'Cerrar':'Menú';mp.hidden=!o;d.body.style.overflow=o?'hidden':''}
if(mb){
 mb.addEventListener('click',function(){var o=mb.getAttribute('aria-expanded')!=='true';setM(o);if(o){var f=mp.querySelector('a');f&&f.focus()}});
 mp.addEventListener('click',function(e){if(e.target.closest('a'))setM(false)});
 d.addEventListener('keydown',function(e){if(e.key==='Escape'&&mb.getAttribute('aria-expanded')==='true'){setM(false);mb.focus()}});
 window.matchMedia('(min-width:901px)').addEventListener('change',function(m){if(m.matches)setM(false)});
}

/* ---- botón flotante: se oculta mientras se ve el botón principal del hero ---- */
var fab=d.querySelector('.fab'),heroCta=d.querySelector('[data-hero-cta]');
if(fab&&heroCta&&'IntersectionObserver' in window){
 new IntersectionObserver(function(en){fab.classList.toggle('off',en[0].isIntersecting)}).observe(heroCta);
}

/* ---- portafolio: filtros, "ver todos" y vista ampliada ---- */
var grid=d.querySelector('[data-pf]');
if(grid){
 var items=[].slice.call(grid.children),btns=[].slice.call(d.querySelectorAll('[data-filter]')),more=d.querySelector('[data-pf-more]'),
     limit=+grid.getAttribute('data-limit')||0,expanded=!limit,current='todos';
 function apply(){
  var n=0;items.forEach(function(li){var ok=current==='todos'||(' '+li.getAttribute('data-cats')+' ').indexOf(' '+current+' ')>-1;
   var show=ok&&(expanded||current!=='todos'||n<limit);if(ok)n++;li.hidden=!show});
  if(more)more.hidden=expanded||current!=='todos';
 }
 btns.forEach(function(b){b.addEventListener('click',function(){current=b.getAttribute('data-filter');
  btns.forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});apply();track('portfolio_filter',{categoria:current})})});
 if(more)more.querySelector('button').addEventListener('click',function(){expanded=true;apply();track('portfolio_more',{});
  var nx=items.filter(function(li){return !li.hidden})[limit];nx&&nx.querySelector('button').focus()});
 apply();

 var dlg=d.getElementById('lb');
 if(dlg&&typeof dlg.showModal==='function'){
  var idx=0,opener=null;
  function visible(){return items.filter(function(li){return !li.hidden})}
  function show(li){
   var b=li.querySelector('button'),D=b.dataset;idx=visible().indexOf(li);
   var pic=dlg.querySelector('picture');pic.innerHTML=li.querySelector('template').innerHTML;
   dlg.querySelector('h3').textContent=D.client;
   var dl=dlg.querySelector('dl');dl.innerHTML='';
   [['Trabajo',D.type],['Técnica',D.tech],['Materiales',D.mat],['Dónde',D.place]].forEach(function(r){if(!r[1])return;
    var dt=d.createElement('dt'),dd2=d.createElement('dd');dt.textContent=r[0];dd2.textContent=r[1];dl.appendChild(dt);dl.appendChild(dd2)});
   dlg.querySelector('.desc').textContent=D.desc||'';
   var wa=dlg.querySelector('[data-lb-wa]');wa.href=D.wa;wa.setAttribute('data-srv',D.srv||'general');
   var sv=dlg.querySelector('[data-lb-svc]');if(D.url){sv.hidden=false;sv.href=D.url;sv.textContent='Ver '+D.svcname}else sv.hidden=true;
   track('portfolio_open',{trabajo:D.id});
  }
  grid.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;opener=b;show(b.closest('li'));dlg.showModal()});
  dlg.querySelector('.x').addEventListener('click',function(){dlg.close()});
  dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});
  dlg.addEventListener('close',function(){opener&&opener.focus()});
  function step(k){var v=visible();idx=(idx+k+v.length)%v.length;show(v[idx])}
  dlg.querySelector('[data-prev]').addEventListener('click',function(){step(-1)});
  dlg.querySelector('[data-next]').addEventListener('click',function(){step(1)});
  dlg.addEventListener('keydown',function(e){if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
 }
}
var y=d.getElementById('y');if(y)y.textContent=new Date().getFullYear();
})();
