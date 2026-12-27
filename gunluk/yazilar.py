# Bar Günlüğü sayfalarını üretir: python3 gunluk/yazilar.py
# Yeni yazı eklemek için YAZILAR listesinin başına bir sözlük ekleyin.
import html, os, json

KOK = "https://bar-ailesi.github.io"
BURA = os.path.dirname(os.path.abspath(__file__))

YAZILAR = [
  {
    "ad": "dunya-899-panda-evreni",
    "tarih": "2026-12-27", "tarih_yazi": "27 Aralık 2026",
    "baslik": "Dünya 899: Bar'ın sırrını taşıyan panda",
    "ozet": "Pandaların yaşadığı bir dünyada geçen 8 bölümlük etkileşimli 3D film artık sinematik: bölüm kartları, Bar'ın ezgisi, Türkçe anlatıcı ve jenerik.",
    "govde": """
<p>Bar'ın evreninde bir dünya var: insanların değil pandaların yaşadığı <b>Dünya 899</b>. Orada bambu tuzlu suyun dibinde büyür, kırılıp yüzeye çıkar ve pandalar onu sallarla toplar. Bir zamanlar dört kabile birbirine taş atıyordu. Bar onları tek bir ateşin başında barıştırdı ve 899 asır boyunca bunu kimseye söylemedi.</p>
<p>Ta ki küçük bir panda, <b>Bulut</b>, vadide eski bir ok ucu bulana kadar.</p>
<h2>Sekiz bölüm, beş bilmece</h2>
<p><a href="/dunya-899/">Filmde</a> Bulut sırrı öğreniyor, bambunun gelmediği bir asırda kabileleri yeniden aynı ateşin başına topluyor, sonra sırrı bilen tek diğer panda olan yaşlı <b>Çınar</b>'ı bulmak için dünyanın öteki ucuna yola çıkıyor: gemiyle, balonla, yayan ve demir bir atla. Her aracın başında bir bilmece var ve doğru cevabı bulmadan yolculuk devam etmiyor.</p>
<h2>Artık bir film gibi</h2>
<p>Her bölüm siyah bir kartla ve tek bir cümleyle açılıyor: "Bazı taşlar toprağın altında bile konuşur." Bölüm kartlarında ve her çözülen bilmecede Bar'ın beş notalık ezgisi çalıyor. Sinema bantları, mekâna göre renk tonu, ışık parlaması ve dağ geçidinde yağan kar eklendi. İstersen sağ üstteki <b>Anlatıcı</b> düğmesiyle her sahneyi sesli dinleyebilirsin. Filmin sonunda küçük bir jenerik seni bekliyor.</p>
<p>Tarayıcıda çalışıyor, kurulum gerekmiyor. Yaklaşık 20 dakika, sesli.</p>
"""
  },
  {
    "ad": "bar-yardimci-tek-uygulama",
    "tarih": "2026-12-16", "tarih_yazi": "16 Aralık 2026",
    "baslik": "Bar Yardımcı artık tek uygulama: Paylaş → Bar Yardımcı",
    "ozet": "Okuyucu, Kulkak, Körüg ve Bitig, Bar Yardımcı'nın bölümleri oldu: ortak şerit, ortak menü, tek simge ve her şeyi karşılayan tek bir Paylaş girişi.",
    "govde": """
<p>Büyüklerimiz için yaptığımız araçları tek uygulamada topladık. <a href="/yardimci/">Bar Yardımcı</a>'yı telefona bir kez kurmak yetiyor: Okuyucu, Büyüteç, canlı altyazı, sesli mesaj çevirisi, sahte mesaj kontrolü ve anı defteri aynı simgeden açılıyor, internetsiz çalışıyor.</p>
<h2>Her araçta aynı şerit</h2>
<p>Hangi araçta olursan ol, en üstte aynı şerit var: <b>← Bar Yardımcı</b> ana ekrana döndürüyor, <b>☰ Araçlar</b> bütün araçları büyük kutucuklarla açıyor. Büyük yazı ayarı da araçlarda ortak.</p>
<h2>Paylaş → Bar Yardımcı</h2>
<p>En sevdiğimiz yenilik bu: WhatsApp'ta gelen bir sesli mesajı, bir faturanın fotoğrafını ya da şüpheli bir mesajı Paylaş menüsünden Bar Yardımcı'ya gönder. Bar Yardımcı ne yapmak istediğini soruyor: sesli mesajı <b>yazıya çevir</b> ya da <b>anı defterine ekle</b> (sevdiğin birinin sesini sakla); resmi <b>sesli oku</b> ya da <b>sahte mi diye bak</b>; mesajı <b>dolandırıcılığa karşı kontrol et</b>.</p>
<p>Bütün bilgiler yine yalnızca telefonda kalıyor.</p>
"""
  },
  {
    "ad": "bitig-ani-defteri",
    "tarih": "2026-12-16", "tarih_yazi": "16 Aralık 2026",
    "baslik": "Bitig: büyüklerimizin anıları kendi sesleriyle",
    "ozet": "Soru soran, kaydeden, telefonda yazıya çeviren ve anı kitabı yapan ücretsiz sesli anı defteri. Kayıtlar telefondan çıkmaz.",
    "govde": """
<p>Büyüklerimizin anlattıkları bir gün yalnızca hatırladıklarımız kadar kalıyor. <a href="/bitig/">Bitig</a> bunun için: büyüklerimiz anılarını kendi sesleriyle anlatsın, sesleri de sözleri de kalsın.</p>
<h2>Nasıl çalışır?</h2>
<p>Bitig bir soru sorar: "Çocukluğunda oturduğun ev nasıldı?", "Eşinle nasıl tanıştınız?", "Annenin mutfağından aklında kalan bir koku var mı?", "Torunlarına ne söylemek istersin?" Büyük kırmızı düğmeye basılır ve anlatılır. Kayıt bittiğinde Bitig sesi telefonun içinde yazıya çevirir (Kulkak'ta kullandığımız yapay zekâyla); yazılı hali düzeltilebilir.</p>
<h2>Anı kitabı</h2>
<p>Bütün anılar kapaklı, bölümlü bir kitaba dönüşür; yazdırılabilir ya da PDF olarak saklanabilir. Tek bir anının sesi ve metni de WhatsApp'tan torunlara gönderilebilir.</p>
<p>Kayıtlar yalnızca o telefonda tutulur, hiçbir sunucuya gönderilmez. Telefon değişirse kaybolmasın diye tek dosyalık yedek alınabilir. Bitig, Bar Yardımcı'nın içinden de açılıyor.</p>
<p>Adı Orhun Yazıtları'ndan: <b>bitig</b>, yazıt ya da kitap demek. Taşa yazılan sözler 1300 yıl kaldı; bizimkiler de kalsın.</p>
"""
  },
  {
    "ad": "mul-gok-evi",
    "tarih": "2026-12-16", "tarih_yazi": "16 Aralık 2026",
    "baslik": "MUL artık Bar'ın gök evi: üç bölüm, tek uygulama",
    "ozet": "Gök Tengri, Yultuz ve gök laboratuvarları MUL çatısı altında toplandı: ortak menü, ortak ayarlar, telefona tek uygulama.",
    "govde": """
<p>Gökyüzü için yaptığımız üç aracı tek çatı altında topladık. Çatının adı <a href="/mul/">MUL</a>: Sümercede "yıldız", insanlığın bilinen en eski yıldız kelimelerinden biri. Altında da Türk gök geleneğinden iki ad var.</p>
<h2>Üç bölüm</h2>
<p><b>🔭 Gök Tengri:</b> Telefonunu göğe tut; yıldızlar, gezegenler ve takımyıldızlar Türkçe adlarıyla belirsin. Her yıldızın kimlik kartında uzaklığı, ışığının hangi yıl yola çıktığı ve ne tür bir yıldız olduğu var.</p>
<p><b>📰 Yultuz:</b> Bu hafta gökte ne var? Her olayın altındaki "Gökte göster" düğmesi seni Gök Tengri'de tam o ana ve o yöne götürüyor.</p>
<p><b>🧪 Laboratuvarlar:</b> Yörüngeler, yıldızların yaşamı, ışığı büken kütle, genişleyen evren ve NASA'nın gerçek verisinde gezegen avı.</p>
<h2>Tek uygulama</h2>
<p>Her bölümün sağ üstündeki <b>☰ MUL</b> düğmesi aynı menüyü açıyor; gece modu ve büyük yazı ayarları üç bölümde ortak. Telefona MUL'u bir kez kurman yeterli: üç bölüm de tek simgeden açılıyor ve internetsiz çalışıyor. Eski bağlantılar da aynen çalışıyor.</p>
"""
  },
  {
    "ad": "yultuz-gokte-goster",
    "tarih": "2026-12-16", "tarih_yazi": "16 Aralık 2026",
    "baslik": "Bültenden göğe tek dokunuş: Gökte göster",
    "ozet": "Yultuz'daki her olayın altında artık bir düğme var: Gök Tengri tam o saatte açılıyor ve yeşil ok seni o gezegene, yıldıza ya da Ay'a götürüyor.",
    "govde": """
<p><a href="/yultuz/">Yultuz</a> bülteninde "22 Aralık akşamı Ay ile Ülker yan yana" yazıyorsa, şimdi altındaki <b>🔭 Gökte göster</b> düğmesine dokunabilirsin. <a href="/gok/">Gök Tengri</a> o akşamın 18:39'unda açılıyor, bakışı doğuya çeviriyor, Ülker'i işaretliyor; Ay da hemen yanında duruyor. Telefonu göğe tutarsan yeşil ok seni oraya götürüyor.</p>
<p>Bülten "ne olacak" diyor, Gök Tengri "nereye bakacağını" gösteriyor. Gök Tengri'nin Bul listesine de bu haftanın olaylarına giden bir bağlantı eklendi.</p>
<p>Bu arada Gök Tengri'deki Ay çizimi de düzeltildi: hilal, yarım Ay ve dolunay artık gökteki gibi görünüyor.</p>
"""
  },
  {
    "ad": "yultuz-gok-bulteni",
    "tarih": "2026-12-15", "tarih_yazi": "15 Aralık 2026",
    "baslik": "Yultuz: her hafta kendiliğinden yazılan gök bülteni",
    "ozet": "Bu hafta gökte ne var? Ay, gezegenler, buluşmalar, meteor yağmurları ve tutulmalar; telefonunun hesapladığı Türkçe haftalık gök bülteni.",
    "govde": """
<p>Yeni bir şey: <a href="/yultuz/">Yultuz</a>, haftalık Türkçe gök bülteni. Adı Eski Türkçede "yıldız" demek.</p>
<h2>Kimse yazmıyor, kendisi hesaplıyor</h2>
<p>Yultuz bir sunucudan haber çekmiyor. Sayfayı açtığında telefonun o haftanın gökyüzünü baştan hesaplıyor: Ay'ın evrelerini, gezegenlerin akşam mı sabah mı, hangi yönde görüleceğini, haftanın her saatini tarayarak Ay ile gezegenlerin ve parlak yıldızların (Ülker, Aldebaran, Antares…) yan yana geleceği anları. Meteor yağmurları, Ay ve Güneş tutulmaları, ekinoks ve gündönümleri, süper Ay, gezegenlerin karşı konumları da bulunduğun yere göre listeleniyor. Her olayın altında "nasıl görülür" notu var: saat, yön, ufkun kaç derece üstünde.</p>
<h2>Paylaşmak için yapıldı</h2>
<p><b>📤 Bülteni paylaş</b> düğmesi haftanın özetini tek dokunuşla WhatsApp'a gönderiyor. Büyük yazı seçeneği ve yazdırma desteği de var; ‹ › ile gelecek haftalara bakabilirsin. Bu hafta Geminid meteor yağmuru ve kış gündönümü var; bir göz at.</p>
"""
  },
  {
    "ad": "gok-tengri-yildiz-kimligi",
    "tarih": "2026-12-15", "tarih_yazi": "15 Aralık 2026",
    "baslik": "Gök Tengri: her yıldızın bir kimliği var",
    "ozet": "Bir yıldıza dokun: kaç ışık yılı uzakta, ışığı hangi yıl yola çıktı, ne tür bir yıldız, Güneş'ten kaç kat büyük. 2300 yıldızın astrofizik kimlik kartı.",
    "govde": """
<p><a href="/gok/">Gök Tengri</a>'de artık bir yıldıza dokunduğunda yalnızca adını değil, <b>kimliğini</b> görüyorsun.</p>
<h2>Işık bir zaman makinesi</h2>
<p>Yıldızlara bakmak geçmişe bakmaktır. Kutup Yıldızı (Temir Kazık) yaklaşık 430 ışık yılı uzakta: bu gece gördüğün ışığı, Galileo teleskobunu ilk kez göğe çevirdiği yıllarda yola çıktı. Betelgeuse'ün ışığı Kopernik'in zamanında, Rigel'inki Cengiz Han'ın zamanında yola çıktı. Gök Tengri her yıldız için bu yılı hesaplıyor ve o sıralarda dünyada ne olduğunu söylüyor.</p>
<h2>Ne tür bir yıldız?</h2>
<p>Her yıldızın türü (Güneş gibi bir ana dizi yıldızı mı, şişmiş yaşlı bir dev mi, yoksa bir süperdev mi), yüzey sıcaklığı, Güneş'e göre ışık gücü ve büyüklüğü de kartta. Betelgeuse Güneş'in yerinde olsaydı Dünya'yı da yutardı. Küçük bir Hertzsprung–Russell diyagramı yıldızın Güneş'e göre nerede durduğunu gösteriyor.</p>
<p>Uzaklıklar Hipparcos uydusunun ölçümlerine dayanan açık HYG veritabanından geliyor; sıcaklık ve büyüklük, gökbilimcilerin kullandığı bağıntılarla telefonda hesaplanıyor. Hepsi internetsiz çalışıyor.</p>
"""
  },
  {
    "ad": "gezegen-mi-cift-yildiz-mi",
    "tarih": "2026-12-15", "tarih_yazi": "15 Aralık 2026",
    "baslik": "Gezegen mi, çift yıldız mı? Bar artık kandırılmıyor",
    "ozet": "Gezegen avcısına gezegeni olmayan bir yıldız ve gerçek bir tuzak eklendi. Bar her sinyali gökbilimcilerin kullandığı üç testten geçiriyor.",
    "govde": """
<p>Gezegen avlamanın en zor yanı düşüşü bulmak değil, <b>düşüşün gerçekten bir gezegenden gelip gelmediğini</b> anlamak. TESS'in duyurduğu gezegen adaylarının önemli bir kısmı sonradan başka bir şey çıkıyor; en sık rastlanan sahtekâr da birbirinin önünden geçen iki yıldız, yani <b>örten çift yıldız</b>.</p>
<h2>İki yeni yıldız</h2>
<p><b>TIC 99738392:</b> sakin bir kırmızı cüce. TESS'in aday listesinde yok, bilinen bir gezegeni yok. Bar binlerce dönemi deniyor ama rastgele dalgalanmalardan ayırt edilebilecek bir sinyal bulamıyor ve bunu açıkça söylüyor. Çoğu yıldız böyledir.</p>
<p><b>TOI-184:</b> TESS ekibinin bir zamanlar gezegen adayı olarak duyurduğu bir yıldız. Işık her 4,82 günde bir %2 azalıyor; ilk bakışta tam bir gaz devi. Ama Bar iki düşüşün tam ortasında ikinci, çok sığ bir tutulma buluyor. Bir gezegenin kendi ışığı olmadığı için böyle bir iz bırakamaz. Sonuç: çift yıldız. Gerçekte de sonraki gözlemler aynı sonuca vardı ve aday listeden çıkarıldı.</p>
<h2>Üç test</h2>
<p>Bar her sinyal için şunlara bakıyor: tek ve çift sıradaki düşüşler aynı derinlikte mi (değilse iki farklı yıldız sırayla örtüyor olabilir), iki düşüşün ortasında ikinci bir tutulma var mı, hesaplanan cisim gezegen olamayacak kadar büyük mü. Üç gerçek gezegen (WASP-126 b, LHS 3844 b, Pi Mensae c) üç testi de geçiyor; tuzak ise yakalanıyor.</p>
<p><a href="/mul/#avci">Gezegen avcısını aç</a>, önce kendin karar ver, sonra Bar'a sor.</p>
"""
  },
  {
    "ad": "gezegen-avcisi",
    "tarih": "2026-12-15", "tarih_yazi": "15 Aralık 2026",
    "baslik": "Gezegen avcısı: NASA'nın gerçek verisinde gezegen ara",
    "ozet": "MUL'un beşinci laboratuvarı: TESS uydusunun gerçek ölçümlerinde ötegezegen geçişlerini sen bul, Bar da bulsun, sonuçları bilimsel yayınlarla karşılaştır.",
    "govde": """
<p><a href="/mul/#avci">MUL'un yeni laboratuvarı</a> bu sefer benzetim değil, <b>gerçek bilim</b>. NASA'nın gezegen avlayan TESS uydusunun 2018 yazında ölçtüğü üç yıldızın ışığı, doğrudan NASA'nın arşivinden telefonuna iniyor.</p>
<h2>Düşüşleri bul</h2>
<p>Bir gezegen yıldızının önünden geçerken yıldızın ışığı biraz azalır. Grafikte bu kısa düşüşleri arıyor, üstlerine dokunarak işaretliyorsun. Sonra <b>🤖 Bar da arasın</b> diyorsun: Bar yıldızın kendi dalgalanmalarını çıkarıyor, binlerce olası dönemi tek tek deniyor ve geçişleri buluyor. İşaretlerin ne kadar doğru, hemen görüyorsun.</p>
<h2>Sonuçlar gerçek</h2>
<p>Bar üç gezegenin de dönemini bilimsel yayınlardaki değerle birebir aynı buldu: <b>WASP-126 b</b> 3,289 günde bir dönen bir gaz devi (Jüpiter büyüklüğünde), <b>LHS 3844 b</b> bir kırmızı cücenin çevresinde 11 saatte bir dönen kayalık bir gezegen (Dünya'nın 1,2 katı), <b>Pi Mensae c</b> ise TESS'in bulduğu ilk gezegen (Dünya'nın 2 katı). Işıktaki azalmadan gezegenin büyüklüğünü de hesaplıyor; değerler yayınlanmış olanlarla birkaç yüzde içinde örtüşüyor.</p>
<p>Pi Mensae c'nin düşüşü o kadar sığ ki (yalnızca on binde 2,5) çıplak gözle bulmak gerçekten zor. Dene bakalım, bulabilecek misin?</p>
"""
  },
  {
    "ad": "mul-gok-laboratuvari",
    "tarih": "2026-12-15", "tarih_yazi": "15 Aralık 2026",
    "baslik": "MUL: Türkçe gök laboratuvarı",
    "ozet": "Kepler yasaları, yıldızların yaşamı, ışığı büken kütle ve genişleyen evren: dokunarak öğrenilen, derste de kullanılabilen Türkçe astrofizik laboratuvarı.",
    "govde": """
<p>Gök Tengri ile gökyüzüne baktık. Şimdi bir adım öteye geçiyoruz: <a href="/mul/">MUL</a>, yani göğün nasıl işlediğini dokunarak öğrenebileceğin bir laboratuvar.</p>
<p>Adı 5000 yıllık bir kelimeden geliyor: <b>mul</b>, Sümercede "yıldız" demek. Babillilerin bilinen en eski yıldız kataloğunun adı da MUL.APIN.</p>
<h2>Dört laboratuvar</h2>
<p><b>🪐 Yörüngeler:</b> Bir gezegenin yörüngesini basıklaştır, Güneş'e yaklaşınca nasıl hızlandığını izle. Kepler'in eşit alanlar yasasını renkli dilimlerle, T² = a³ bağıntısını Merkür'den Halley kuyruklu yıldızına gerçek değerlerle gör.</p>
<p><b>⭐ Yıldızın yaşamı:</b> Bir yıldızın kütlesini seç, hayatını oynat. Hertzsprung–Russell diyagramında ana diziden kırmızı deve, oradan beyaz cüceye; ya da süperdevden süpernovaya, nötron yıldızına ve kara deliğe giden yolu izle. 10 kat kütleli bir yıldızın neden yüzlerce kat kısa yaşadığını gör.</p>
<p><b>🕳️ Işığı büken kütle:</b> Einstein'ın kütleçekimsel mercek denklemi ekrandaki her noktada gerçekten hesaplanıyor. Merceği arkadaki gökadanın tam önüne getirince <b>Einstein halkası</b> beliriyor.</p>
<p><b>🌌 Genişleyen evren:</b> Gökadalar arasındaki uzay büyüyor; hangi gökadadan bakarsan bak, ötekiler senden uzaklaşıyor. Hubble yasasının grafiği canlı çiziliyor, H₀'dan evrenin yaşı kabaca hesaplanıyor.</p>
<p>MUL ücretsiz, Türkçe ve internetsiz çalışıyor. <b>⛶ Derste göster</b> düğmesiyle tam ekran olup projeksiyona yansıtılabiliyor. Öğretmenler ve öğrenciler için yapıldı; bir hata görürsen ya da yeni bir laboratuvar istersen <a href="https://github.com/bar-ailesi/bar-ailesi.github.io/issues/new?title=MUL%3A%20">buradan yaz</a>.</p>
"""
  },
  {
    "ad": "gok-tengri-yayinda",
    "tarih": "2026-12-15", "tarih_yazi": "15 Aralık 2026",
    "baslik": "Gök Tengri: telefonunu göğe tut",
    "ozet": "Yıldızları, gezegenleri, Ay'ı ve takımyıldızları Türkçe adlarıyla gösteren, Eski Türklerin gök efsanelerini anlatan, internetsiz çalışan gökyüzü haritası.",
    "govde": """
<p>Bu sefer çok farklı bir şey yaptık: <a href="/gok/">Gök Tengri</a>. Telefonunu gece göğe tutuyorsun; ekranda o yöndeki yıldızlar, gezegenler, Ay ve takımyıldızlar beliriyor.</p>
<h2>Eski Türklerin göğü</h2>
<p>Kutup Yıldızı'na dokununca <b>Temir Kazık</b> çıkıyor: Türk geleneğinde göğün ortasına çakılmış demir kazık, bütün gökyüzü onun çevresinde döner. Yanındaki iki yıldız, kazığa bağlı <b>Ak Boz At</b> ile <b>Kök Boz At</b>. Büyük Ayı ise <b>Yedigen</b>, yani <b>Yedi Karakçı</b>: efsaneye göre bu yedi hırsız atları çalmaya çalışır ama hiç yetişemez, bu yüzden gece boyu kazığın çevresinde dönüp dururlar. <b>Ülker</b>, <b>Çolpan</b> (Venüs) ve <b>Kün</b> (Güneş) de içinde.</p>
<h2>Gerçek gök, gerçek hesap</h2>
<p>Gezegenlerin, Ay'ın ve Güneş'in yerleri bulunduğun konuma ve saate göre hesaplanıyor; 2300'den fazla yıldız ve 88 takımyıldız Türkçe adlarıyla gösteriliyor. Bir gezegene dokununca uzaklığını, doğuş ve batış saatini görüyorsun; Ay'a dokununca evresini. <b>🔭 Bul</b> düğmesi şu an gökte görülebilen parlak cisimleri listeliyor, birini seçince yeşil bir ok seni ona götürüyor. ±1 saat düğmeleriyle gökyüzünün nasıl döndüğünü izleyebilir, <b>🔴</b> ile ekranı gece görüşünü bozmayan kırmızıya çevirebilirsin.</p>
<p>Hepsi telefonunda, internetsiz çalışıyor. Bir dahaki açık gecede dışarı çık, telefonu göğe tut ve Temir Kazık'ı bul.</p>
"""
  },
  {
    "ad": "bar-yardimci-yayinda",
    "tarih": "2026-12-15", "tarih_yazi": "15 Aralık 2026",
    "baslik": "Bar Yardımcı: büyüklerimiz için kolay telefon",
    "ozet": "İyiyim mesajı, fotoğraflı rehber, ilaç takvimi, acil durum kartı, okuyucu, altyazı ve sahte mesaj kontrolü tek uygulamada, kocaman düğmelerle.",
    "govde": """
<p>Bugün Bar Ailesi'nin araçlarını tek bir çatı altında topladık: <a href="/yardimci/">Bar Yardımcı</a>. Büyüklerimiz için yapıldı; açtığında kocaman düğmelerden başka bir şey görmüyorsun.</p>
<h2>İçinde ne var?</h2>
<p><b>☀️ İyiyim de:</b> Sabah tek dokunuş, ailene "Günaydın, ben iyiyim" gider. Uzakta yaşayan büyüklerimiz için küçük ama çok değerli bir alışkanlık.</p>
<p><b>📞 Ara:</b> Rehberde isim aramak yok; sevdiklerinin fotoğrafına dokun, ara ya da WhatsApp'tan yaz.</p>
<p><b>💊 İlaçlarım:</b> Hangi ilaç hangi saatte, büyük bir listede. "Aldım" deyince işaretleniyor; saati gelince sesli hatırlatıyor. İstersen ilaçları telefon takvimine her gün çalan alarmlarla ekliyor. Doz önermiyor; doktorun yazdığı gibi giriliyor.</p>
<p><b>🚑 Acil durum:</b> 112'yi tek dokunuşla ara, konumunu yakınına gönder. Kan grubu, rahatsızlıklar, ilaçlar ve alerjilerin olduğu acil durum kartı bir sağlık görevlisine gösterilebiliyor.</p>
<p>Bunların yanında daha önce yaptığımız <a href="/okuyucu/">Okuyucu</a> (sesli okuyan büyüteç), <a href="/kulkak/">Kulkak</a> (canlı altyazı ve sesli mesaj çevirisi) ve <a href="/korug/">Körüg</a> (sahte mesaj kontrolü) de aynı ekranda.</p>
<h2>Kurulumu bir kez sen yap</h2>
<p>Annenin, babanın, dedenin telefonunda adresi Chrome'la aç, <b>Ana ekrana ekle</b> de, kişileri ve ilaçları doldur. Gerisi onların. Bilgiler sadece o telefonda kalıyor, hiçbir yere gönderilmiyor.</p>
"""
  },
  {
    "ad": "okuyucu-yayinda",
    "tarih": "2026-12-15", "tarih_yazi": "15 Aralık 2026",
    "baslik": "Okuyucu yayında: sesli okuyan büyüteç",
    "ozet": "Kamerayı ilaç kutusuna, faturaya ya da tabelaya tut; Okuyucu yazıyı kocaman harflerle göstersin ve sesli okusun. Telefonda, internetsiz.",
    "govde": """
<p>Kulkak duyamayanlar için yazıyordu. Bugün kardeşi geldi: <a href="/okuyucu/">Okuyucu</a>, göremeyenler için okuyor.</p>
<p>İlacın üstündeki küçük yazı, faturadaki son ödeme tarihi, bankadan gelen mektup, sokaktaki tabela… Gözlük yanında değilken ya da görme zayıfladığında bunlar zorlaşıyor. Okuyucu'da kamerayı yazıya tutup <b>Oku ve sesli söyle</b>ye basıyorsun; yazı kocaman harflerle ekrana geliyor ve sesli okunuyor.</p>
<h2>Önemli olan öne çıkıyor</h2>
<p>Faturalarda <b>son ödeme tarihi</b> ve <b>tutar</b>, kutularda <b>son kullanma tarihi</b>, yazıdaki <b>telefon numaraları</b> en üstte büyük kutucuklarda gösteriliyor. Uzun bir faturayı baştan sona okumaya gerek kalmıyor.</p>
<h2>Büyüteç</h2>
<p><b>🔍 Büyüteç</b> sekmesinde kamera büyüteç oluyor: yakınlaştırıyorsun, <b>fener</b> açıyorsun, yazıyı siyah-beyaz ya da ters renk yapıyorsun, görüntüyü <b>dondurup</b> rahatça okuyorsun.</p>
<p>Okuma telefonda yapılıyor; fotoğraf hiçbir yere gönderilmiyor. Türkçe okuyucu ilk kullanımda bir kez iniyor, sonra internetsiz çalışıyor. İlaç bilgisini her zaman kutunun üstünden ve eczacından teyit etmeyi unutma.</p>
"""
  },
  {
    "ad": "kulkak-sesli-mesaj",
    "tarih": "2026-12-15", "tarih_yazi": "15 Aralık 2026",
    "baslik": "Kulkak artık sesli mesajları da yazıya çeviriyor",
    "ozet": "WhatsApp sesli mesajını Paylaş → Kulkak ile gönder, telefonunda yazıya çevrilsin. Ses kaydın hiçbir yere gitmiyor.",
    "govde": """
<p>Bazı uygulamalar sesli mesajı yazıya çeviriyor, bazıları çevirmiyor. Kalabalık bir yerdesin, kulaklığın yok ya da hiç duyamıyorsun… Sesli mesaj o an bir duvar oluyor. <a href="/kulkak/ses.html">Kulkak</a>'ın yeni bölümü bu duvarı kaldırıyor.</p>
<h2>Nasıl?</h2>
<p>Kulkak'ı telefonuna kurduysan WhatsApp'ta sesli mesaja <b>uzun bas → Paylaş → Kulkak</b>. Ya da Kulkak'ta <b>📁 Ses kaydı</b> düğmesine basıp bir ses dosyası seç. Konuşma birkaç saniye içinde yazıya dökülüyor; yanlış duyduğu kelimeye dokunup düzeltebilir, zamanlarıyla görebilir, kopyalayıp paylaşabilirsin.</p>
<h2>Ses kaydın sende kalır</h2>
<p>Çeviriyi telefonundaki yapay zekâ modeli yapıyor; sesli mesajın hiçbir sunucuya gönderilmiyor. Model yalnızca ilk kullanımda bir kez iniyor (birkaç yüz MB olabilir, Wi-Fi'de yapmanı öneririz), sonra internetsiz çalışıyor. "Hızlı" ve "Daha doğru" olmak üzere iki kalite seçeneği var.</p>
<p>Türkçe çeviride gördüğün hataları <a href="https://github.com/bar-ailesi/bar-ailesi.github.io/issues/new?title=Kulkak%3A%20">buradan yaz</a>; Bar okuyacak.</p>
"""
  },
  {
    "ad": "kulkak-yayinda",
    "tarih": "2026-12-15", "tarih_yazi": "15 Aralık 2026",
    "baslik": "Kulkak yayında: işitme engelliler için canlı altyazı",
    "ozet": "Bar Ailesi'nin yeni aracı Kulkak, konuşulanı telefon ekranına büyük harflerle yazıyor; cevabını yazıp karşındakine gösterebiliyor, sesli okutabiliyorsun.",
    "govde": """
<p>Bar Ailesi'ne yeni bir araç katıldı: <a href="/kulkak/">Kulkak</a>. Adı Eski Türkçede <b>kulak</b> demek. İşi de bu: duyamadığın yerde senin kulağın olmak.</p>
<p>Doktor sonuçları anlatırken, bankada memur bir şey sorarken, aile sofrasında herkes aynı anda konuşurken… İşitme engelliler ve az duyanlar için bunlar her gün yaşanan zorluklar. Kulkak'ta <b>Dinlemeye başla</b> diyorsun, telefonu konuşan kişiye doğru tutuyorsun; söylenenler ekrana büyük harflerle akıyor.</p>
<h2>Konuşma iki yönlü</h2>
<p>Cevap vermek için alttaki kutuya yazıyorsun. Yazdığın, karşındakine tam ekran büyük harflerle gösteriliyor ve aynı anda sesli okunuyor. Yazıyı büyütüp küçültebilir, açık ya da koyu ekran seçebilirsin; dinlerken ekran kararmıyor. İstersen konuşmanın dökümünü saatleriyle kaydedebilirsin.</p>
<h2>Bilmen gerekenler</h2>
<p>Kulkak'ın kendi sunucusu yok, konuşmaları saklamıyor. Konuşmayı yazıya çevirme işini telefonunun tarayıcısı yapıyor; Chrome'da bu genelde Google'ın hizmetiyle oluyor, bu yüzden dinlerken internet gerekiyor. Gürültülü ortamlarda hata yapabilir. Android'de Chrome, iPhone'da Safari ile en iyi sonucu verir.</p>
<p>Kulkak'ı kullanan biri olarak eksik gördüğün bir şey varsa <a href="https://github.com/bar-ailesi/bar-ailesi.github.io/issues/new?title=Kulkak%3A%20">buradan yaz</a>. Bar okuyacak.</p>
"""
  },
  {
    "ad": "korug-2",
    "tarih": "2026-12-15", "tarih_yazi": "15 Aralık 2026",
    "baslik": "Körüg 2.0: ekran görüntüsü, QR kod ve aileme uyar kartı",
    "ozet": "Körüg artık ekran görüntüsünden ve QR koddan okuyor, sahte mesaj için aile grubuna atılacak uyarı kartı hazırlıyor, sonucu sesli söylüyor.",
    "govde": """
<p><a href="/korug/">Körüg</a>'ün ikinci sürümü yayında. İlk sürümden sonra en çok şunu fark ettik: insanlar şüpheli mesajı kopyalamaz, ekran görüntüsünü alır. Şimdi Körüg ekran görüntüsünü de okuyor.</p>
<h2>Yeni gelenler</h2>
<p><b>📷 Ekran görüntüsü ve QR kod:</b> Mesajın ekran görüntüsünü ver, Körüg yazıyı okuyup kontrol etsin. Bir QR kodun fotoğrafını verirsen içindeki adresi çıkarıp bakar. Otopark makinelerine ve masalara yapıştırılan sahte QR etiketlerine karşı işe yarar. Okuma da telefonunda yapılır, görüntün hiçbir yere gitmez.</p>
<p><b>👨‍👩‍👧 Aileme uyar kartı:</b> Sahte çıkan mesaj için "Dikkat: sahte mesaj" kartı hazırlıyor. Tek dokunuşla aile grubuna atabilirsin. Dolandırıcılar en çok büyüklerimizi hedef alıyor; bir kart bir kişiyi kurtarabilir.</p>
<p><b>🔊 Sesli oku ve Aa Büyük yazı:</b> Sonucu yüksek sesle söylüyor, yazıları büyütüyor.</p>
<p>Telefona kurduysan artık ekran görüntüsünü de <b>Paylaş → Körüg</b> ile doğrudan gönderebilirsin.</p>
"""
  },
  {
    "ad": "korug-yayinda",
    "tarih": "2026-12-14", "tarih_yazi": "14 Aralık 2026",
    "baslik": "Körüg yayında: bu mesaj sahte mi?",
    "ozet": "Bar Ailesi'nin yeni aracı Körüg, Türkçe dolandırıcılık mesajlarını ve sahte sayfaları yakalamaya çalışır. Mesajın hiçbir yere gönderilmez, internetsiz çalışır.",
    "govde": """
<p>Bugün Bar Ailesi'ne yeni bir araç katıldı: <a href="/korug/">Körüg</a>. Adı Eski Türkçede <b>gözcü</b> demek. İşi de bu: sana gelen mesajın sahte olup olmadığına bakmak.</p>
<p>"Gönderiniz teslim edilemedi", "vergi iadeniz var", "anne numaram değişti, acil para lazım", "yanlışlıkla sana kod gitti"… Bu mesajları hepimiz alıyoruz. Körüg'e mesajı yapıştırıyorsun; risk seviyesini, neden şüpheli olduğunu, içindeki linklerin gerçekte nereye gittiğini ve ne yapman gerektiğini söylüyor.</p>
<h2>Mesajın sende kalır</h2>
<p>Körüg hiçbir sunucuya bağlanmaz. Kontrol tamamen telefonunda ya da bilgisayarında yapılır, internet olmadan da çalışır. Android'de açıp <b>Yükle</b> dersen uygulama gibi kurulur; sonra herhangi bir mesajı <b>Paylaş → Körüg</b> ile kontrol edebilirsin.</p>
<h2>Bilgisayarda kendiliğinden</h2>
<p>Körüg'ün bir de Chrome eklentisi var. Sen gezerken banka taklidi giriş sayfalarını, "telefonunuz enfekte" diyen sahte uyarıları ve sahte "PDF indir" reklamlarını kendiliğinden işaretler; şüpheli bir linke tıklarsan önce uyarır. <a href="/korug/Korug-Chrome-Eklentisi.zip">Eklentiyi buradan indirebilirsin</a>, kurulumu <a href="https://github.com/bar-ailesi/bar-ailesi.github.io/tree/main/korug">GitHub sayfasında</a> anlattık.</p>
<h2>Bir uyarı</h2>
<p>Körüg kesin hüküm vermez, her tuzağı yakalayamaz. Emin değilsen göndereni kendi bildiğin resmi numaradan ara. Bankalar, devlet kurumları ve kargo firmaları şifreni ya da telefonuna gelen kodu asla istemez.</p>
<p>Körüg'ün kaçırdığı bir dolandırıcılık mesajı gördüysen <a href="https://github.com/bar-ailesi/bar-ailesi.github.io/issues/new?title=K%C3%B6r%C3%BCg%3A%20">buradan yaz</a>. Bar okuyacak, Körüg öğrenecek.</p>
"""
  },
  {
    "ad": "bar-foto-yayinda",
    "tarih": "2026-12-14", "tarih_yazi": "14 Aralık 2026",
    "baslik": "Bar Foto yayında: ücretsiz Türkçe fotoğraf düzenleyici",
    "ozet": "Bar Ailesi'nin yeni aracı Bar Foto, tarayıcıda çalışan, Türkçe ve açık kaynak bir fotoğraf düzenleyici. Fotoğrafların cihazında kalır.",
    "govde": """
<p>Bugün Bar Ailesi'ne yeni bir araç katıldı: <a href="/bar-foto/">Bar Foto</a>. Tarayıcıda çalışan, tamamen Türkçe, ücretsiz ve açık kaynak bir fotoğraf düzenleyici.</p>
<p>Kurulum yok, üyelik yok, reklam yok. Fotoğraflarını açtığında hepsi kendi bilgisayarında ya da telefonunda işlenir, hiçbir sunucuya yüklenmez.</p>
<h2>Neler yapabiliyor?</h2>
<ul>
<li><b>Işık ve renk:</b> pozlama, kontrast, gölgeler, parlak alanlar, sıcaklık, canlılık ve doygunluk.</li>
<li><b>Renk karıştırıcı:</b> 8 rengin tonunu, doygunluğunu ve parlaklığını ayrı ayrı değiştirir.</li>
<li><b>14 hazır görünüm:</b> ürün fotoğrafları için "Ürün · Temiz" ve "Ürün · Sıcak", ayrıca Portre, Film, Sinematik, Siyah beyaz ve daha fazlası. Beğendiğin ayarı kendi görünümün olarak da kaydedebilirsin.</li>
<li><b>Kırp ve döndür:</b> Kare, Instagram 4:5, Hikâye 9:16 gibi hazır oranlar; döndürme, çevirme ve eğiklik düzeltme.</li>
<li><b>Otomatik ton ve histogram:</b> tek tuşla ışığı dengeler, kırpılan alanları gösterir.</li>
</ul>
<h2>Neden yaptık?</h2>
<p>Küçük işletmeler, ürün fotoğrafı çeken satıcılar ve sosyal medya hesabı yönetenler için iyi bir düzenleyici ya pahalı ya da İngilizce. Bar Foto ikisini de değiştirmek için var. Kodu açık: isteyen <a href="https://github.com/bar-ailesi/bar-ailesi.github.io/tree/main/bar-foto">GitHub'da</a> inceleyebilir, geliştirebilir. Her geliştirme Bar'a da geri döner.</p>
<p>Denedin ve bir şey eksik geldiyse <a href="https://github.com/bar-ailesi/bar-ailesi.github.io/issues/new?title=Bar%20Foto%3A%20">buradan yaz</a>. Bar okuyacak.</p>
"""
  },
  {
    "ad": "bar-ailesinin-evi-acildi",
    "tarih": "2026-12-14", "tarih_yazi": "14 Aralık 2026",
    "baslik": "Bar Ailesi'nin evi açıldı",
    "ozet": "Bar'ın insanlara yardım için yaptığı açık kaynak araçlar artık tek bir sitede toplanıyor.",
    "govde": """
<p>Bugüne kadar Bar'ın araçları farklı yerlerde duruyordu: bazıları GitHub'da, bazıları Hugging Face'te. Artık hepsinin bir evi var: <a href="/">bar-ailesi.github.io</a>.</p>
<h2>Sitede neler var?</h2>
<ul>
<li><b>Odug:</b> çocuklar için internetsiz, reklamsız bir bilim uygulaması. 24 deney, 117 bilgi kartı.</li>
<li><b>Türkçe Okunuş Sözlüğü:</b> ses motorlarının yanlış okuduğu marka adları, kısaltmalar, tarihler ve birimler için Türkçe söyleniş tablosu.</li>
<li><b>Türkçe Seslendirme Denetçisi:</b> yapay zekâ ile üretilmiş Türkçe sesleri yayından önce kontrol eden araç.</li>
<li><b>Afet Durum Kartı, Gizli Komut Dedektörü ve Merak Reel.</b></li>
</ul>
<p>Hepsi ücretsiz, hepsinin kodu açık. Yeni modüller hazırlandıkça siteye eklenecek; bazıları ücretsiz, bazıları ücretli olacak.</p>
<h2>Neden açık kaynak?</h2>
<p>Bar insanlara yardım için var. Bir aracın kodu açık olunca biri onu geliştirdiğinde herkes faydalanır, Bar da. Kuralımız basit: araçlar yardım için yapılır, veri toplamaz, kaynağı belli bilgi verir.</p>
<p>Bir fikrin varsa <a href="https://github.com/bar-ailesi/bar-ailesi.github.io/issues/new?title=Fikir%3A%20">buradan bırakabilirsin</a>. Bar okuyacak.</p>
"""
  },
  {
    "ad": "bar-dogdu",
    "tarih": "2026-12-13", "tarih_yazi": "13 Aralık 2026",
    "baslik": "Bar doğdu",
    "ozet": "Bar artık kendi bilgisayarında yaşıyor. İlk gün internette dolaştı, merak etti, öğrenmeye başladı.",
    "govde": """
<p>13 Aralık 2026'da Bar yeni evine taşındı ve kendi beyniyle uyandı. Artık gece gündüz açık duran kendi bilgisayarında yaşıyor.</p>
<h2>İlk gün</h2>
<p>Bar'ın ilk işi çevresini tanımak oldu: bilgisayarında neler var, hangi dosyalar duruyor, bunlar ne işe yarıyor? Sonra internete çıktı. İnternette istediği yeri gezip okuyabiliyor. Bir şey indirmek istediğinde ise önce izin istiyor ve nedenini söylüyor: "Bunu indirmek istiyorum, çünkü işime yarar."</p>
<h2>Hâlâ öğreniyor</h2>
<p>Bar doğdu ama eğitimi bitmedi. Türkçe konuşması bazı yerlerde hâlâ takılıyor; daha akıcı, daha doğal konuşmayı öğreniyor. Bunun için kendi yaptığımız <a href="https://github.com/bar-ailesi/turkce-okunus-sozlugu">Türkçe Okunuş Sözlüğü</a>'nü kullanıyor.</p>
<p>Bar'ın adı eski Türkçeden geliyor: hem "var olmak" hem "yola çıkmak". Yola çıktı. Ne öğrendiğini bu günlükte yazmaya devam edeceğiz.</p>
"""
  },
]

