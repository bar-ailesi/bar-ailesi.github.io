(function(){
var EX=[
 ['Kargo','PTT: Gönderiniz adres bilgisi eksik olduğu için teslim edilemedi. 24 saat içinde güncellemek için: ptt-kargo-takip.xyz/tr'],
 ['Banka','Garanti BBVA: Hesabınız güvenlik nedeniyle bloke edilmiştir. Kart bilgilerinizi doğrulayın bit.ly/3xYz'],
 ['e-Devlet','T.C. e-Devlet: Adınıza 2.450 TL vergi iadesi tanımlanmıştır. İade için hemen tıklayın: https://turkiye-gov-iade.online'],
 ['"Numaram değişti"','Anne bu benim yeni numaram, telefonum bozuldu. Acil para lazım şu hesaba 5000 atar mısın, IBAN atıyorum'],
 ['WhatsApp kodu','Selam yanlışlıkla sana 6 haneli kod gitti, bana gönderir misin?'],
 ['Sahte savcı','Ben İstanbul Cumhuriyet Savcısı. Adınız terör soruşturmasında geçmektedir. Kimseye söylemeyin, paranızı güvenli hesaba aktarmanız gerekiyor.'],
 ['İş ilanı','Evden çalış, günlük 3000 TL kazan! Sadece beğeni yap, görev başına ödeme. Detay için +44 7700 900123'],
 ['Gerçek kod','Akbank: 482913 doğrulama kodunuzdur. Bu kodu kimseyle paylaşmayınız.']
];
var $=function(id){return document.getElementById(id)};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var chips=$('chips');
EX.forEach(function(e){var b=document.createElement('button');b.className='chip';b.textContent=e[0];b.onclick=function(){$('msg').value=e[1];run();};chips.appendChild(b);});
var LBL={yuksek:['Büyük ihtimalle SAHTE','Bu mesajda dolandırıcılık işaretleri çok güçlü.'],
         orta:['Şüpheli — dikkat et','Bazı tuzak işaretleri var. Resmi kanaldan kontrol etmeden işlem yapma.'],
         dusuk:['Belirgin tuzak işareti yok','Yine de emin değilsen resmi kanaldan kontrol et.']};
function run(){
  var t=$('msg').value, r=Korug.analyze(t), o=$('res');
  if(r.level==='bos'){o.innerHTML='<div class="card"><small>Önce bir mesaj yapıştır.</small></div>';return;}
  var L=LBL[r.level], h='';
  h+='<div class="verdict '+r.level+'"><div class="vt"><b>'+L[0]+'</b><span class="pct">Risk: '+r.score+'/100</span></div>'+
     '<div style="margin-top:4px">'+L[1]+'</div><div class="meter"><i style="width:'+Math.max(4,r.score)+'%"></i></div></div>';
  if(r.safeHints.length){h+='<h2>İyi işaret</h2>';r.safeHints.forEach(function(s){h+='<div class="card">'+esc(s)+'</div>';});}
  if(r.hits.length||r.combos.length){
    h+='<h2>Neden şüpheli?</h2>';
    r.hits.forEach(function(x){h+='<div class="card"><b>'+esc(x.title)+'</b><small>'+esc(x.why)+'</small><div class="tags">'+
      x.matches.map(function(m){return '<span class="tag">'+esc(m)+'</span>';}).join('')+'</div></div>';});
    r.combos.forEach(function(c){h+='<div class="card"><b>Tehlikeli birleşim</b><small>'+esc(c)+'</small></div>';});
  }
  if(r.links.length){
    h+='<h2>Mesajdaki linkler</h2>';
    r.links.forEach(function(l){h+='<div class="card"><span class="host'+(l.official?' ok':'')+'">'+esc(l.host)+'</span>'+
      '<small>'+l.reasons.map(esc).join(' · ')+'</small></div>';});
  }
  if(r.advice.length){h+='<h2>Ne yapmalı?</h2><div class="card"><ol>'+r.advice.map(function(a){return '<li>'+esc(a)+'</li>';}).join('')+'</ol></div>';}
  o.innerHTML=h;
  o.scrollIntoView({behavior:'smooth',block:'start'});
}
$('go').onclick=run;
// Paylaş menüsünden ya da sağ tık menüsünden gelen metin
try{
  var q=new URLSearchParams(location.search), parts=[];
  ['title','text','url'].forEach(function(k){var v=q.get(k);if(v&&parts.indexOf(v)===-1)parts.push(v);});
  if(parts.length){$('msg').value=parts.join('\n');run();history.replaceState(null,'',location.pathname);}
}catch(e){}
// Telefona kurulum + internetsiz çalışma (yalnız kendi sitesinde)
try{
  if('serviceWorker' in navigator && location.protocol==='https:' && !/claude|claudeusercontent/.test(location.host)){
    navigator.serviceWorker.register('sw.js').catch(function(){});
  }
}catch(e){}
var deferred=null;
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferred=e;var b=$('install');if(b)b.hidden=false;});
if($('install'))$('install').onclick=function(){if(deferred){deferred.prompt();deferred=null;$('install').hidden=true;}};
$('clear').onclick=function(){$('msg').value='';$('res').innerHTML='';$('msg').focus();};
$('paste').onclick=function(){
  try{navigator.clipboard.readText().then(function(x){$('msg').value=x;run();}).catch(function(){$('msg').focus();});}
  catch(e){$('msg').focus();}
};
})();
