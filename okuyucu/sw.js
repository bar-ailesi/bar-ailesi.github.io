// Okuyucu — uygulama ve okuyucu dosyalarını saklar, internetsiz açılır; Paylaş menüsünden gelen fotoğrafı alır
const C='okuyucu-1.0.0';
const F=['./','index.html','manifest.webmanifest','icons/icon-32.png','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=='okuyucu-paylasim').map(x=>caches.delete(x)))));self.clients.claim();});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(u.origin!==location.origin)return;
  if(e.request.method==='POST'&&u.pathname.endsWith('/paylas')){
    e.respondWith((async()=>{
      try{const fd=await e.request.formData(),f=fd.get('resim');if(f&&f.size){const c=await caches.open('okuyucu-paylasim');await c.put('resim',new Response(f));}}catch(err){}
      return Response.redirect('./?paylasim=1',303);
    })());
    return;
  }
  if(e.request.method!=='GET')return;
  if(e.request.mode==='navigate'){e.respondWith(caches.match('./').then(r=>r||fetch(e.request)));return;}
  // Okuyucu dosyaları (Körüg ile ortak) ilk kullanımda indirilip saklanır
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{
    if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp));}return res;})));
});
