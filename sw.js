/* LASER 3 · offline somente para os arquivos estáticos conhecidos da aplicação. */
const VERSAO = "laser-v3.0.0";
const ARQUIVOS = ['index.html','manifest.webmanifest','css/app.css','css/premium.css','js/data.js','js/logic.js','js/figures.js','js/fx.js','js/app.js','icons/icon.svg','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/pulse.svg','icons/contour.svg'];
const base = self.registration.scope;
const known = new Set(ARQUIVOS.map(p=>new URL(p,base).href));
self.addEventListener("install",e=>e.waitUntil(caches.open(VERSAO).then(c=>c.addAll(ARQUIVOS))));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('laser-v')&&k!==VERSAO).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("message",e=>{if(e.data==="skipWaiting")self.skipWaiting()});
self.addEventListener("fetch",e=>{
 const req=e.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==location.origin)return;
 url.search='';url.hash='';
 const key=url.href===base?new URL('index.html',base).href:url.href;
 if(!known.has(key))return;
 e.respondWith(caches.open(VERSAO).then(async c=>(await c.match(key))||fetch(req)));
});
