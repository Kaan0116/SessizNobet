# Proje Brifi: İsim ve Logo Çalışması

> Çalışma adı: **Sessiz Nöbet** (değişebilir)
> Aşama: Çalışan demo geliştiriliyor; küçük ölçekli ev pilotu planlanıyor. Start-up projesi.

## 1. Proje ne yapıyor?

Evde tek başına yaşayan yaşlılar için geliştirilen, **kamerasız ve ses kaydı almayan bir ev
güvenliği sistemi**.

Sistem eve yerleşir ve kişinin günlük alışkanlıklarını öğrenir. Kişi kendi alışkanlığına göre
beklenmedik ölçüde uzun süre hareketsiz kalırsa (örneğin bir düşüşten sonra yerde kalırsa
ya da banyoda kıpırdamazsa) sistem **önce ona sesli olarak sorar**. Cevap gelmezse
**yakınlarına sırayla haber verir** ve biri durumu üstlendiğinde evdeki kişiye
**"Yardım yolda"** der. Sistem internete bağlı değildir; haber mobil şebeke üzerinden gider.

> Not: Sistem düşmenin kendisini değil, **olağandışı uzun hareketsizliği** algılar. Düşme bunun
> en önemli örneğidir. Tanıtımda "düşmeyi algılar" yerine bu dil kullanılmalıdır.

## 2. Nasıl çalışır? (Kullanıcının gördüğü akış)

Evdeki cihazın üzerinde **renk değiştiren bir ışık halkası** ve **büyük bir buton** vardır.
Işığın rengi sistemin hangi aşamada olduğunu gösterir:

| Aşama | Işık | Ne olur? |
|---|---|---|
| 1. Sessiz nöbet | 🟢 Yeşil | Sistem sessizce izler; kamera ve mikrofon yoktur. |
| 2. Önce sorar | 🟡 Sarı | "İyi misiniz? İyiyseniz butona basın." Kişi butona basarsa alarm iptal olur. |
| 3. Haber verir | 🔴 Kırmızı | Cevap gelmezse yakınlara sırayla tek kullanımlık kodlu mesaj gider. |
| 4. Yardım yolda | 🔵 Mavi | Kodu geri yazan ilk yakın durumu "sahiplenir"; zincir durur, evde "Yardım yolda" denir. |

Kişi iyiyse **her aşamada** butona basıp alarmı kendisi iptal edebilir.

## 3. Bizi diğerlerinden ayıran noktalar

1. **Kamera ve giyilebilir cihaz yok.** Görüntü ve ses kaydı tutulmaz; mesajlarda isim ya da
   sağlık bilgisi yer almaz. Bileklik, kolye gibi takılması, hatırlanması ya da şarj edilmesi
   gereken bir şey yoktur; sistem eve yerleşir.
2. **Önce sorar.** Kişi iyiyse alarmı kendisi iptal eder; yanlış alarm yakınlara gitmeden durur.
   Yaşlının onuru ve bağımsızlığı korunur.
3. **Sahiplenme zinciri.** Haber tek bir bildirimde kalmaz; biri durumu kodla üstlenene kadar
   sırayla ilerler. Diğer yakınlara "Ayşe ilgileniyor" bilgisi gider; kimse "başkası bakar"
   diye beklemez, kimse boşuna paniğe kapılmaz.
4. **Yaşlıyı rahatlatır.** Sahiplenme olduğu anda evde "Yardım yolda" duyurulur; kişi yardımın
   geldiğini bilir. 112'yi her zaman bir insan (durumu üstlenen yakın) arar; karar insandadır.
5. **İnternetsiz çalışır.** Ev internetine bağımlı değildir. Modem kapansa, şifre değişse,
   fatura gecikse de haber mobil şebeke üzerinden gider.
6. **Kişiye göre öğrenir.** Alarm süresi kişinin kendi alışkanlığına göre belirlenir: uzun banyo
   yapan biriyle kısa yapan biri için süre farklıdır.
7. **Sessiz arıza bırakmaz.** Cihazın fişi çekilir ya da bağlantısı kesilirse yakınlara
   "cihaza ulaşılamıyor" uyarısı gider.

**Konumlandırma cümlesi:** "Kamerasız ev ortamında önce soran ve sahiplenme zinciri kuran
düşük maliyetli çözüm." ("Dünyada ilk" gibi iddialardan kaçınılmalıdır.)

## 4. Neden bu iş? (Rakamlar)

