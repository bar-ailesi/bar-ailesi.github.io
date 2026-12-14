// Körüg — sayfa gözcüsü. Her şey bu sekmede, bu bilgisayarda çalışır; hiçbir veri dışarı gönderilmez.
(function () {
  'use strict';
  if (window.__korug) return;
  window.__korug = true;
  if (!window.Korug) return;

  var isTop = window === window.top;
  var AD_HOSTS = /(doubleclick|googlesyndication|googleadservices|adservice|adnxs|taboola|outbrain|propeller|popads|popcash|adsterra|mgid|revcontent|criteo|pubmatic|rubicon|smartadserver|yandex\.ru\/ads|admatic|adform)/i;
  var bannerShown = false, overlayShown = false, linkCount = 0;
  var checked = new WeakSet();

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var CSS =
    ':host{all:initial}' +
    '.k{font:14px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#e9ecf1}' +
    '.bar{position:fixed;left:12px;right:12px;top:12px;z-index:2147483647;background:#1a0f10;border:2px solid #e5484d;border-radius:14px;padding:12px 14px;box-shadow:0 10px 40px #0009;max-width:720px;margin:0 auto}' +
    '.bar.orta{border-color:#f5a623;background:#1d160b}' +
    '.hd{display:flex;align-items:center;gap:10px}' +
    '.eye{width:26px;height:26px;border-radius:50%;flex:none;background:radial-gradient(circle,#0e1116 0 24%,#7cc4ff 25% 48%,#1d3550 49%)}' +
    '.t{font-weight:700;font-size:16px;flex:1}' +
    '.yuksek .t{color:#ff6b6b}.orta .t{color:#ffb547}' +
    'ul{margin:8px 0 0;padding-left:18px}li{margin:4px 0}li b{display:block}li span{color:#b7bfcc}' +
    '.row{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}' +
    'button{font:inherit;border:0;border-radius:10px;padding:8px 14px;cursor:pointer}' +
    '.p{background:#7cc4ff;color:#06121f;font-weight:700}.g{background:#262c36;color:#e9ecf1}' +
    '.x{background:none;color:#9aa3b2;font-size:20px;padding:0 6px}' +
    '.ov{position:fixed;inset:0;z-index:2147483647;background:rgba(14,17,22,.96);display:flex;align-items:center;justify-content:center;text-align:center;padding:10px}' +
    '.ov .in{max-width:340px}.ov .t{display:block;margin:6px 0}.ov small{color:#b7bfcc;display:block}' +
    '.md{position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:16px}' +
    '.md .bar{position:static;max-width:460px}' +
    '.host{font-family:ui-monospace,Consolas,monospace;color:#ffd6d6;word-break:break-all}';

  function shell() {
    var host = document.createElement('korug-uyari');
    var root = host.attachShadow({ mode: 'closed' });
    root.innerHTML = '<style>' + CSS + '</style><div class="k"></div>';
    (document.body || document.documentElement).appendChild(host);
    return { host: host, box: root.querySelector('.k') };
  }

  function reasonsHtml(list) {
    return '<ul>' + list.map(function (r) {
      return '<li><b>' + esc(r.title) + '</b><span>' + esc(r.why) + '</span></li>';
    }).join('') + '</ul>';
  }

  function showBanner(res) {
    if (bannerShown) return;
    bannerShown = true;
    var s = shell();
    var title = res.level === 'yuksek' ? 'Körüg: Bu sayfa büyük ihtimalle SAHTE' : 'Körüg: Bu sayfada şüpheli işaretler var';
    s.box.innerHTML = '<div class="bar ' + res.level + '"><div class="hd"><div class="eye"></div><div class="t">' + esc(title) +
      '</div><button class="x" title="Kapat">×</button></div>' + reasonsHtml(res.reasons) +
      '<div class="row"><button class="p" data-a="geri">Bu sayfadan çık</button><button class="g" data-a="kapat">Anladım, kapat</button></div></div>';
    s.box.addEventListener('click', function (e) {
      var a = e.target.getAttribute('data-a') || (e.target.classList.contains('x') ? 'kapat' : '');
      if (a === 'geri') { if (history.length > 1) history.back(); else location.replace('about:blank'); }
      if (a === 'kapat') s.host.remove();
    });
  }

  // Reklam çerçevesi: üstünü kapatıp uyar
  function coverFrame(res) {
    if (overlayShown) return;
    var w = window.innerWidth, h = window.innerHeight;
    if (w < 120 || h < 50) return;
    overlayShown = true;
    var s = shell();
    var r = res.reasons[0];
    s.box.innerHTML = '<div class="ov"><div class="in"><div class="eye" style="margin:0 auto"></div><span class="t">Körüg: ' +
      esc(r.title) + '</span>' + (h > 160 ? '<small>' + esc(r.why) + '</small>' : '') +
      '<div class="row" style="justify-content:center"><button class="g" data-a="goster">Yine de göster</button></div></div></div>';
    s.box.addEventListener('click', function (e) {
      if (e.target.getAttribute('data-a') === 'goster') s.host.remove();
    });
  }

  // Şüpheli link: tıklayınca önce uyar
  function linkModal(a, f) {
    var s = shell();
    s.box.innerHTML = '<div class="md"><div class="bar yuksek"><div class="hd"><div class="eye"></div><div class="t">Körüg: Bu link şüpheli</div></div>' +
      '<p class="host">' + esc(f.host) + '</p><ul>' + f.reasons.map(function (x) { return '<li><span>' + esc(x) + '</span></li>'; }).join('') + '</ul>' +
      '<div class="row"><button class="p" data-a="geri">Gitme, geri dön</button><button class="g" data-a="git">Yine de aç</button></div></div></div>';
    s.box.addEventListener('click', function (e) {
      var act = e.target.getAttribute('data-a');
      if (act === 'geri') s.host.remove();
      if (act === 'git') {
        s.host.remove();
        a.__korugOk = true;
        a.click();
      }
    });
  }

  function scanLinks() {
    var as = document.querySelectorAll('a[href^="http"]'), n = 0;
    for (var i = 0; i < as.length && i < 3000; i++) {
      var a = as[i];
      if (checked.has(a)) continue;
      checked.add(a);
      var href = a.href;
      var h;
      try { h = new URL(href).hostname.replace(/^www\./, ''); } catch (e) { continue; }
      if (h === location.hostname.replace(/^www\./, '')) continue;
      var f = Korug.analyzeUrl(href);
      if (f.w < 40) continue;
      n++;
      a.__korugF = f;
      a.style.outline = '2px dashed #e5484d';
      a.style.outlineOffset = '2px';
      a.title = 'Körüg: şüpheli link — ' + f.reasons.join(', ');
    }
    linkCount += n;
  }

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a') : null;
    if (!a || !a.__korugF || a.__korugOk) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    linkModal(a, a.__korugF);
  }, true);

  function pageInfo() {
    var hasPassword = !!document.querySelector('input[type="password"]');
    var hasCard = !!document.querySelector('input[autocomplete^="cc-"],input[name*="card" i],input[id*="card" i],input[name*="kart" i],input[id*="kart" i],input[placeholder*="CVV" i],input[placeholder*="CVC" i],input[placeholder*="kart" i]');
    var text = '';
    try { text = (document.body && document.body.innerText || '').slice(0, 60000); } catch (e) {}
    text += ' ' + (document.title || '');
    return {
      host: location.hostname, url: location.href, text: text, hasPassword: hasPassword, hasCard: hasCard,
      isFrame: !isTop, adLike: !isTop || AD_HOSTS.test(location.hostname)
    };
  }

  function run() {
    chrome.storage.local.get('duraklat').then(function (o) {
      if (o && o.duraklat) return;
      var res = Korug.analyzePage(pageInfo());
      scanLinks();
      if (isTop) { if (res.level !== 'dusuk') showBanner(res); }
      else if (res.level !== 'dusuk') coverFrame(res);
      try {
        chrome.runtime.sendMessage({ type: 'korug-sonuc', top: isTop, page: res, links: linkCount });
      } catch (e) {}
    }).catch(function () {});
  }

  run();
  // Sonradan yüklenen reklamlar / içerik için birkaç kez daha bak
  var timer = null, runs = 0;
  var mo = new MutationObserver(function () {
    if (timer || runs > 8) return;
    timer = setTimeout(function () { timer = null; runs++; run(); }, 1500);
  });
  try { mo.observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {}
})();
