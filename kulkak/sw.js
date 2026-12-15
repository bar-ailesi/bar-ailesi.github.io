// Kulkak — uygulama dosyalarını saklar, internet yokken de açılır; Paylaş menüsünden gelen sesli mesajı alır
const C='kulkak-1.1.0';
const F=['./','index.html','ses.html','ses-isci.js','manifest.webmanifest','icons/icon-32.png','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=='kulkak-paylasim').map(x=>caches.delete(x)))));self.clients.claim();});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(u.origin!==location.origin)return;
  if(e.request.method==='POST'&&u.pathname.endsWith('/paylas')){
    e.respondWith((async()=>{
      try{
        const fd=await e.request.formData(),c=await caches.open('kulkak-paylasim');
        const f=fd.get('ses');
        if(f&&f.size){await c.put('ses',new Response(f));await c.put('ses-ad',new Response(f.name||'Paylaşılan ses kaydı'));}
      }catch(err){}
      return Response.redirect('./ses.html?paylasim=1',303);
    })());
    return;
  }
  if(e.request.method!=='GET')return;
  if(e.request.mode==='navigate'){
    const k=u.pathname.endsWith('/ses.html')?'ses.html':'./';
    e.respondWith(caches.match(k).then(r=>r||fetch(e.request)));return;
  }
  // Önce önbellek; yoksa indir ve sakla (çeviri motoru dosyaları ilk kullanımda saklanır)
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{
    if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp));}return res;})));
});
