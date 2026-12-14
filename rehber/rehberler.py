# Rehber sayfalarını üretir: python3 rehber/rehberler.py
import os, sys, json, html
BURA = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(BURA, "..", "gunluk"))
from yazilar import bas, SON, KOK

REHBERLER = [
  {
    "ad": "turkce-seslendirme-okunus-hatalari",
    "tarih": "2026-12-14",
    "baslik": "Türkçe seslendirmede okunuş hataları: marka adları, tarihler ve kısaltmalar nasıl düzeltilir?",
    "kisa": "Türkçe seslendirmede okunuş hataları",
    "ozet": "Yapay zekâ seslendirmesi ChatGPT'yi harf harf, %59'u ters, Mehmet'e'yi yanlış mı okuyor? Nedenleri ve metni sese göndermeden önce düzeltmenin ücretsiz yolu.",
    "govde": """
<p>Türkçe metin okuma (TTS) motorları düz Türkçe cümleleri artık oldukça iyi okuyor. Ama metne bir marka adı, bir tarih, bir yüzde ya da kesme işaretli bir özel ad girdiği anda iş bozuluyor. Videonuzda, sesli kitabınızda ya da sesli asistanınızda dinleyicinin ilk fark ettiği şey de bu oluyor.</p>

<h2>En sık görülen hatalar</h2>
<ul>
<li><b>Yabancı marka ve terimler:</b> "ChatGPT" harf harf ya da İngilizce yazımıyla okunuyor. Doğrusu: <i>çet ci pi ti</i>.</li>
<li><b>Yüzde ve para:</b> "%59" bazen "elli dokuz yüzde" diye okunuyor. Türkçede yüzde sayıdan önce gelir: <i>yüzde elli dokuz</i>. "$5" de <i>beş dolar</i> olmalı.</li>
<li><b>Tarih ve saat:</b> "13.12.2026" noktalı bir sayı gibi okunabiliyor. Doğrusu: <i>on üç aralık iki bin yirmi altı</i>. "14:05" ise <i>on dört sıfır beş</i>.</li>
<li><b>Sıra sayıları:</b> "21. yüzyıl" → <i>yirmi birinci yüzyıl</i>.</li>
<li><b>Kesme işaretli ekler:</b> Ses motorları "Mehmet'e"yi "mehmet-e" diye ayırıyor. Türkçede okurken son ünsüz yumuşar: <i>mehmede</i>, "Zonguldak'a" → <i>zonguldağa</i>. Tek heceli adlar yumuşamaz: "Türk'e" → <i>türke</i>.</li>
<li><b>Kısaltmalar ve birimler:</b> "TL" → <i>te le</i>, "5 km" → <i>beş kilometre</i>, "25°C" → <i>yirmi beş santigrat derece</i>.</li>
</ul>

<h2>Neden oluyor?</h2>
<p>Ses motorları çoğunlukla İngilizce ağırlıklı verilerle eğitiliyor ve metni okumadan önce sayıları, sembolleri ve kısaltmaları "konuşma diline" çevirme adımını Türkçe için eksik yapıyor. Yazıda ne gördüğü ile ne söylemesi gerektiği arasındaki farkı bilmiyor.</p>

<h2>Çözüm: metni sese göndermeden önce düzeltin</h2>
<p>En güvenilir yol, ses motoruna yazının kendisini değil, okunuşunu vermek. Ekranda ve altyazıda yazı aynen kalır; yalnızca sese giden metin değişir.</p>
<p>Bunun için Bar Ailesi'nin ücretsiz ve açık kaynak <a href="https://github.com/bar-ailesi/turkce-okunus-sozlugu">Türkçe Okunuş Sözlüğü</a>'nü kullanabilirsiniz. İçinde marka adları, yapay zekâ terimleri, kısaltmalar, birimler ve yer adları için 1632 satırlık bir Türkçe söyleniş tablosu ve bütün bu kuralları uygulayan küçük bir araç var:</p>
<pre><code>from okut import okut

okut("ChatGPT'ye 13.12.2026 saat 14:05'te sordum, %59 indirimle 1.250 TL ödedim.")
# çet ci pi tiye on üç aralık iki bin yirmi altı saat on dört sıfır beşte sordum,
# yüzde elli dokuz indirimle bin iki yüz elli te le ödedim.</code></pre>
<p>Kod yazmak istemiyorsanız <a href="https://bar-ailesi.github.io/turkce-okunus-sozlugu/">tarayıcıdaki deneme sayfasına</a> metninizi yapıştırın, okunuşunu görün ve ham metinle karşılaştırarak dinleyin.</p>

<h2>Son adım: sesi yayından önce kontrol edin</h2>
<p>Okunuş düzgün olsa bile ses motorları bazen cümlenin son hecesini yutar ya da sesi yarıda keser. Yüzlerce sesi tek tek dinlemek yerine <a href="https://bar-ailesi.github.io/turkce-seslendirme-denetcisi/">Türkçe Seslendirme Denetçisi</a> ile hangilerinin sorunlu olduğunu saniyeler içinde görebilirsiniz. Dosyalarınız bilgisayarınızdan çıkmaz.</p>

<h2>Kısaca</h2>
<ol>
<li>Metni yazın.</li>
<li>Türkçe Okunuş Sözlüğü ile sese gidecek okunuşa çevirin.</li>
<li>Sesi üretin.</li>
<li>Seslendirme Denetçisi ile kesik ve bozuk sesleri yakalayın.</li>
</ol>
<p>Sözlükte eksik ya da yanlış bir okunuş görürseniz <a href="https://github.com/bar-ailesi/turkce-okunus-sozlugu">GitHub'da</a> bildirin; herkes faydalansın.</p>
"""
  },
]

EK_CSS = "<style>.yazi pre{background:#0a0c1d;border:1px solid var(--cizgi);border-radius:12px;padding:16px;overflow-x:auto;font-size:.92rem;color:#cfe3ff}</style>\n"

def yaz():
    for r in REHBERLER:
        yol = f"/rehber/{r['ad']}.html"
        ld = {"@context":"https://schema.org","@type":"Article","headline":r["baslik"],"datePublished":r["tarih"],
              "description":r["ozet"],"inLanguage":"tr","author":{"@type":"Organization","name":"Bar Ailesi"},"url":KOK+yol}
        s = bas(r["kisa"] + " · Bar Ailesi Rehber", r["ozet"], yol,
                EK_CSS + f'<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>\n')
        s += f"""<main><article class="yazi">
<div class="tarih">Rehber · Türkçe seslendirme</div>
<h1>{html.escape(r['baslik'])}</h1>
{r['govde']}
<a class="geri" href="/#araclar">← Bütün araçlar</a>
</article></main>
""" + SON
        open(os.path.join(BURA, r["ad"] + ".html"), "w", encoding="utf-8").write(s)
    sm = os.path.join(BURA, "..", "sitemap.xml")
    t = open(sm, encoding="utf-8").read()
    if "<!--rehber-->" in t:
        t = t[:t.index("<!--rehber-->")] + t[t.index("<!--/rehber-->")+len("<!--/rehber-->"):].lstrip("\n")
    blok = "<!--rehber-->\n" + "".join(f"  <url><loc>{KOK}/rehber/{r['ad']}.html</loc><lastmod>{r['tarih']}</lastmod></url>\n" for r in REHBERLER) + "<!--/rehber-->\n"
    t = t.replace("</urlset>", blok + "</urlset>")
    open(sm, "w", encoding="utf-8").write(t)

if __name__ == "__main__":
    yaz()
