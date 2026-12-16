// Bitig — internetsiz çalışır. Kulkak'ın cihaz içi çeviri dosyaları da önbelleğe alınır.
const C='bitig-1.1.1';
const F=['./','index.html','manifest.webmanifest','icons/icon-192.png','../yardimci/geri.js?v=2','../kulkak/ses-isci.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bitig')&&x!==C).map(x=>caches.delete(x)))));self.clients.claim();});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const key=e.request.mode==='navigate'?'./':e.request;
  // Uygulama dosyaları: önce ağ (güncel kalsın), olmazsa önbellek. Büyük çeviri kütüphanesi: önce önbellek.
  const vendor=/\/kulkak\/vendor\//.test(e.request.url);
  if(vendor){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp));}return res;})));return;}
  e.respondWith(fetch(e.request).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(key,cp));}return res;}).catch(()=>caches.match(key,{ignoreSearch:true})));
});
