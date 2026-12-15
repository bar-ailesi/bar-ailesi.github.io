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
EX.forEach(function(e){var b=document.createElement('button');b.className='chip';b.textContent=e[0];b.onclick=function(){$('msg').value=e[1];$('ocr').hidden=true;run();};chips.appendChild(b);});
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
  h+='<div class="sonra"><button class="ghost" id="sesli">🔊 Sesli oku</button>'+
     (r.level!=='dusuk'?'<button class="uyar" id="aile">👨‍👩‍👧 Aileme uyar kartı</button>':'')+'</div>';
  o.innerHTML=h;
  $('kart').innerHTML='';
  last={r:r,t:t};
  $('sesli').onclick=function(){sesliOku(r);};
  if($('aile'))$('aile').onclick=function(){aileKarti(r,t);};
  o.scrollIntoView({behavior:'smooth',block:'start'});
}
var last=null;

// ---- Sesli okuma ----
function sesliOku(r){
  if(!('speechSynthesis' in window)){alertNot('Bu tarayıcı sesli okumayı desteklemiyor.');return;}
  var L=LBL[r.level], parts=[L[0]+'.'];
  r.hits.slice(0,2).forEach(function(x){parts.push(x.title+'.');});
  r.safeHints.slice(0,1).forEach(function(x){parts.push(x);});
  r.advice.slice(0,2).forEach(function(a){parts.push(a);});
  var txt=parts.join(' ').replace(/\(usom\.gov\.tr\)/i,'');
  try{
    speechSynthesis.cancel();
    var u=new SpeechSynthesisUtterance(txt); u.lang='tr-TR'; u.rate=.95;
    var v=(speechSynthesis.getVoices()||[]).filter(function(x){return /^tr/i.test(x.lang);})[0];
    if(v)u.voice=v;
    speechSynthesis.speak(u);
  }catch(e){alertNot('Sesli okuma başlatılamadı.');}
}
function alertNot(m){var k=$('kart');k.innerHTML='<div class="card"><small>'+esc(m)+'</small></div>';}

// ---- Aileme uyar kartı ----
function wrap(ctx,text,maxW){
  var words=String(text).split(/\s+/),lines=[],cur='';
  words.forEach(function(w){var t=cur?cur+' '+w:w;if(ctx.measureText(t).width>maxW&&cur){lines.push(cur);cur=w;}else cur=t;});
  if(cur)lines.push(cur);return lines;
}
function aileKarti(r,t){
  var W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d');
  var F='system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';
  x.fillStyle='#0e1116';x.fillRect(0,0,W,H);
  var red=r.level==='yuksek';
  x.fillStyle=red?'#e5484d':'#f5a623';x.fillRect(0,0,W,250);
  x.fillStyle='#fff';x.font='800 86px '+F;x.fillText(red?'DİKKAT: SAHTE MESAJ':'DİKKAT: ŞÜPHELİ',60,135);
  x.font='500 40px '+F;x.fillText(red?'Bu mesaj büyük ihtimalle dolandırıcılık.':'Bu mesajda dolandırıcılık işaretleri var.',60,205);
  var y=320;
  x.fillStyle='#9aa3b2';x.font='600 34px '+F;x.fillText('Gelen mesaj:',60,y);y+=24;
  var msg=t.replace(/\s+/g,' ').trim();if(msg.length>230)msg=msg.slice(0,227)+'…';
  x.font='400 38px '+F;var ml=wrap(x,'“'+msg+'”',W-160).slice(0,6);
  x.fillStyle='#171b22';x.fillRect(60,y,W-120,ml.length*52+50);
  x.fillStyle='#e9ecf1';ml.forEach(function(l,i){x.fillText(l,90,y+62+i*52);});
  y+=ml.length*52+110;
  x.fillStyle='#9aa3b2';x.font='600 34px '+F;x.fillText('Neden?',60,y);y+=58;
  x.font='500 40px '+F;x.fillStyle='#ffd6d6';
  r.hits.slice(0,3).forEach(function(h){wrap(x,'• '+h.title,W-140).slice(0,2).forEach(function(l){x.fillText(l,70,y);y+=52;});});
  if(r.links[0]){wrap(x,'• Link: '+r.links[0].host,W-140).slice(0,2).forEach(function(l){x.fillText(l,70,y);y+=52;});}
  y+=30;
  x.fillStyle='#9aa3b2';x.font='600 34px '+F;x.fillText('Ne yapmalı?',60,y);y+=58;
  x.fillStyle='#e9ecf1';x.font='700 42px '+F;
  ['Linke tıklamayın.','Şifre, kart bilgisi ya da gelen kodu kimseye vermeyin.','Emin değilseniz kurumu kendi bildiğiniz numaradan arayın.']
   .forEach(function(a){wrap(x,'✓ '+a,W-140).forEach(function(l){if(y<H-170){x.fillText(l,70,y);y+=56;}});});
  x.fillStyle='#171b22';x.fillRect(0,H-120,W,120);
  x.fillStyle='#7cc4ff';x.font='700 36px '+F;x.fillText('Körüg ile kontrol edildi',60,H-68);
  x.fillStyle='#9aa3b2';x.font='400 32px '+F;x.fillText('bar-ailesi.github.io/korug',60,H-28);
  c.toBlob(function(b){
    if(!b){alertNot('Kart oluşturulamadı.');return;}
    var url=URL.createObjectURL(b),f=null;
    try{f=new File([b],'korug-uyari.png',{type:'image/png'});}catch(e){}
    var share=f&&navigator.canShare&&navigator.canShare({files:[f]});
    var k=$('kart');
    k.innerHTML='<h2>Aileme uyar kartı</h2><div class="card"><small>Bu kartı aile grubuna at, kimse bu mesaja kanmasın.</small><div class="row">'+
      (share?'<button class="go" id="kpay">📤 Paylaş (WhatsApp…)</button>':'')+
      '<a class="ghost btn" id="kind" href="'+url+'" download="korug-uyari.png">⬇️ Kartı indir</a></div></div><img alt="Uyarı kartı" src="'+url+'">';
    if(share)$('kpay').onclick=function(){navigator.share({files:[f],title:'Dikkat: sahte mesaj',text:'Bu mesaj sahte, sakın tıklamayın! Kontrol için: https://bar-ailesi.github.io/korug/'}).catch(function(){});};
    k.scrollIntoView({behavior:'smooth',block:'start'});
  },'image/png');
}