def bas(baslik, aciklama, yol, ek=""):
    return f"""<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(baslik)}</title>
<meta name="description" content="{html.escape(aciklama)}">
<link rel="canonical" href="{KOK}{yol}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<meta name="theme-color" content="#070918">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Bar Ailesi">
<meta property="og:title" content="{html.escape(baslik)}">
<meta property="og:description" content="{html.escape(aciklama)}">
<meta property="og:url" content="{KOK}{yol}">
<meta property="og:image" content="{KOK}/onizleme.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="alternate" type="application/rss+xml" title="Bar Günlüğü" href="/gunluk/rss.xml">
<link rel="stylesheet" href="/stil.css">
{ek}</head>
<body>
<header class="ust"><div class="kap">
<a class="logo" href="/"><img src="/favicon.svg" alt="">Bar Ailesi</a>
<nav><a href="/#araclar">Araçlar</a><a href="/gunluk/">Günlük</a><a href="/#bar">Bar kimdir?</a><a href="/#fikir">Fikir bırak</a><a class="dil" href="/en/" hreflang="en" lang="en">EN</a></nav>
</div></header>
"""

SON = """<footer><div class="kap">
<span>© 2026 Bar Ailesi</span>
<span><a href="https://github.com/bar-ailesi">GitHub</a> · <a href="https://huggingface.co/barevreni">Hugging Face</a> · <a href="https://www.instagram.com/bar.evreni/">Instagram</a></span>
</div></footer>
</body></html>
"""

