# Körüg — Bu mesaj sahte mi?

"Körüg" Eski Türkçede **gözcü** demektir. Körüg, Türkçe dolandırıcılık mesajlarını ve sahte sayfaları yakalamaya çalışan ücretsiz, açık kaynak bir araçtır. Bar Ailesi'nin bir parçasıdır.

**Hiçbir veri dışarı gönderilmez.** Bütün kontrol senin telefonunda ya da bilgisayarında yapılır, internet olmadan da çalışır.

## Telefon ve tarayıcı sürümü

Adres: https://bar-ailesi.github.io/korug/

- Şüpheli SMS, WhatsApp veya e-posta mesajını yapıştır; risk seviyesini, nedenlerini, mesajdaki linkleri ve ne yapman gerektiğini gösterir.
- Android'de Chrome ile açıp **Yükle / Ana ekrana ekle** dersen uygulama gibi kurulur ve internetsiz açılır.
- Kurduktan sonra herhangi bir mesajı, yazıyı ya da **ekran görüntüsünü** **Paylaş → Körüg** ile doğrudan kontrol edebilirsin.
- **📷 Ekran görüntüsü / QR kod:** Mesajın ekran görüntüsünü ya da bir QR kodun fotoğrafını ver; Körüg yazıyı okur, QR'ın içindeki adresi çıkarır ve kontrol eder. Okuma da telefonda yapılır (Türkçe okuyucu ilk kullanımda bir kez indirilir, sonra internetsiz çalışır).
- **👨‍👩‍👧 Aileme uyar kartı:** Sahte çıkan mesaj için "Dikkat: sahte mesaj" kartı hazırlar; tek dokunuşla aile grubuna paylaşılır.
- **🔊 Sesli oku** ve **Aa Büyük yazı:** Sonucu sesli söyler, yazıları büyütür. Büyüklerimiz için.

Yakaladıkları: acele ettirme, şifre/kart/kod isteme, "yanlışlıkla kod gitti" tuzağı, sahte ödül ve iade, küçük ödeme isteme (gümrük, adres eksik), sahte savcı/polis, "kimseye söyleme", "anne numaram değişti", kolay kazanç ve yatırım tuzakları, sahte Instagram telif mesajları; kısaltılmış linkler, şüpheli uzantılar, kurum taklidi adresler, APK indirtme.

## Chrome eklentisi (bilgisayar)

Sen gezerken kendiliğinden çalışır:

- Kurum taklidi giriş/ödeme sayfalarında üstte uyarı gösterir.
- Sahte "PDF indir / dönüştür / hemen indir" reklamlarının üstünü kapatır.
- "Telefonunuz enfekte, virüs bulundu" gibi sahte uyarı sayfalarını işaretler.
- Şüpheli linkleri işaretler, tıklayınca önce uyarır.
- Sağ tık → **Körüg ile kontrol et** (seçili yazı ya da link).

Kurulum: [Korug-Chrome-Eklentisi.zip](Korug-Chrome-Eklentisi.zip) dosyasını indir, bir klasöre çıkar. Chrome'da `chrome://extensions` → sağ üstte **Geliştirici modu** → **Paketlenmemiş öğe yükle** → klasörü seç. Kaynak kodu `eklenti/` klasöründedir.

## Önemli

Körüg kalıplara bakarak karar verir, kesin hüküm vermez ve her tuzağı yakalayamaz. "Düşük" çıksa bile emin değilsen göndereni **kendi bildiğin resmi numaradan** ara. Bankalar, devlet kurumları ve kargo firmaları şifreni ya da telefonuna gelen kodu asla istemez.

Para gönderdiysen ya da bilgi verdiysen hemen bankanı ara, kartını kapattır; ardından polise veya savcılığa başvur. Zararlı linkleri USOM'a (usom.gov.tr) bildirebilirsin.

Yeni bir dolandırıcılık mesajı gördüysen ya da Körüg yanlış karar verdiyse [buradan yaz](https://github.com/bar-ailesi/bar-ailesi.github.io/issues/new?title=K%C3%B6r%C3%BCg%3A%20). Bar okuyacak.

Lisans: MIT. Yazı okuma için [Tesseract.js](https://github.com/naptha/tesseract.js) (Apache 2.0), QR okuma için [jsQR](https://github.com/cozmo/jsQR) (Apache 2.0) kullanılır; lisansları `vendor/` klasöründedir.
