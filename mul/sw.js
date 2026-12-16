// MUL — tamamen internetsiz çalışır
const C='mul-1.3.0';
const F=['./','index.html','manifest.webmanifest','icons/icon-32.png','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','mul-menu.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mul')&&x!==C&&x!=='mul-tess').map(x=>caches.delete(x)))));self.clients.claim();});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET')return;
  // NASA TESS verisi: bir kez indir, sonra internetsiz kullan
  if(u.host==='archive.stsci.edu'){e.respondWith(caches.open('mul-tess').then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(res.ok)c.put(e.request,res.clone());return res;}))));return;}
  if(u.origin!==location.origin)return;
  const key=e.request.mode==='navigate'?'./':e.request;
  e.respondWith(caches.match(key,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp));}return res;})));
});