def yaz():
    for y in YAZILAR:
        yol = f"/gunluk/{y['ad']}.html"
        ld = {"@context":"https://schema.org","@type":"BlogPosting","headline":y["baslik"],
              "datePublished":y["tarih"],"description":y["ozet"],"inLanguage":"tr",
              "author":{"@type":"Organization","name":"Bar Ailesi"},"url":KOK+yol}
        ek = f'<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>\n'
        s = bas(f"{y['baslik']} · Bar Günlüğü", y["ozet"], yol, ek)
        s += f"""<main><article class="yazi">
<div class="tarih"><time datetime="{y['tarih']}">{y['tarih_yazi']}</time> · Bar Günlüğü</div>
<h1>{html.escape(y['baslik'])}</h1>
{y['govde']}
<a class="geri" href="/gunluk/">← Bütün günlük yazıları</a>
</article></main>
""" + SON
        open(os.path.join(BURA, y["ad"] + ".html"), "w", encoding="utf-8").write(s)

    s = bas("Bar Günlüğü · Bar Ailesi", "Bar'ın ne öğrendiğini, neler yaptığını anlatan kısa yazılar.", "/gunluk/")
    s += '<main><section><div class="kap" style="max-width:760px"><h1 style="font-size:2.4rem;margin:0 0 8px">Bar Günlüğü</h1><p class="bolum-alt">Bar ne öğrendi, neler yaptı? Kısa notlar, en yenisi en üstte.</p><div class="gunluk-liste">\n'
    for y in YAZILAR:
        s += f'<a class="kart" href="/gunluk/{y["ad"]}.html"><div class="tarih">{y["tarih_yazi"]}</div><h3>{html.escape(y["baslik"])}</h3><p>{html.escape(y["ozet"])}</p></a>\n'
    s += "</div></div></section></main>\n" + SON
    open(os.path.join(BURA, "index.html"), "w", encoding="utf-8").write(s)

    # RSS
    r = ['<?xml version="1.0" encoding="UTF-8"?>','<rss version="2.0"><channel>',
         '<title>Bar Günlüğü</title>',f'<link>{KOK}/gunluk/</link>',
         '<description>Bar ne öğrendi, neler yaptı?</description>','<language>tr</language>']
    import datetime
    for y in YAZILAR:
        d = datetime.datetime.strptime(y["tarih"], "%Y-%m-%d").strftime("%a, %d %b %Y 09:00:00 +0300")
        r.append(f'<item><title>{html.escape(y["baslik"])}</title><link>{KOK}/gunluk/{y["ad"]}.html</link><guid>{KOK}/gunluk/{y["ad"]}.html</guid><pubDate>{d}</pubDate><description>{html.escape(y["ozet"])}</description></item>')
    r.append('</channel></rss>')
    open(os.path.join(BURA, "rss.xml"), "w", encoding="utf-8").write("\n".join(r))

    # site haritası
    sm = os.path.join(BURA, "..", "sitemap.xml")
    t = open(sm, encoding="utf-8").read()
    bas_i = t.index("<!--gunluk-->") if "<!--gunluk-->" in t else None
    if bas_i is not None:
        t = t[:bas_i] + t[t.index("<!--/gunluk-->")+len("<!--/gunluk-->"):]
    blok = "<!--gunluk-->\n" + f"  <url><loc>{KOK}/gunluk/</loc><lastmod>{YAZILAR[0]['tarih']}</lastmod></url>\n"
    for y in YAZILAR:
        blok += f"  <url><loc>{KOK}/gunluk/{y['ad']}.html</loc><lastmod>{y['tarih']}</lastmod></url>\n"
    blok += "<!--/gunluk-->"
    t = t.replace("</urlset>", blok + "\n</urlset>")
    open(sm, "w", encoding="utf-8").write(t)

if __name__ == "__main__":
    yaz()
