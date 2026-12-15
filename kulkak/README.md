# Kulkak — Canlı Altyazı

"Kulkak" Eski Türkçede **kulak** demektir. Kulkak, işitme engelliler ve az duyanlar için ücretsiz, açık kaynak bir canlı altyazı aracıdır. Bar Ailesi'nin bir parçasıdır.

Adres: https://bar-ailesi.github.io/kulkak/

## Ne yapar?

- **Dinler ve yazar:** Konuşulanı ekrana büyük harflerle yazar. Doktorda, bankada, aile sofrasında konuşulanı okuyarak takip edebilirsin.
- **Sen de cevap verirsin:** Alttaki kutuya yazdığın, karşındakine tam ekran büyük harflerle gösterilir ve sesli okunur.
- **Yazı boyutu ve ekran:** A+ / A− ile yazıyı büyütüp küçült, ◐ ile açık ya da koyu ekran seç. Ayarlar hatırlanır.
- **Ekran kapanmaz:** Dinlerken telefonun ekranı kararmaz.
- **Kaydet / Kopyala:** Konuşmanın yazılı dökümünü saatleriyle saklayabilirsin.
- **📁 Ses kaydını yazıya çevir:** WhatsApp sesli mesajını, ses kaydını ya da videoyu yazıya çevirir. Telefona kurduysan WhatsApp'ta sesli mesaja **uzun bas → Paylaş → Kulkak** demen yeterli. Çeviri tamamen cihazda yapılır ([Whisper](https://github.com/openai/whisper) modeli, [Transformers.js](https://github.com/huggingface/transformers.js) ile); ses kaydın hiçbir yere gönderilmez. Model ilk kullanımda bir kez Hugging Face'ten indirilir (birkaç yüz MB olabilir), sonra internetsiz çalışır. Metne dokunup düzeltebilir, zamanlarıyla gösterebilir, kopyalayıp paylaşabilirsin.
- **Diller:** Türkçe, İngilizce, Arapça, Almanca, Rusça, Fransızca.
- Android'de Chrome ile açıp **Yükle / Ana ekrana ekle** dersen uygulama gibi kurulur.

## Gizlilik

Kulkak'ın kendi sunucusu yoktur, konuşmaları saklamaz ve hiçbir yere göndermez. **Ses kaydı çevirisi** tamamen cihazda yapılır. **Canlı altyazıda** konuşmayı yazıya çevirme işini telefonun tarayıcısı yapar; Chrome'da bu genellikle Google'ın konuşma tanıma hizmetiyle olur, bu yüzden dinleme sırasında internet gerekir. Döküm yalnızca sen "Kaydet" dersen cihazına kaydedilir.

## Bilinen sınırlar

- Gürültülü ortamlarda ve birden çok kişi aynı anda konuşurken hatalar artar.
- Kim konuştuğunu ayırt etmez.
- Konuşma tanıma tarayıcıya bağlıdır: Android'de Chrome, iPhone'da Safari önerilir.

Önerin ya da hata bildirimin varsa [buradan yaz](https://github.com/bar-ailesi/bar-ailesi.github.io/issues/new?title=Kulkak%3A%20).

Lisans: MIT. Transformers.js (Apache 2.0) lisansı `vendor/` klasöründedir.
