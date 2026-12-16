// Gök Tengri — tamamen internetsiz çalışır
const C='gok-tengri-1.3.1';
const F=['./','index.html','astronomy.min.js','gok-veri.js','gok-fizik.js','manifest.webmanifest','icons/icon-32.png','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','/mul/mul-menu.js','/mul/manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('gok-tengri')&&x!==C).map(x=>caches.delete(x)))));self.clients.claim();});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const key=e.request.mode==='navigate'?'./':e.request;
  e.respondWith(caches.match(key,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp));}return res;})));
});
