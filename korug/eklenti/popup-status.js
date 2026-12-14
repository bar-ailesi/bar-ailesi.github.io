// Körüg eklenti penceresi: bu sekmenin durumu + koruma anahtarı
(function () {
  if (!window.chrome || !chrome.tabs || location.search) return;
  var w = document.querySelector('.w'), hdr = w.querySelector('header');
  var d = document.createElement('div'); d.className = 'durum'; d.textContent = 'Bu sayfaya bakılıyor…';
  hdr.after(d);
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  chrome.tabs.query({ active: true, currentWindow: true }).then(function (t) {
    var tab = t[0]; if (!tab) return;
    return Promise.all([chrome.storage.session.get('tab-' + tab.id), chrome.storage.local.get('duraklat'), Promise.resolve(tab)]);
  }).then(function (r) {
    if (!r) return;
    var cur = r[0]['tab-' + r[2].id], dur = !!(r[1] && r[1].duraklat), h = '';
    var host = ''; try { host = new URL(r[2].url).hostname; } catch (e) {}
    if (dur) { d.className = 'durum'; h = '<b>Otomatik koruma duraklatıldı</b>'; }
    else if (!/^https?:/.test(r[2].url || '')) { d.className = 'durum'; h = '<b>Bu sayfada otomatik kontrol yok</b><small>Körüg web sayfalarında çalışır.</small>'; }
    else if (!cur || cur.level === 'dusuk') { d.className = 'durum dusuk'; h = '<b>Bu sayfada tuzak işareti görmedim</b><small>' + esc(host) + '</small>'; }
    else {
      d.className = 'durum ' + cur.level;
      h = '<b>' + (cur.level === 'yuksek' ? 'Bu sayfa tehlikeli görünüyor' : 'Bu sayfada şüpheli şeyler var') + '</b><small>' + esc(host) + '</small><ul>';
      if (cur.page) cur.page.reasons.forEach(function (x) { h += '<li>' + esc(x.title) + '</li>'; });
      if (cur.frames) h += '<li>' + cur.frames + ' şüpheli reklam kapatıldı</li>';
      if (cur.links) h += '<li>' + cur.links + ' şüpheli link işaretlendi</li>';
      h += '</ul>';
    }
    h += '<label class="anahtar">Sayfaları otomatik kontrol et <input type="checkbox" id="oto"' + (dur ? '' : ' checked') + '></label>';
    d.innerHTML = h;
    document.getElementById('oto').onchange = function (e) { chrome.storage.local.set({ duraklat: !e.target.checked }); };
  }).catch(function () { d.remove(); });
})();
