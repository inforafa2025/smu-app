/* Guarda só a casca (página e ícones). O sistema em si sempre vem do Google. */
const PREFIXO='smu-app-prod-',CACHE=PREFIXO+'1.0.0';
const ARQ=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARQ)).then(()=>self.skipWaiting()));});
// Apaga só os caches antigos desta casca: as outras ficam no mesmo endereço.
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIXO)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(CACHE).then(x=>x.put(e.request.url.split('?')[0],c)));}return r;}).catch(()=>caches.open(CACHE).then(x=>x.match(e.request,{ignoreSearch:true}).then(r=>r||x.match('./index.html')))));
});
