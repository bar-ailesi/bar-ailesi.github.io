// Yultuz — internetsiz çalışır; bülten telefonda hesaplanır
const C='yultuz-1.2.3';
const F=['./','index.html','manifest.webmanifest','icons/icon-192.png','../gok/astronomy.min.js','../yardimci/geri.js?v=2','/mul/mul-menu.js','/mul/manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('yultuz')&&x!==C).map(x=>caches.delete(x)))));self.clients.claim();});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const key=e.request.mode==='navigate'?'./':e.request;
  e.respondWith(fetch(e.request).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(key,cp));}return res;}).catch(()=>caches.match(key,{ignoreSearch:true})));
});
