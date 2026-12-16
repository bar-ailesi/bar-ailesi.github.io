// Bar Yardımcı ortak şeridi.
// Yardımcı'nın araçlarında (Okuyucu, Kulkak, Körüg, Bitig) her zaman en üstte durur:
// "← Bar Yardımcı" ve tüm araçların olduğu "☰ Araçlar" menüsü, ortak "Büyük yazı" ayarı.
// Başka sayfalarda (ör. MUL) yalnızca Bar Yardımcı'dan açıldıysa "← Bar Yardımcı" düğmesi çıkar.
(function(){
  var yol=location.pathname;
  var arac=/^\/(okuyucu|kulkak|korug|bitig)\//.test(yol);
  var geldi=false;try{geldi=sessionStorage.getItem('bar-yardimci-geri')==='1';}catch(e){}
  if(!arac&&!geldi)return;
  function oku(k){try{return localStorage.getItem(k);}catch(e){return null;}}
  function yaz(k,v){try{localStorage.setItem(k,v);}catch(e){}}
  var ARAC=[
    ['/yardimci/','🏠','Ana ekran'],
    ['/okuyucu/','📖','Okuyucu'],
    ['/okuyucu/#buyutec','🔍','Büyüteç'],
    ['/kulkak/','👂','Altyazı'],
    ['/kulkak/ses.html','🎧','Sesli mesaj'],
    ['/korug/','🛡️','Sahte mi?'],
    ['/bitig/','📔','Anı defteri'],
    ['/yardimci/#ilac','💊','İlaçlarım'],
    ['/yardimci/#rehber','📞','Ara'],
    ['/yardimci/#acil','🚑','Acil durum']
  ];
  function buyukUygula(){if(arac)document.documentElement.style.zoom=oku('yardimci-buyuk')==='1'?'1.2':'';}
  buyukUygula();
  function ekle(){
    if(document.getElementById('bar-yardimci-geri'))return;
    var st=document.createElement('style');
    st.textContent='#bar-yardimci-geri{display:flex;align-items:stretch;min-height:50px;background:#1d3550;border-bottom:1px solid #2a4a6e;font:700 18px system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;position:relative;z-index:50}'+
      '#bar-yardimci-geri a,#bar-yardimci-geri button{color:#e9f4ff;text-decoration:none;background:none;border:0;font:inherit;display:flex;align-items:center;justify-content:center;padding:0 14px;cursor:pointer;min-height:50px}'+
      '#bar-yardimci-geri a{flex:1;justify-content:flex-start}'+
      '#bar-yardimci-geri button{border-left:1px solid #2a4a6e}'+
      '#bar-yardimci-geri a:focus-visible,#bar-yardimci-geri button:focus-visible{outline:3px solid #7cc4ff;outline-offset:-3px}'+
      '#bym-perde{position:fixed;inset:0;background:#000a;z-index:1000;display:none;align-items:flex-end;justify-content:center}'+
      '#bym-perde.acik{display:flex}'+
      '#bym-pano{background:#171b22;color:#f4f6f9;width:min(560px,100%);border-radius:22px 22px 0 0;padding:16px 14px calc(18px + env(safe-area-inset-bottom));font:18px/1.4 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;max-height:90vh;overflow:auto}'+
      '#bym-pano h2{margin:0 0 10px;font-size:20px;display:flex;justify-content:space-between;align-items:center}'+
      '#bym-pano h2 button{background:#0e1116;color:#f4f6f9;border:1px solid #2a313c;border-radius:12px;width:46px;height:46px;font:inherit;cursor:pointer}'+
      '#bym-izgara{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px}'+
      '#bym-izgara a{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-height:96px;background:#0e1116;border:1px solid #2a313c;border-radius:16px;color:#f4f6f9;text-decoration:none;font-weight:700;text-align:center}'+
      '#bym-izgara a span{font-size:32px}'+
      '#bym-izgara a[aria-current=page]{border-color:#7cc4ff}'+
      '#bym-buyuk{width:100%;margin-top:12px;min-height:56px;background:#0e1116;color:#f4f6f9;border:1px solid #2a313c;border-radius:16px;font:700 18px system-ui,sans-serif;cursor:pointer}'+
      '#bym-buyuk[aria-pressed=true]{border-color:#7cc4ff;color:#7cc4ff}'+
      '#bym-pano a:focus-visible,#bym-pano button:focus-visible{outline:3px solid #7cc4ff;outline-offset:2px}';
    document.head.appendChild(st);
    var bar=document.createElement('div');bar.id='bar-yardimci-geri';
    bar.innerHTML='<a href="/yardimci/">← Bar Yardımcı</a>'+(arac?'<button type="button" aria-haspopup="dialog">☰ Araçlar</button>':'');
    document.body.insertBefore(bar,document.body.firstChild);
    if(!arac)return;
    var burada=location.pathname+location.hash;
    var perde=document.createElement('div');perde.id='bym-perde';
    perde.innerHTML='<div id="bym-pano" role="dialog" aria-modal="true" aria-label="Bar Yardımcı araçları"><h2>Bar Yardımcı <button type="button" aria-label="Kapat">✕</button></h2><div id="bym-izgara">'+
      ARAC.map(function(a){var su=(a[0]===burada)||(a[0]===location.pathname&&!location.hash&&a[0].indexOf('#')<0);return '<a href="'+a[0]+'"'+(su?' aria-current="page"':'')+'><span aria-hidden="true">'+a[1]+'</span>'+a[2]+'</a>';}).join('')+
      '</div><button type="button" id="bym-buyuk" aria-pressed="false">🔠 Büyük yazı</button></div>';
    document.body.appendChild(perde);
    var ac=bar.querySelector('button'),kapat=perde.querySelector('h2 button'),buyuk=perde.querySelector('#bym-buyuk');
    function guncelle(){buyuk.setAttribute('aria-pressed',oku('yardimci-buyuk')==='1');}
    guncelle();
    ac.onclick=function(){perde.classList.add('acik');kapat.focus();};
    function kapa(){perde.classList.remove('acik');ac.focus();}
    kapat.onclick=kapa;
    perde.addEventListener('click',function(e){if(e.target===perde)kapa();});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&perde.classList.contains('acik'))kapa();});
    buyuk.onclick=function(){yaz('yardimci-buyuk',oku('yardimci-buyuk')==='1'?'0':'1');buyukUygula();guncelle();};
    // Aynı sayfada başka bölüme (#buyutec) geçişte sayfayı yenile
    perde.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){var h=a.getAttribute('href');if(h.split('#')[0]===location.pathname&&h.indexOf('#')>=0){setTimeout(function(){location.reload();},30);}});});
  }
  if(document.body)ekle();else document.addEventListener('DOMContentLoaded',ekle);
})();
