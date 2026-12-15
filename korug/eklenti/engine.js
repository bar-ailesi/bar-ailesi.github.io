// Körüg — Türkçe dolandırıcılık mesajı kontrol motoru
// Tamamen cihazda çalışır, hiçbir veri dışarı gönderilmez.
(function (root) {
  'use strict';

  function norm(s) {
    return (s || '')
      .replace(/İ/g, 'i').replace(/I/g, 'ı')
      .toLowerCase()
      .replace(/ı/g, 'i').replace(/ş/g, 's').replace(/ç/g, 'c')
      .replace(/ğ/g, 'g').replace(/ö/g, 'o').replace(/ü/g, 'u')
      .replace(/â/g, 'a').replace(/î/g, 'i').replace(/û/g, 'u')
      .replace(/[​-‍﻿]/g, '');
  }

  function any(t, list) {
    var found = [];
    for (var i = 0; i < list.length; i++) {
      var p = list[i];
      if (p instanceof RegExp ? p.test(t) : t.indexOf(p) !== -1) {
        found.push(p instanceof RegExp ? (t.match(p) || [''])[0] : p);
      }
    }
    return found;
  }

  var SHORTENERS = ['bit.ly', 'tinyurl', 't.co/', 'cutt.ly', 'shorturl', 'rb.gy', 'is.gd', 't.ly', 's.id/', 'ow.ly',
    'goo.gl', 'rebrand.ly', 'tiny.cc', 'shorte.st', 'v.gd', 'bl.ink', 'lnkd.in', 'qr.link', 'linktr.ee', 'kisa.link', 'kisalt'];
  var BAD_TLDS = ['xyz', 'top', 'click', 'online', 'site', 'shop', 'live', 'icu', 'buzz', 'vip', 'cc', 'tk', 'ml', 'ga', 'cf',
    'gq', 'rest', 'monster', 'cyou', 'sbs', 'cfd', 'lol', 'store', 'fun', 'space', 'website', 'info', 'pw', 'work', 'support', 'help'];
  var BRANDS = {
    banka: ['ziraat', 'garanti', 'akbank', 'yapi kredi', 'yapikredi', 'is bankasi', 'isbank', 'halkbank', 'vakifbank', 'qnb',
      'finansbank', 'denizbank', 'enpara', 'papara', 'teb', 'ing bank', 'kuveyt', 'albaraka', 'sekerbank', 'odeabank', 'fibabanka', 'banka'],
    kargo: ['ptt', 'yurtici', 'aras kargo', 'mng', 'surat kargo', 'hepsijet', 'trendyol express', 'kargo', 'ups', 'dhl', 'fedex', 'gonderiniz', 'paketiniz'],
    devlet: ['e-devlet', 'edevlet', 'turkiye.gov', 'sgk', 'gib', 'vergi', 'hgs', 'ogs', 'nufus', 'saglik bakanligi', 'enabiz',
      'emniyet', 'egm', 'jandarma', 'savcilik', 'mahkeme', 'icra', 'btk', 'masak', 'bakanlik'],
    operator: ['turkcell', 'vodafone', 'turk telekom', 'turktelekom', 'superonline', 'faturaniz'],
    platform: ['netflix', 'instagram', 'whatsapp', 'facebook', 'trendyol', 'hepsiburada', 'amazon', 'n11', 'getir', 'yemeksepeti',
      'apple', 'icloud', 'google', 'microsoft', 'spotify', 'disney', 'steam', 'binance', 'btcturk', 'paribu']
  };

  var RULES = [
    { id: 'acele', w: 14, title: 'Acele ettiriyor',
      why: 'Dolandırıcılar düşünmeye vakit bırakmamak için "hemen", "son gün", "kapatılacak" gibi baskı kurar.',
      p: ['acil', 'hemen', 'son gun', 'son uyari', '24 saat', '48 saat', 'bugun icinde', 'aksi takdirde', 'aksi halde',
        'iptal edilecek', 'iptal edilmistir', 'bloke', 'askiya', 'kapatilacak', 'kapatilmistir', 'durduruldu', 'kisitlandi',
        'sinirlandirildi', 'silinecek', 'son firsat', 'son saat', /\d+\s*(saat|dakika)\s*(icinde|icerisinde)/] },
    { id: 'bilgi', w: 30, title: 'Şifre, kart veya kod istiyor',
      why: 'Bankalar, devlet kurumları ve kargo firmaları şifreni, kart bilgini ya da SMS kodunu mesajla asla istemez.',
      p: ['sifre', 'parola', 'kart numara', 'kart bilgi', 'cvv', 'cvc', 'guvenlik kodu', 'son kullanma', 'dogrulama kodu',
        'onay kodu', 'sms kodu', 'tek kullanimlik', 'tc kimlik', 'kimlik numara', 'tc no', 'kimlik bilgi', 'hesap bilgi', 'iban'] },
    { id: 'kod_paylas', w: 35, title: 'Sana gelen kodu istiyor',
      why: '"Yanlışlıkla sana kod gitti, bana gönderir misin" en yaygın WhatsApp/hesap çalma yöntemidir. Gelen kodu kimseye verme.',
      p: [/kod(u)?\s*(bana|bize)?\s*(gonder|ilet|yolla|at|soyle|yaz)/, 'yanlislikla kod', 'kod gitti', 'kodu paylas', 'gelen kodu'] },
    { id: 'odul', w: 18, title: 'Ödül, hediye ya da iade vaadi',
      why: 'Hiç katılmadığın bir çekilişten ödül, beklenmedik para iadesi veya "bedava" teklif çoğu zaman tuzaktır.',
      p: ['kazandiniz', 'kazandin', 'hediye', 'odul', 'cekilis', 'bedava', 'tebrikler', 'para iade', 'iadeniz', 'bonus',
        'hediye ceki', 'puan', 'freebet', 'deneme bonusu', 'kredi onay', 'faizsiz kredi', 'krediniz hazir', 'secildiniz', 'sanslı', 'sansli'] },
    { id: 'ucret', w: 18, title: 'Küçük bir ödeme istiyor',
      why: '"Gümrük ücreti", "adres eksik, 9,90 TL öde" gibi küçük ödemeler kart bilgini almak içindir.',
      p: ['gumruk', 'adres eksik', 'adres bilgi', 'teslim edilemedi', 'teslim edilemiyor', 'odenmemis', 'borcunuz', 'ceza',
        'gecikme', 'hizmet bedeli', 'kucuk bir ucret', /\d+[.,]?\d*\s*(tl|₺|lira)\s*(odeme|ode|ucret)/, 'odeme yapmaniz', 'odemeniz gerek', 'odeyin', 'ucretini ode', 'ucreti ode', 'park ucret', 'otopark ucret'] },
    { id: 'tehdit', w: 24, title: 'Kurum adıyla korkutuyor',
      why: 'Savcı, polis, MASAK gibi kurumlar telefonla/mesajla para ya da bilgi istemez, "kimseye söyleme" demez.',
      p: ['savci', 'teror', 'feto', 'sorusturma', 'hakkinizda', 'yakalama karari', 'gozalti', 'avukat', 'haciz', 'icra takibi',
        'dava acil', 'masak', 'kara para', 'suca karis', 'adiniz gec'] },
    { id: 'gizli', w: 20, title: '"Kimseye söyleme" diyor',
      why: 'Gerçek kurumlar seni ailenden saklamaya çalışmaz. Gizlilik isteği büyük bir alarmdır.',
      p: ['kimseye soyleme', 'kimseyle paylasma bu gorusme', 'gizli kal', 'aileniz bilmesin', 'kimse bilmesin', 'aramizda kalsin'] },
    { id: 'tanidik', w: 26, title: 'Tanıdık gibi davranıp para istiyor',
      why: '"Anne numaram değişti, acil para lazım" tarzı mesajlarda önce kişiyi eski numarasından ara.',
      p: ['numaram degisti', 'yeni numaram', 'bu benim yeni', 'telefonum bozuldu', 'telefonum kirildi', 'acil para', 'para lazim',
        'borc verir', 'su hesaba', 'hesaba at', 'gonderir misin', 'yollar misin', 'anne ben', 'baba ben'] },
    { id: 'kazanc', w: 26, title: 'Kolay kazanç / yatırım vaadi',
      why: 'Garantili getiri, "beğen kazan", günlük kazanç ve kripto sinyal grupları en çok para kaybettiren tuzaklardır.',
      p: ['evden calis', 'gunluk kazan', 'garantili', 'garanti getiri', 'begeni yap', 'begen kazan', 'gorev basina', 'gorev tamamla',
        'yatirim', 'kripto', 'borsa sinyal', 'sinyal grub', 'vip grup', 'katlayarak', /%\s*\d{2,}\s*(kazanc|getiri|kar)/,
        /\d+\s*(bin)?\s*(tl|₺)\s*kazan/, 'pasif gelir', 'ek gelir', 'bahis', 'casino', 'slot'] },
    { id: 'tikla', w: 10, title: 'Linke tıklamanı istiyor',
      why: 'Mesajdaki linke tıklatıp sahte bir sayfada bilgi girdirmek en yaygın yöntemdir.',
      p: ['tiklayin', 'tikla', 'linke', 'baglantiya', 'baglantidan', 'asagidaki link', 'giris yap', 'guncelleyin', 'dogrulayin',
        'dogrulama yap', 'onaylayin', 'adresinden', 'uygulamayi indir', 'apk'] },
    { id: 'kapi', w: 12, title: 'Kullanıcı adı ya da hesap doğrulama',
      why: 'Instagram/WhatsApp hesabın "kapatılacak, telif ihlali" diye gelen mesajlar hesap çalma amaçlıdır.',
      p: ['telif', 'hesabiniz kapat', 'hesabiniz silin', 'mavi tik', 'dogrulanmis rozet', 'itiraz formu', 'ihlal'] }
  ];

  var URL_RE = /\b((?:https?:\/\/|www\.)[^\s<>"']+|[a-z0-9][a-z0-9-]{1,62}(?:\.[a-z0-9-]{2,62})*\.(?:[a-z]{2,24})(?:\/[^\s<>"']*)?)/gi;
  var COMMON_TLD = /\.(com|net|org|tr|gov|edu|io|co|me|app|ly|gl|gd|xyz|top|click|online|site|shop|live|icu|buzz|vip|cc|tk|ml|ga|cf|gq|rest|monster|cyou|sbs|cfd|lol|store|fun|space|website|info|pw|work|support|help|link|to|be|us|uk|de|ru|cn|in|biz|dev|id)$/i;

  function extractLinks(raw) {
    var out = [], m, seen = {};
    URL_RE.lastIndex = 0;
    while ((m = URL_RE.exec(raw))) {
      var u = m[1].replace(/[.,);:!?]+$/, '');
      var host = u.replace(/^https?:\/\//i, '').replace(/^www\./i, '').split(/[\/?#]/)[0].toLowerCase();
      if (!/\./.test(host)) continue;
      if (/^\d+[.,]\d+$/.test(host)) continue; // 9,90 gibi sayılar
      if (!/^https?:|^www\./i.test(u) && !COMMON_TLD.test(host)) continue;
      if (seen[host]) continue;
      seen[host] = 1;
      out.push({ url: u, host: host });
    }
    return out;
  }

  var OFFICIAL = /(^|\.)(gov\.tr|edu\.tr|turkiye\.gov\.tr|ptt\.gov\.tr|ziraatbank\.com\.tr|garantibbva\.com\.tr|akbank\.com|yapikredi\.com\.tr|isbank\.com\.tr|halkbank\.com\.tr|vakifbank\.com\.tr|qnb\.com\.tr|denizbank\.com|enpara\.com|papara\.com|yurticikargo\.com|araskargo\.com\.tr|mngkargo\.com\.tr|turkcell\.com\.tr|vodafone\.com\.tr|turktelekom\.com\.tr|trendyol\.com|hepsiburada\.com|n11\.com|amazon\.com\.tr|instagram\.com|whatsapp\.com|facebook\.com|google\.com|apple\.com|netflix\.com)$/;

  function linkFindings(links, t) {
    var f = [];
    links.forEach(function (l) {
      var h = l.host, reasons = [], w = 0;
      var isOfficial = OFFICIAL.test(h);
      if (any(h + '/', SHORTENERS).length || any(l.url.toLowerCase(), SHORTENERS).length) {
        reasons.push('kısaltılmış link — gerçek adresi gizliyor'); w += 22;
      }
      var tld = h.split('.').pop();
      if (BAD_TLDS.indexOf(tld) !== -1) { reasons.push('".' + tld + '" uzantısı dolandırıcılıkta çok kullanılır'); w += 18; }
      if (/^\d{1,3}(\.\d{1,3}){3}$/.test(h)) { reasons.push('isim yerine IP adresi'); w += 25; }
      if (h.indexOf('xn--') !== -1) { reasons.push('taklit harfler içeren adres (punycode)'); w += 25; }
      if (!isOfficial) {
        var nh = norm(h).replace(/[-.]/g, ' ');
        var brandHit = null;
        Object.keys(BRANDS).forEach(function (k) {
          BRANDS[k].forEach(function (b) {
            var bb = b.replace(/[-.]/g, ' ');
            if (bb.length > 3 && nh.indexOf(bb) !== -1 && !brandHit) brandHit = b;
          });
        });
        if (brandHit) { reasons.push('"' + brandHit + '" adını taşıyor ama resmi adresi değil'); w += 30; }
        if ((h.match(/-/g) || []).length >= 2) { reasons.push('çok tireli, uydurma görünen adres'); w += 8; }
        if (h.split('.').length >= 4) { reasons.push('çok katmanlı alt alan adı'); w += 8; }
      }
      if (/\.apk(\?|$)/i.test(l.url)) { reasons.push('telefona uygulama (APK) indirtiyor'); w += 30; }
      if (isOfficial) { reasons.push('bilinen resmi bir adres gibi görünüyor (yine de harf harf kontrol et)'); w -= 10; }
      if (!reasons.length) reasons.push('tanımadığın bir adres — emin değilsen tıklama');
      f.push({ host: h, url: l.url, reasons: reasons, w: w, official: isOfficial });
    });
    return f;
  }

  function analyze(raw) {
    var t = norm(raw);
    var hits = [], score = 0;
    RULES.forEach(function (r) {
      var m = any(t, r.p);
      if (m.length) {
        var w = r.w + Math.min(m.length - 1, 3) * 3;
        hits.push({ id: r.id, title: r.title, why: r.why, matches: m.slice(0, 4), w: w });
        score += w;
      }
    });

    var brandCats = [];
    Object.keys(BRANDS).forEach(function (k) { if (any(t, BRANDS[k]).length) brandCats.push(k); });

    var links = extractLinks(raw);
    var lf = linkFindings(links, t);
    var linkScore = 0;
    lf.forEach(function (l) { linkScore = Math.max(linkScore, l.w); });
    score += Math.max(0, linkScore);

    // Kombinasyonlar
    var has = function (id) { return hits.some(function (h) { return h.id === id; }); };
    var combos = [];
    if (links.length && brandCats.length && !lf.every(function (l) { return l.official; })) {
      score += 18; combos.push('Bir kurum adı geçiyor ve resmi olmayan bir link var.');
    }
    if (has('acele') && (has('bilgi') || has('ucret') || links.length)) {
      score += 10; combos.push('Hem acele ettiriyor hem de bilgi/ödeme/link istiyor.');
    }
    if (has('tehdit') && (has('gizli') || has('tanidik') || /para|hesap|iban/.test(t))) {
      score += 15; combos.push('Korkutup para ya da hesap bilgisi istiyor.');
    }
    if (/qr kodun icindeki adres/.test(t) && links.length && !lf.every(function (l) { return l.official; })) {
      score += 28; combos.push('QR kodun içinde tanımadık bir adres var. Sokaktaki ya da kağıttaki QR kodların üstüne sahte etiket yapıştırılabiliyor.');
    }
    var kz = hits.filter(function (h) { return h.id === 'kazanc'; })[0];
    if (kz && kz.matches.length >= 3) { score += 15; combos.push('Birden çok "kolay para" kalıbı bir arada.'); }
    if (/(\+|00)\s?(?!90)\d{2,3}[\s\d]{6,}/.test(raw) && (has('kazanc') || has('tanidik') || has('odul'))) {
      score += 10; combos.push('Yurt dışı numarasından geliyor gibi görünüyor.');
    }

    // Gerçek banka OTP mesajı kalıbı: kod var + "kimseyle paylaşmayın" + link yok + bilgi istemiyor
    var safeHints = [];
    var otp = /\b\d{4,8}\b/.test(raw) && /(kimseyle paylasma|kimseyle paylasmayin|paylasmayiniz|kimseye vermeyin|kimseye soylemeyin)/.test(t);
    if (otp && !links.length && !has('kod_paylas') && !has('ucret')) {
      score -= 25; safeHints.push('Normal bir doğrulama kodu mesajına benziyor. Kodu kimseyle paylaşma — arayan "banka" olsa bile.');
      hits = hits.filter(function (h) { return h.id !== 'bilgi' || h.matches.join(' ').indexOf('kod') === -1; });
    }

    score = Math.max(0, Math.min(100, Math.round(score)));
    var level = score >= 55 ? 'yuksek' : score >= 25 ? 'orta' : 'dusuk';
    if (!raw || raw.trim().length < 3) level = 'bos';

    return {
      score: score, level: level, hits: hits.sort(function (a, b) { return b.w - a.w; }),
      links: lf, brands: brandCats, combos: combos, safeHints: safeHints,
      advice: advise(level, hits, lf, brandCats, raw)
    };
  }

  function advise(level, hits, links, brands) {
    var a = [];
    var has = function (id) { return hits.some(function (h) { return h.id === id; }); };
    if (level === 'yuksek' || level === 'orta') {
      if (links.length) a.push('Linke tıklama. Tıkladıysan açılan sayfaya hiçbir bilgi girme.');
      if (/qr kodun icindeki adres/.test(norm(arguments[4] || ''))) a.push('QR ile ödeme isteniyorsa QR kodu okutma; kurumun resmi uygulamasını ya da sitesini kendin aç.');
      if (has('bilgi') || has('kod_paylas')) a.push('Şifre, kart bilgisi veya telefonuna gelen kodu kimseyle paylaşma.');
      if (brands.indexOf('banka') !== -1) a.push('Bankanı, kartının arkasındaki numaradan ya da resmi uygulamasından kendin ara.');
      if (brands.indexOf('kargo') !== -1) a.push('Kargonu, firmanın resmi sitesine adresi kendin yazarak takip numarasıyla sorgula.');
      if (brands.indexOf('devlet') !== -1) a.push('Devlet işlemlerini yalnızca turkiye.gov.tr adresini kendin yazarak kontrol et.');
      if (has('tanidik')) a.push('Para isteyen kişiyi bildiğin eski numarasından ara ya da sesli konuş.');
      if (has('tehdit') || has('gizli')) a.push('Telefonu kapat, bir yakınına anlat. Gerçek kurumlar para istemez, gizlilik dayatmaz.');
      if (has('kazanc')) a.push('Garantili kazanç diye bir şey yok. Hiçbir "görev" ya da "yatırım" için para gönderme.');
      a.push('Para gönderdiysen veya bilgi verdiysen hemen bankanı ara, kartını kapattır; ardından polise/savcılığa başvur.');
      a.push('Zararlı linkleri USOM\'a (usom.gov.tr) bildirebilirsin.');
    } else if (level === 'dusuk') {
      a.push('Belirgin bir tuzak işareti bulunamadı. Yine de emin değilsen göndereni resmi kanaldan kontrol et.');
      if (links.length) a.push('Linkin adresini harf harf kontrol et; tanımıyorsan tıklama.');
    }
    return a;
  }


  // ---- Sayfa / reklam kontrolü (tarayıcı eklentisi için) ----
  var PAGE_RULES = [
    { id: 'korkutma', w: 60, title: 'Sahte virüs / tehlike uyarısı',
      why: 'Tarayıcıdaki bir sayfa telefonuna ya da bilgisayarına virüs bulaşıp bulaşmadığını bilemez. Bu uyarılar seni sahte uygulama indirmeye ya da sahte destek hattını aramaya yönlendirir.',
      p: ['virus tespit', 'virus bulundu', 'virusler bulundu', 'cihaziniz enfekte', 'telefonunuz enfekte', 'telefonunuza virus',
        'bilgisayariniz risk', 'cihaziniz risk altinda', 'pil hasar', 'bataryaniz hasar', 'sisteminiz tehlikede', 'hemen temizle',
        'virus detected', 'your phone is infected', 'your device is infected', 'is infected with', 'viruses detected', 'your computer is at risk',
        'battery is damaged', 'call microsoft support', 'windows defender alert', 'trojan detected', 'your system is damaged'] },
    { id: 'sahte_indir', w: 40, title: 'Sahte indirme / PDF reklamı',
      why: 'Reklamlarda çıkan "PDF indir", "PDF dönüştür", "Download" butonları çoğu zaman asıl dosya değil; gereksiz ya da zararlı bir uygulama indirtir.',
      p: ['pdf indir', 'pdf donustur', 'pdf goruntuleyici', 'pdf okuyucu', 'pdf reader', 'pdf converter', 'convert pdf', 'download pdf',
        'open pdf', 'view pdf', 'pdf viewer', 'pdf olarak indir', 'dosyaniz hazir', 'your file is ready', 'download now', 'hemen indir',
        'indirmeye basla', 'start download', 'click to download', 'install now', 'simdi yukle', 'uygulamayi yukle'] },
    { id: 'odul_cark', w: 40, title: 'Sahte ödül / çark',
      why: '"Tebrikler, şanslı ziyaretçisiniz" sayfaları ödül için kart bilgisi ya da küçük bir ödeme ister.',
      p: ['sansli ziyaretci', 'lucky visitor', 'you have won', 'kazanan siz', 'carki cevir', 'spin the wheel', 'congratulations you',
        'tebrikler kazandiniz', 'odulunuzu alin', 'claim your prize', 'claim your reward'] },
    { id: 'bildirim', w: 20, title: 'Bildirim izni tuzağı',
      why: '"Robot değilseniz İzin Ver\'e basın" diyen sayfalar sana sürekli sahte bildirim göndermek için izin ister. "İzin ver"e basma.',
      p: ['robot degilseniz izin', 'izin ver e tiklayin', 'izin vere tiklayin', 'click allow to', 'press allow to', 'if you are not a robot',
        'allow to continue', 'devam etmek icin izin'] }
  ];

  function analyzeUrl(url) {
    var host = String(url).replace(/^https?:\/\//i, '').replace(/^www\./i, '').split(/[\/?#]/)[0].toLowerCase();
    return linkFindings([{ url: url, host: host }])[0];
  }

  // info: {host, url, text, hasPassword, hasCard, isFrame}
  function analyzePage(info) {
    var t = norm(info.text || '').slice(0, 60000);
    var reasons = [], score = 0;
    PAGE_RULES.forEach(function (r) {
      var m = any(t, r.p);
      if (!m.length) return;
      if (r.id === 'sahte_indir' && !info.isFrame && !info.adLike) return; // normal sayfalarda "indir" kelimesi çok geçer
      var w = r.w + Math.min(m.length - 1, 3) * 5;
      reasons.push({ id: r.id, title: r.title, why: r.why, matches: m.slice(0, 4), w: w });
      score += w;
    });
    var host = (info.host || '').toLowerCase().replace(/^www\./, '');
    if (host && !OFFICIAL.test(host)) {
      var uf = analyzeUrl(info.url || ('https://' + host));
      var brandReason = uf.reasons.filter(function (x) { return x.indexOf('resmi adresi değil') !== -1; })[0];
      if (brandReason && (info.hasPassword || info.hasCard)) {
        score += 70;
        reasons.push({ id: 'taklit', title: 'Bu sayfa bir kurumu taklit ediyor olabilir',
          why: 'Adres ' + brandReason + ' ve sayfa senden ' + (info.hasCard ? 'kart bilgisi' : 'şifre') +
            ' istiyor. Bilgi girme; kurumun sitesine adresi kendin yazarak git.', matches: [host], w: 70 });
      } else if (uf.w >= 40 && (info.hasPassword || info.hasCard)) {
        score += 40;
        reasons.push({ id: 'adres', title: 'Şüpheli adreste giriş / ödeme formu',
          why: 'Bu adres güvenilir görünmüyor (' + uf.reasons.join(', ') + ') ve senden bilgi istiyor.', matches: [host], w: 40 });
      }
    }
    score = Math.max(0, Math.min(100, score));
    return { score: score, level: score >= 55 ? 'yuksek' : score >= 30 ? 'orta' : 'dusuk',
      reasons: reasons.sort(function (a, b) { return b.w - a.w; }) };
  }

  root.Korug = { analyze: analyze, analyzePage: analyzePage, analyzeUrl: analyzeUrl, norm: norm, extractLinks: extractLinks };
  if (typeof module !== 'undefined') module.exports = root.Korug;
})(typeof window !== 'undefined' ? window : (typeof self !== 'undefined' ? self : this));
