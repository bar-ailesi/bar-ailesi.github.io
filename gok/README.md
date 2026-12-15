# Gök Tengri — Telefonla gökyüzü

Telefonunu gökyüzüne tut; o yöndeki yıldızlar, gezegenler, Ay ve takımyıldızlar Türkçe adlarıyla ekranda belirsin. Eski Türklerin göğe verdiği adlar ve efsaneler de içinde. Ücretsiz, açık kaynak, tamamen internetsiz. Bar Ailesi'nin bir parçasıdır.

Adres: https://bar-ailesi.github.io/gok/

## Ne yapar?

- **📱 Telefonu göğe tut:** Telefonun pusulası ve yön sensörüyle, telefonu nereye tutarsan gökyüzünün o parçasını gösterir. Sensörü olmayan cihazlarda parmağınla kaydırıp iki parmakla yakınlaştırırsın.
- **Gezegenler, Ay ve Güneş:** Gerçek zamanlı yerleri; dokununca uzaklık, doğuş-batış saatleri, Ay'ın evresi.
- **2300'den fazla yıldız ve 88 takımyıldız:** Türkçe takımyıldız adları ve çizgileri, yıldızların geleneksel Türkçe adları (Akyıldız, Kutup Yıldızı, Akrep Yüreği…), parlaklık ve renk bilgisi.
- **✨ Yıldızın kimliği:** Bir yıldıza dokununca kaç ışık yılı uzakta olduğu, şu an gördüğün ışığın hangi yıl yola çıktığı (ve o sıralarda dünyada ne olduğu), türü (ana dizi, dev, süperdev, beyaz cüce), yüzey sıcaklığı, Güneş'e göre ışık gücü ve büyüklüğü, küçük bir Hertzsprung–Russell diyagramında yeri.
- **Eski Türk gök bilgisi:** Temir Kazık (Kutup Yıldızı), ona bağlı Ak Boz At ile Kök Boz At, onları çalmaya çalışan Yedigen / Yedi Karakçı (Büyük Ayı), Ülker, Çolpan (Venüs), Kün (Güneş).
- **🔭 Bul:** Şu an ufkun üstündeki gezegenleri ve parlak yıldızları listeler; birine dokununca yeşil ok seni ona götürür.
- **Zaman:** ±1 saat ile ileri geri gidip gökyüzünün nasıl döndüğünü gör.
- **🔴 Gece görüşü:** Gözün karanlığa alışkınlığını bozmamak için ekranı kırmızıya çevirir.
- **📍 Konumum:** Bulunduğun yere göre hesaplar (varsayılan İstanbul).

## Kaynaklar ve doğruluk

- Gezegen, Ay ve Güneş konumları [Astronomy Engine](https://github.com/cosinekitty/astronomy) (MIT, Don Cross) ile hesaplanır.
- Yıldızlar ve takımyıldızlar [d3-celestial](https://github.com/ofrohn/d3-celestial) verisinden (BSD-3, Olaf Frohn; Hipparcos kataloğu) alınmıştır; lisansı `LICENSE-d3-celestial.txt` dosyasındadır.
- Yıldız uzaklıkları, tayf türleri ve mutlak parlaklıklar [HYG Veritabanı](https://github.com/astronexus/HYG-Database) v4.1'den (David Nash, CC BY-SA 4.0; `gok-fizik.js`, lisansı `LICENSE-HYG.txt`) alınmıştır. Sıcaklık renk indeksinden (Ballesteros 2012), ışık gücü bolometrik düzeltmeyle (Flower 1996), büyüklük Stefan–Boltzmann yasasıyla hesaplanır; değerler yaklaşıktır. 300 parsekten uzak yıldızların uzaklıkları belirsizdir.
- Telefon pusulaları birkaç derece şaşabilir; telefonu metal eşyalardan uzak tut, gerekirse havada 8 çizerek pusulayı kalibre et.
- Eski Türk adları ve efsaneler Türk halklarının (özellikle Kazak, Kırgız ve Anadolu) geleneklerinden derlenmiştir; yörelere göre farklı anlatımları vardır.

⚠️ Güneş'e asla doğrudan, dürbünle ya da teleskopla bakma.

Lisans: MIT (kod). `gok-fizik.js` verisi CC BY-SA 4.0.
