# MUL — Bar'ın gök evi

MUL üç bölümlü tek bir uygulamadır; hepsi aynı "☰ MUL" menüsünü ve aynı ayarları (gece modu, büyük yazı, konum) paylaşır, telefona tek uygulama olarak kurulur ve internetsiz çalışır:

- **🔭 Gök Tengri** (`/gok/`): telefonla gökyüzü haritası, yıldız kimlik kartları, Eski Türk gök bilgisi.
- **📰 Yultuz** (`/yultuz/`): her hafta kendiliğinden hesaplanan Türkçe gök bülteni.
- **🧪 Laboratuvarlar** (`/mul/#yorunge` …): aşağıda.

Ortak menü `mul-menu.js` dosyasındadır; tek uygulama bildirimi `manifest.webmanifest` (kapsam `/`). Eski bağlantılar (`/gok/`, `/yultuz/`, `/mul/#avci`) aynen çalışır.

## Laboratuvarlar

"Mul" Sümercede **yıldız** demektir; çivi yazısında üç "gök" işaretinin üst üste konmasıyla yazılır: 𒀯. Babillilerin bilinen en eski yıldız kataloğunun adı da MUL.APIN'dir.

MUL, Türkçe, ücretsiz ve açık kaynak bir etkileşimli astrofizik laboratuvarıdır. Derste projeksiyonla gösterilebilir (⛶ Derste göster), öğrenciler telefonlarından oynayabilir. İnternetsiz çalışır. Bar Ailesi'nin bir parçasıdır.

Adres: https://bar-ailesi.github.io/mul/

## Laboratuvarlar

1. **🪐 Yörüngeler (Kepler yasaları):** Büyük yarı ekseni ve basıklığı değiştir; eşit alan dilimleri, T² = a³, anlık hız (vis-viva). Merkür'den Halley kuyruklu yıldızına gerçek yörünge değerleri.
2. **⭐ Yıldızın yaşamı (HR diyagramı):** Başlangıç kütlesini seç; ana dizi ömrü (t ≈ 10 milyar yıl × M⁻²·⁵), parlaklık (L ≈ M³·⁵), dev/süperdev evreleri ve sonu: beyaz cüce, nötron yıldızı ya da kara delik. Dev evreleri ve son durum sınırları şematiktir.
3. **🕳️ Işığı büken kütle (kütleçekimsel mercek):** Nokta kütle mercek denklemi β = θ − θ_E²/θ ile her piksel gerçekten hesaplanır; merceği sürükle, Einstein halkasını ve çift görüntüyü gör. Arka plan: gökada, yıldız alanı ya da ızgara.
4. **🌌 Genişleyen evren (Hubble yasası):** Gökadalar arasındaki uzay büyür; herhangi bir gökadadan bakınca diğerleri ondan uzaklaşır. Canlı v–d grafiği, H₀ ayarı ve 1/H₀ ile kaba evren yaşı.

5. **🔭 Gezegen avcısı (gerçek NASA TESS verisi):** WASP-126, LHS 3844 ve Pi Mensae yıldızlarının TESS 1. sektör ışık eğrileri doğrudan NASA'nın MAST arşivinden (archive.stsci.edu) indirilir ve telefonda saklanır. Düşüşleri sen işaretlersin; Bar da yıldızın yavaş değişimini çıkarıp Kutu Biçimli En Küçük Kareler (BLS) yöntemiyle binlerce dönemi dener, geçişleri bulur, eğriyi katlar ve gezegenin yarıçapını hesaplar. Bulduğu dönemler yayımlanmış değerlerle karşılaştırılır (üçünde de birebir: 3,289 gün, 11,1 saat, 6,268 gün). Bilinen gezegeni olmayan bir yıldız (TIC 99738392) ve bir çift yıldız tuzağı (TOI-184) da var. Bar her sinyali üç testten geçirir: tek ve çift sıradaki düşüşlerin derinliği aynı mı, iki düşüşün ortasında ikinci bir tutulma var mı, cisim gezegen olamayacak kadar büyük mü. Sinyal belirginliği (SDE) 8'in altındaysa "gezegen bulunamadı" der.

## Doğruluk

Bağıntılar ders kitabı yaklaşımlarıdır ve sayfada açıkça belirtilmiştir. Bir hata ya da daha iyi bir anlatım önerin varsa [buradan yaz](https://github.com/bar-ailesi/bar-ailesi.github.io/issues/new?title=MUL%3A%20).

## Yol haritası

- Gezegen avcısına daha çok yıldız ve sektör
- Gök Tengri'ye astrofizik katmanı (yıldızların uzaklığı, türü, yaşı)
- Türkçe astrofizik bülteni

Lisans: MIT