| Gösterge | Değer | Kaynak |
|---|---|---|
| 65 yaş ve üstü nüfus | 9,58 milyon | TÜİK, 2025 |
| Tek başına yaşayan 65+ | 1,84 milyon (%73,5'i kadın) | TÜİK, 2025 |
| 2014'ten bu yana artış | 1,07 milyondan 1,84 milyona (yaklaşık %71) | TÜİK |
| 65+ yaşta yıllık düşme oranı | %28–35 (70+ yaşta %32–42) | Dünya Sağlık Örgütü |
| 65–74 yaşta e-Devlet kullanımı | %29,6 (en düşük yaş grubu) | TÜİK BT Kullanım Araştırması, 2025 |
| İnternet erişimi olan haneler | %96,2 | TÜİK, 2025 |

- Yaşlıların yaklaşık her 5'te 1'i evde tek başına yaşıyor (1,84 / 9,58 milyon).
- **Asıl tehlike düşmenin kendisi değil, kişinin uzun süre yerde fark edilmeden kalmasıdır.**
  (Fleming & Brayne, BMJ 2008)
- Hanelerin büyük çoğunluğunda internet olsa da yaşlının interneti yönetme becerisi düşüktür;
  internete bağlı sistemler modem kapanınca sessizce durur.

**Mevcut çözümlerin zayıf yanları:**
- Acil durum butonu: kişinin bilinçli olmasını ve butona uzanabilmesini gerektirir.
- Kamera: mahremiyeti bozar.
- Bileklik / kolye: takılmayı ve şarj edilmeyi unutur.
- İnternete bağlı sistemler: bağlantı kesilince sessizce çalışmaz hâle gelir.

## 5. Hedef kitle

- **Müşteri:** Yaşlı anne-babası / büyükanne-büyükbabası evde yalnız yaşayan yetişkin
  çocuklar (genellikle 30–55 yaş). Uzakta yaşıyor ya da çalışıyorlar, akılları evde kalıyor.
- **Kullanıcı:** Evde yalnız yaşayan yaşlılar (65+), çoğunluğu kadın. Teknolojiyle arası iyi
  olmayabilir; sistemle tek etkileşimi sesli soru, ışık ve büyük bir buton.
- **Yatırımcı:** Sağlık teknolojisi (HealthTech), yaşlı bakımı (AgeTech) ve akıllı ev
  alanlarına ilgi duyan yatırımcılar.

## 6. Markanın vermesi gereken his

- **Güven:** "Annem/babam güvende."
- **Mahremiyete saygı:** "İzlenmiyor, ama yalnız da değil."
- **Sıcaklık:** Soğuk bir hastane cihazı değil, ailenin bir parçası gibi.
- **Sessiz ve görünmez koruma:** Hep orada, ama göze batmıyor, rahatsız etmiyor.
  ("Sessiz Nöbet" isminin çıkış noktası budur: sessizce nöbet tutan biri.)
- **Saygı:** Yaşlıyı çaresiz göstermeyen, kontrolü ona bırakan bir dil.

**Markanın sesi:** Sistemin evde söylediği cümleler kısa, sakin ve saygılıdır:
"İyi misiniz?", "Yardım yolda." Marka dili de böyle olmalı.

**Kaçınılacaklar:** Kamera / göz / izleme imgeleri (sistem kamerasız), korku pazarlaması,
ambulans / siren / kırmızı alarm imgeleri, klinik-hastane estetiği, yaşlıyı zayıf veya
acınası gösteren görseller.

## 7. İsim için beklentiler

- Türkçe, kolay söylenen ve akılda kalan (tercihen 1–2 kelime)
- Yaşlıların da rahatça telaffuz edebileceği
- İleride İngilizce pazarda da kullanılabilmesi artı olur
- Alan adı (.com / .com.tr) ve sosyal medya kullanıcı adı alınabilir olmalı
- Çağrışım alanları: nöbet, bekçi, kol kanat germek, yanında olmak, ev, sükûnet, güven, yuva,
  sormak / hal hatır, "yardım yolda"
- "Göz", "izle", "kamera", "watch" gibi gözetleme çağrıştıran kelimelerden kaçınılmalı

## 8. Logo için beklentiler

- Sade, küçük boyutta da okunabilen (uygulama ikonu, cihaz üzerindeki etiket)
- **Cihazın kendisiyle uyumlu:** Cihazda renk değiştiren bir ışık halkası var. Halka formu
  logoda doğal bir çıkış noktası olabilir (yeşil, sarı, kırmızı, mavi durum renkleri).
- Sıcak ve güven veren renkler (sitede kullanılan palet aşağıda)
- Olası semboller: ışık halkası, ev, koruyan el / kanat, iç içe halkalar (sahiplenme zinciri),
  sönmeyen ışık / fener, kalp, nöbet tutan figür
- Hem renkli hem tek renk (siyah-beyaz) versiyonu olmalı

## 9. Renkler

**Sitede kullanılan marka paleti (öneri):**

| Rol             | Renk         | Kod       |
|-----------------|--------------|-----------|
| Ana renk        | Kiremit      | `#BB5A28` |
| Arka plan       | Krem         | `#FEF6EA` |
| İkincil arka plan | Kum        | `#F6E7D7` |
| Yazı            | Koyu kahve   | `#4A2E20` |
| Sakinlik vurgusu | Zeytin yeşili | `#6C724E` |

**Cihazın durum renkleri** (ürünün işlevsel dili, logo ve arayüzde tutarlı kullanılmalı):
yeşil = normal, sarı = soru, kırmızı = alarm, mavi = yardım yolda.

## 10. Slogan

**"Her zaman yanınızda."**

## 11. Logo (seçilen)

İsim **Sessiz Nöbet** olarak kaldı. Logo: kiremit renkli bir ev, onu alttan tutan zeytin yeşili
bir el ve evi saran turuncu bir yay. Dosyalar: `assets/logo.png` (tam logo, şeffaf),
`assets/logo-mark.png` (yalnızca simge), `assets/favicon.png` (sekme ikonu).

Logodan ölçülen renkler: kiremit `#BB5A28`, koyu kahve yazı `#533222`, zeytin yeşili
`#6C724E` / `#474834`, krem arka plan `#FEF3E1`. Site paleti bu tonlara uyarlandı.
