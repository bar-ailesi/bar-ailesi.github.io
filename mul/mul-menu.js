// MUL ortak menüsü: Gök Tengri, Yultuz ve Laboratuvarlar arasında geçiş + ortak ayarlar.
// Kullanım: <script src="/mul/mul-menu.js" data-bolum="gok|yultuz|lab|ana"></script>
// Menü düğmesi [data-mul-menu] öğesinin içine eklenir; yoksa sağ üst köşeye sabitlenir.
(function(){
  const betik=document.currentScript, bolum=(betik&&betik.dataset.bolum)||'';
  const oku=k=>{try{return localStorage.getItem(k);}catch(e){return null;}};
  const yaz=(k,v)=>{try{localStorage.setItem(k,v);}catch(e){}};
  const BOLUM=[
    ['gok','🔭','Gök Tengri','Göğe bak, yıldızları tanı','/gok/'],
    ['yultuz','📰','Yultuz','Bu hafta gökte ne var','/yultuz/'],
    ['lab','🧪','Laboratuvarlar','Yörüngeler, yıldızlar, gezegen avı','/mul/#yorunge']
  ];
  const LAB=[['yorunge','🪐 Yörüngeler'],['yildiz','⭐ Yıldızın yaşamı'],['mercek','🕳️ Işığı büken kütle'],['hubble','🌌 Genişleyen evren'],['avci','🔭 Gezegen avcısı']];

  const css=document.createElement('style');
  css.textContent=`
.mul-dug{font:600 15px/1 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#1a1300;background:#f2c14e;border:0;border-radius:999px;padding:0 14px;min-height:40px;display:inline-flex;align-items:center;gap:6px;cursor:pointer;letter-spacing:.5px;box-shadow:0 2px 10px #0006}
.mul-dug:focus-visible{outline:3px solid #fff;outline-offset:2px}
.mul-sabit{position:fixed;top:calc(10px + env(safe-area-inset-top));right:12px;z-index:60}
.mul-perde{position:fixed;inset:0;background:#0009;z-index:70;display:none}
.mul-perde.acik{display:block}
.mul-pano{position:absolute;top:calc(10px + env(safe-area-inset-top));right:10px;left:auto;width:min(360px,calc(100vw - 20px));max-height:calc(100vh - 20px);overflow:auto;background:#10142a;color:#e9ecf8;border:1px solid #2c3560;border-radius:18px;padding:14px;font:16px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;box-shadow:0 10px 40px #000a}
.mul-pano h2{margin:0 0 2px;font-size:20px;letter-spacing:.5px;display:flex;align-items:center;gap:8px}
.mul-pano h2 img{width:30px;height:30px;border-radius:50%}
.mul-pano .mul-alt{color:#99a2c4;font-size:13px;margin:0 0 12px}
.mul-pano a.mul-mb{display:flex;gap:12px;align-items:center;text-decoration:none;color:inherit;background:#161b38;border:1px solid #2c3560;border-radius:14px;padding:10px 12px;margin:0 0 8px;min-height:56px}
.mul-pano a.mul-mb[aria-current="page"]{border-color:#f2c14e}
.mul-pano a.mul-mb span.mul-i{font-size:26px}
.mul-pano a.mul-mb b{display:block}
.mul-pano a.mul-mb small{color:#99a2c4}
.mul-pano .mul-lablar{display:flex;flex-wrap:wrap;gap:6px;margin:-2px 0 10px 6px}
.mul-pano .mul-lablar a{font-size:13px;color:#cfd6ee;background:#0c1024;border:1px solid #2c3560;border-radius:999px;padding:5px 10px;text-decoration:none}
.mul-pano .mul-ayarlar{display:flex;gap:8px;margin-top:6px}
.mul-pano .mul-ayarlar button{flex:1;font:inherit;font-size:14px;color:#e9ecf8;background:#161b38;border:1px solid #2c3560;border-radius:12px;min-height:44px;cursor:pointer}
.mul-pano .mul-ayarlar button[aria-pressed="true"]{border-color:#f2c14e;color:#f2c14e}
.mul-pano .mul-kapat{position:absolute;top:10px;right:10px;font:inherit;color:#e9ecf8;background:transparent;border:1px solid #2c3560;border-radius:10px;width:40px;height:40px;cursor:pointer}
.mul-pano .mul-ev{display:block;text-align:center;color:#6fd3ff;font-size:14px;margin-top:10px}
body.kirmizi:not(.gok-sayfa){filter:grayscale(1) sepia(1) saturate(9) hue-rotate(-48deg) brightness(.85)}
`;
  document.head.appendChild(css);

  // Ortak ayarlar
  const gece=()=>oku('mul-gece')==='1', buyuk=()=>oku('mul-buyuk')==='1';
  function uygula(){
    if(bolum!=='gok')document.body.classList.toggle('kirmizi',gece());
    document.body.classList.toggle('buyuk',buyuk());
    document.querySelectorAll('[data-mul-ayar]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mulAyar==='gece'?gece():buyuk()));
  }

  const dug=document.createElement('button');
  dug.className='mul-dug';dug.type='button';dug.setAttribute('aria-haspopup','dialog');dug.setAttribute('aria-label','MUL menüsü: bölümler ve ayarlar');
  dug.innerHTML='☰ MUL';
  const yer=document.querySelector('[data-mul-menu]');
  if(yer)yer.appendChild(dug);else{dug.classList.add('mul-sabit');document.body.appendChild(dug);}

  const perde=document.createElement('div');perde.className='mul-perde';
  let h='<div class="mul-pano" role="dialog" aria-modal="true" aria-label="MUL menüsü"><button class="mul-kapat" aria-label="Kapat">✕</button>'+
    '<h2><img src="/mul/icons/icon-192.png" alt="">MUL</h2><p class="mul-alt">Bar\'ın gök evi · "mul" Sümercede yıldız</p>';
  BOLUM.forEach(b=>{h+='<a class="mul-mb" href="'+b[4]+'"'+(b[0]===bolum?' aria-current="page"':'')+'><span class="mul-i" aria-hidden="true">'+b[1]+'</span><span><b>'+b[2]+'</b><small>'+b[3]+'</small></span></a>';
    if(b[0]==='lab')h+='<div class="mul-lablar">'+LAB.map(l=>'<a href="/mul/#'+l[0]+'">'+l[1]+'</a>').join('')+'</div>';});
  h+='<div class="mul-ayarlar"><button data-mul-ayar="gece" aria-pressed="false">🔴 Gece modu</button><button data-mul-ayar="buyuk" aria-pressed="false">🔠 Büyük yazı</button></div>';
  h+='<a class="mul-ev" href="/mul/">MUL ana ekranı</a></div>';
  perde.innerHTML=h;document.body.appendChild(perde);

  const ac=()=>{perde.classList.add('acik');perde.querySelector('.mul-kapat').focus();};
  const kapa=()=>{perde.classList.remove('acik');dug.focus();};
  dug.onclick=ac;
  perde.addEventListener('click',e=>{if(e.target===perde||e.target.classList.contains('mul-kapat'))kapa();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&perde.classList.contains('acik'))kapa();});
  // Laboratuvar bağlantıları aynı sayfadaysa sekmeyi değiştir
  perde.querySelectorAll('a[href^="/mul/#"]').forEach(a=>a.addEventListener('click',e=>{if(location.pathname.replace(/index\.html$/,'')==='/mul/'){e.preventDefault();location.hash=a.getAttribute('href').split('#')[1];kapa();}}));
  perde.querySelectorAll('[data-mul-ayar]').forEach(b=>b.onclick=()=>{
    if(b.dataset.mulAyar==='gece'){
      if(bolum==='gok'&&document.getElementById('kirmiziBtn')){document.getElementById('kirmiziBtn').click();}
      else yaz('mul-gece',gece()?'0':'1');
    }else yaz('mul-buyuk',buyuk()?'0':'1');
    uygula();
  });
  uygula();
  window.mulAyarUygula=uygula;

  // Tek uygulama: üç bölümün de çevrimdışı önbelleğini kur
  try{if('serviceWorker' in navigator&&location.protocol==='https:')['/mul/sw.js','/gok/sw.js','/yultuz/sw.js'].forEach(u=>navigator.serviceWorker.register(u).catch(()=>{}));}catch(e){}
})();