// ---- Büyük yazı ----
function setBig(on){document.body.classList.toggle('buyuk',on);$('big').setAttribute('aria-pressed',on?'true':'false');try{localStorage.setItem('korug-buyuk',on?'1':'0');}catch(e){}}
try{if(localStorage.getItem('korug-buyuk')==='1')setBig(true);}catch(e){}
$('big').onclick=function(){setBig(!document.body.classList.contains('buyuk'));};

// ---- Ekran görüntüsü / QR okuma (cihazda) ----
var BASE=(window.KORUG_VENDOR||'vendor/');
function loadScript(src){return new Promise(function(res,rej){var s=document.createElement('script');s.src=src;s.onload=res;s.onerror=function(){rej(new Error('yuklenemedi'));};document.head.appendChild(s);});}
function ocrMsg(h,p){var o=$('ocr');o.hidden=false;o.innerHTML='<small>'+h+'</small>'+(p!=null?'<div class="bar2"><i style="width:'+Math.round(p*100)+'%"></i></div>':'');}
async function goruntuOku(file){
  if(!file)return;
  try{
    ocrMsg('Görüntü hazırlanıyor…',0.02);
    var bmp=await createImageBitmap(file);
    var sc=Math.min(1,2000/Math.max(bmp.width,bmp.height)),cw=Math.round(bmp.width*sc),ch=Math.round(bmp.height*sc);
    var cv=document.createElement('canvas');cv.width=cw;cv.height=ch;var cx=cv.getContext('2d');cx.drawImage(bmp,0,0,cw,ch);
    var qr=null;
    try{
      if(!window.jsQR)await loadScript(BASE+'jsQR.js');
      var d=cx.getImageData(0,0,cw,ch),code=jsQR(d.data,cw,ch,{inversionAttempts:'attemptBoth'});
      if(code&&code.data)qr=code.data.trim();
    }catch(e){}
    ocrMsg('Yazı okunuyor… (ilk seferde Türkçe dil dosyası yüklenir, biraz sürebilir)',0.05);
    if(!window.Tesseract)await loadScript(BASE+'tesseract.min.js');
    var abs=function(p){return new URL(BASE+p,location.href).href;};
    var w=await Tesseract.createWorker('tur',1,{workerPath:abs('worker.min.js'),corePath:abs('core'),langPath:abs('lang'),
      logger:function(m){if(m.status==='recognizing text')ocrMsg('Yazı okunuyor…',0.1+0.9*m.progress);
        else if(/load|init/.test(m.status||''))ocrMsg('Okuyucu hazırlanıyor…',0.05+0.05*(m.progress||0));}});
    var out=await w.recognize(cv);await w.terminate();
    var txt=(out&&out.data&&out.data.text||'').replace(/[ \t]+\n/g,'\n').replace(/\n{3,}/g,'\n\n').trim();
    if(qr)txt=txt.split('\n').filter(function(l){return /[A-Za-zÇĞİÖŞÜçğıöşü]{3,}/.test(l);}).join('\n');
    var full=(qr?'QR kodun içindeki adres: '+qr+'\n':'')+txt;
    if(!full.trim()){ocrMsg('Görüntüde okunabilir yazı ya da QR kod bulamadım. Daha net bir ekran görüntüsü dene.');return;}
    $('ocr').hidden=false;
    $('ocr').innerHTML='<small>'+(qr?'✓ QR kod okundu. ':'')+(txt?'✓ Yazı okundu. Aşağıda kontrol et, okuma hatası varsa düzelt.':'')+'</small>';
    $('msg').value=full;run();
  }catch(e){ocrMsg('Görüntü okunamadı. İnternetsizsen ve okuyucu daha önce hiç açılmadıysa bir kez internete bağlanıp tekrar dene.');}
}
if($('img'))$('img').onchange=function(e){var f=e.target.files&&e.target.files[0];e.target.value='';goruntuOku(f);};

// ---- Paylaş menüsünden gelen ekran görüntüsü ----
(async function(){
  try{
    var q=new URLSearchParams(location.search);
    if(!q.has('paylasim')||!('caches' in window))return;
    history.replaceState(null,'',location.pathname);
    var c=await caches.open('korug-paylasim');
    var m=await c.match('paylasim.json');var meta=m?await m.json():{};
    var parts=[meta.title,meta.text,meta.url].filter(function(v,i,a){return v&&a.indexOf(v)===i;});
    if(parts.length){$('msg').value=parts.join('\n');run();}
    var im=await c.match('paylasim-resim');
    await c.delete('paylasim.json');await c.delete('paylasim-resim');
    if(im){var b=await im.blob();goruntuOku(b);}
  }catch(e){}
})();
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
$('clear').onclick=function(){$('msg').value='';$('res').innerHTML='';$('kart').innerHTML='';$('ocr').hidden=true;$('msg').focus();};
$('paste').onclick=function(){
  try{navigator.clipboard.readText().then(function(x){$('msg').value=x;run();}).catch(function(){$('msg').focus();});}
  catch(e){$('msg').focus();}
};
})();
