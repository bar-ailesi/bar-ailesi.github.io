// Bar Yardımcı'dan açılan araçlarda en üste "Bar Yardımcı'ya dön" düğmesi koyar
(function(){
  try{if(sessionStorage.getItem('bar-yardimci-geri')!=='1')return;}catch(e){return;}
  function ekle(){
    if(document.getElementById('bar-yardimci-geri'))return;
    var a=document.createElement('a');a.id='bar-yardimci-geri';a.href='../yardimci/';a.textContent='← Bar Yardımcı';
    a.setAttribute('style','display:flex;align-items:center;justify-content:center;min-height:48px;background:#1d3550;color:#e9f4ff;font:700 18px system-ui,sans-serif;text-decoration:none;border-bottom:1px solid #2a4a6e');
    document.body.insertBefore(a,document.body.firstChild);
  }
  if(document.body)ekle();else document.addEventListener('DOMContentLoaded',ekle);
})();
