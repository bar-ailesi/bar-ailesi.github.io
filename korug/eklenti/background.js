// Körüg — arka plan: rozet, sağ tık menüsü
const COLORS = { yuksek: '#e5484d', orta: '#f5a623' };
const TEXT = { yuksek: '!', orta: '?' };

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({ id: 'korug-secim', title: 'Körüg ile kontrol et: "%s"', contexts: ['selection'] });
  chrome.contextMenus.create({ id: 'korug-link', title: 'Bu linki Körüg ile kontrol et', contexts: ['link'] });
});

chrome.contextMenus.onClicked.addListener((info) => {
  let q = '';
  if (info.menuItemId === 'korug-secim' && info.selectionText) q = 'text=' + encodeURIComponent(info.selectionText.slice(0, 4000));
  if (info.menuItemId === 'korug-link' && info.linkUrl) q = 'url=' + encodeURIComponent(info.linkUrl);
  if (q) chrome.tabs.create({ url: chrome.runtime.getURL('check.html?' + q) });
});

function setBadge(tabId, level) {
  chrome.action.setBadgeText({ tabId, text: TEXT[level] || '' }).catch(() => {});
  if (COLORS[level]) chrome.action.setBadgeBackgroundColor({ tabId, color: COLORS[level] }).catch(() => {});
}

const RANK = { dusuk: 0, orta: 1, yuksek: 2 };

chrome.runtime.onMessage.addListener((msg, sender) => {
  if (!msg || msg.type !== 'korug-sonuc' || !sender.tab) return;
  const tabId = sender.tab.id, key = 'tab-' + tabId;
  chrome.storage.session.get(key).then((o) => {
    let cur = o[key];
    if (!cur || cur.url !== sender.tab.url) cur = { url: sender.tab.url, level: 'dusuk', page: null, frames: 0, links: 0 };
    if (msg.top) { cur.page = msg.page; cur.links = msg.links; }
    else if (msg.page && msg.page.level !== 'dusuk') cur.frames += 1;
    const lv = [cur.page ? cur.page.level : 'dusuk', cur.frames ? 'orta' : 'dusuk', cur.links ? 'orta' : 'dusuk']
      .sort((a, b) => RANK[b] - RANK[a])[0];
    cur.level = lv;
    chrome.storage.session.set({ [key]: cur });
    setBadge(tabId, lv);
  });
});

chrome.tabs.onUpdated.addListener((tabId, ch) => {
  if (ch.status === 'loading') { chrome.storage.session.remove('tab-' + tabId); setBadge(tabId, 'dusuk'); }
});
chrome.tabs.onRemoved.addListener((tabId) => chrome.storage.session.remove('tab-' + tabId));
