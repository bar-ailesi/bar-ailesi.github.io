// Körüg — internetsiz çalışma + Paylaş menüsü
const C='korug-2.0.1';
const F=["./", "index.html", "style.css", "engine.js", "app.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "icons/icon-32.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=='korug-paylasim').map(x=>caches.delete(x)))));self.clients.claim();});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(u.origin!==location.origin)return;
  // Paylaş menüsünden gelen yazı / ekran görüntüsü
  if(e.request.method==='POST'&&u.pathname.endsWith('/paylas')){
    e.respondWith((async()=>{
      try{
        const fd=await e.request.formData(), c=await caches.open('korug-paylasim');
        await c.put('paylasim.json',new Response(JSON.stringify({title:fd.get('title')||'',text:fd.get('text')||'',url:fd.get('url')||''})));
        const f=fd.get('resim'); if(f&&f.size) await c.put('paylasim-resim',new Response(f));
      }catch(err){}
      return Response.redirect('./?paylasim=1',303);
    })());
    return;
  }
  if(e.request.method!=='GET')return;
  if(e.request.mode==='navigate'){e.respondWith(caches.match('./').then(r=>r||fetch(e.request)));return;}
  // Önce önbellek; yoksa indir ve sakla (okuyucu dosyaları ilk kullanımda saklanır)
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{
    if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp));}return res;})));
});
