// Körüg — internetsiz çalışma
const C='korug-1.0.0';
const F=["./", "index.html", "style.css", "engine.js", "app.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "icons/icon-32.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim();});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.origin!==location.origin)return;
  // Paylaş ile gelen ?text=... isteklerinde de ana sayfayı ver
  const key=(e.request.mode==='navigate')?'./':e.request;
  e.respondWith(caches.match(key,{ignoreSearch:true}).then(r=>r||fetch(e.request)));
});
