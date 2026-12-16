// Bar Yardımcı — internetsiz açılır, bildirime dokununca uygulamayı açar
const C='bar-yardimci-2.0.1';
const F=['./','index.html','paylas.html','geri.js','manifest.webmanifest','icons/icon-32.png','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bar-yardimci')&&x!==C).map(x=>caches.delete(x)))));self.clients.claim();});
// Tek paylaşım girişi: "Paylaş → Bar Yardımcı". Gelen şey doğru aracın kutusuna konur, sonra seçim ekranı açılır.
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method==='POST'&&u.pathname==='/yardimci/paylas'){
    e.respondWith((async()=>{
      let tur='yazi';
      try{
        const fd=await e.request.formData();
        const meta={title:fd.get('title')||'',text:fd.get('text')||'',url:fd.get('url')||''};
        const f=fd.get('dosya');
        if(f&&f.size){
          const t=(f.type||'').toLowerCase(),ad=(f.name||'').toLowerCase();
          if(t.startsWith('image/')||/\.(jpe?g|png|webp|heic|gif)$/.test(ad)){
            tur='resim';
            const o=await caches.open('okuyucu-paylasim');await o.put('/okuyucu/resim',new Response(f));
            const k=await caches.open('korug-paylasim');await k.put('/korug/paylasim.json',new Response(JSON.stringify(meta)));await k.put('/korug/paylasim-resim',new Response(f));
          }else{
            tur='ses';
            const c=await caches.open('kulkak-paylasim');await c.put('/kulkak/ses',new Response(f));await c.put('/kulkak/ses-ad',new Response(f.name||'Paylaşılan ses kaydı'));
          }
        }else{
          const k=await caches.open('korug-paylasim');await k.put('/korug/paylasim.json',new Response(JSON.stringify(meta)));
        }
      }catch(err){}
      return Response.redirect('/yardimci/paylas.html?tur='+tur,303);
    })());
    return;
  }
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const key=e.request.mode==='navigate'?'./':e.request;
  e.respondWith(caches.match(key,{ignoreSearch:true}).then(r=>r||fetch(e.request)));
});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(l=>{for(const c of l){if(c.url.includes('/yardimci/'))return c.focus();}return clients.openWindow('./#ilac');}));});
