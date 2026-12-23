# Halora Rugs & Home

Halı satışı yapan bir mağaza için hazırlanmış çok sayfalı web sitesi. CEN303 Web Mobil Programlama dersi final projesidir.

- **Öğrenci:** Sümeyye Yetim, 231401020
- **Canlı site:** https://sumeytm.github.io/hali-sitesi/
- **GitHub deposu:** https://github.com/Sumeytm/hali-sitesi

## Projenin amacı

Mutfak, salon, yatak odası, yolluk, çocuk odası ve ofis için halı çeşitlerini listeleyen bir mağaza sitesi. Ziyaretçi ürünleri arayıp filtreleyebilir, favorilerine ekleyebilir, ebat seçerek fiyatı görebilir, sepete ekleyip ödeme adımına kadar ilerleyebilir. Teknoloji olarak sadece HTML, CSS ve JavaScript kullanıldı, hiçbir framework yok.

## Sayfalar

| Sayfa             | Açıklama                                                                                       |
| ----------------- | ---------------------------------------------------------------------------------------------- |
| `index.html`      | Ana sayfa: tanıtım, mekana göre halılar, indirim bandı, öne çıkan ürünler, son gezilen ürünler |
| `koleksiyon.html` | Tüm ürünler: arama, mekan ve tür filtresi, fiyat sıralaması, sadece favoriler                  |
| `indirim.html`    | İndirimli ürünler: eski fiyat üstü çizili, yeni fiyat kırmızı                                  |
| `urun.html`       | Ürün detayı: ebat seçimi (fiyat ebada göre değişir), açıklama, bakım önerileri, benzer ürünler |
| `odeme.html`      | Teslimat ve ödeme formu (demo)                                                                 |
| `iletisim.html`   | İletişim bilgileri ve doğrulamalı iletişim formu                                               |
| `bilgi.html`      | İade, gizlilik gibi örnek bilgilendirme metinleri                                              |

Tüm sayfalarda ortak üst menü, sağ üstte arama, favoriler ve sepet simgeleri, karanlık mod düğmesi ve alt bilgi (footer) bulunur.

## Gereksinimlerin karşılandığı yerler

Satır numaraları yaklaşıktır.

| Gereksinim                                            | Dosya ve yer                                                                                       |
| ----------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| En az 3 sayfa, ortak menü                             | 7 HTML dosyası, her birinde `<header>` ve `<nav>`                                                  |
| Semantik etiketler                                    | `index.html`: `header`, `nav`, `main`, `section`, `footer` (15-130. satırlar)                      |
| `meta viewport`                                       | Her HTML dosyasının 5. satırı                                                                      |
| Doğrulama öznitelikli form                            | `iletisim.html` 89-99, `odeme.html` 86-130 (`required`, `minlength`, `type="email"`, `type="tel"`) |
| Görsellerde `alt` metni                               | `index.html` 21, 81-111 ve tüm ürün görselleri (`data.json` içindeki `alt` alanı)                  |
| Tek harici CSS                                        | `css/style.css`                                                                                    |
| Flexbox                                               | `css/style.css` 249 (menü), 413 (mekan kutuları)                                                   |
| Grid                                                  | `css/style.css` 106 (header), 493 (ürün ızgarası)                                                  |
| En az 2 media query                                   | `css/style.css` 700 (600px), 712 (960px), 1703 (768px), 1727 (1100px)                              |
| Mobil açılır menü                                     | `js/main.js` `menuBaslat` (35-50), `css/style.css` 225 (`.main-nav.open`)                          |
| `:root` CSS değişkenleri                              | `css/style.css` 2 ve 903                                                                           |
| `transition`                                          | `css/style.css` 46, 134 ve kartlar, paneller                                                       |
| `:hover` ve `:focus`                                  | `css/style.css` 137, 157 (`:hover`), 83 ve 968 (`:focus-visible`)                                  |
| Harici JS, satır içi `onclick` yok                    | `js/` klasörü, HTML dosyalarında yalnızca `<script type="module">`                                 |
| En az 3 farklı `addEventListener` olayı               | `click`, `input`, `change`, `submit`, `keydown`: `js/main.js` 25-180, `js/panel.js` 335-349        |
| `createElement` ile JSON'dan listeleme                | `js/kart.js` `kartOlustur` (47. satırdan itibaren)                                                 |
| Arama ve filtre                                       | `js/main.js` `koleksiyonBaslat` (92-150)                                                           |
| `classList`                                           | `js/main.js` 38, 46, `js/kart.js` 36                                                               |
| `fetch` + `async/await` ile `data.json`               | `js/veri.js` 16, `js/main.js` 59-120                                                               |
| Yükleniyor ve hata durumları                          | `js/main.js` 63-68, 78-87, 110-116                                                                 |
| `localStorage`                                        | `js/veri.js` (favoriler, sepet), `js/main.js` (tema), `js/gezilen.js` (son gezilenler)             |
| JS form doğrulaması, `preventDefault`, satır içi hata | `js/main.js` `formBaslat` (160-190), `js/odeme.js` (175-200)                                       |
| `innerHTML` yerine `textContent`                      | Tüm JS dosyalarında; hiçbir yerde `innerHTML` kullanılmadı                                         |
| API anahtarı yok                                      | Dış servis kullanılmadı, veri `data.json` dosyasından gelir                                        |

## Kullanılan API

Harici API yok. Ürün verisi projedeki `data.json` dosyasından `fetch` ile okunur.

## Klasör yapısı

    hali-sitesi/
    ├── index.html, koleksiyon.html, indirim.html, urun.html, odeme.html, iletisim.html, bilgi.html
    ├── data.json
    ├── css/style.css
    ├── js/  main.js, veri.js, kart.js, panel.js, urun.js, odeme.js, gezilen.js, footer.js, ui.js
    └── img/  ürün görselleri (mutfak, salon, yatak, yolluk, cocuk, ofis), odalar, logo, ekran görüntüleri

## Ekran görüntüleri

| Masaüstü                                | Mobil                                             |
| --------------------------------------- | ------------------------------------------------- |
| ![Ana sayfa](img/ekran/anasayfa.png)    | ![Mobil ana sayfa](img/ekran/mobil-anasayfa.jpeg) |
| ![Koleksiyon](img/ekran/koleksiyon.png) | ![Mobil menü](img/ekran/mobil-menu.jpeg)          |
| ![Ürün detay](img/ekran/urun.png)       | ![Mobil ürün](img/ekran/mobil-urun.jpeg)          |
| ![Ödeme](img/ekran/odeme.png)           | ![Karanlık mod](img/ekran/karanlik.png)           |

## Önemli notlar

- **Ödeme sayfası demodur.** Gerçek ödeme alınmaz. Kart bilgisi hiçbir yere gönderilmez ve kaydedilmez. Kart numarası yalnızca biçim ve Luhn algoritması ile kontrol edilir. Denemek için: kart `4242 4242 4242 4242`, son kullanma `12/30`, CVV `123`.
- **Fiyatlar örnektir.** 15.000 ile 50.000 TL arasında rastgele belirlendi. Ebat fiyatları, 160x230 liste fiyatına çarpan uygulanarak hesaplanır.
- **Bülten kutusu demodur.** E-posta kaydedilmez, "ilk siparişe %10 indirim" ödemede uygulanmaz.
- **Adres, telefon ve e-posta bilgileri gerçek değildir.** Sitede görünen adres, telefon numarası ve e-posta yalnızca örnek (yer tutucu) olarak yazılmıştır.
- **Bilgilendirme sayfasındaki metinler** (`bilgi.html`) ödev için yazılmış örnek metinlerdir, hukuki metin değildir.
- Site `fetch` kullandığı için dosyayı çift tıklayarak açmak yerine VS Code Live Server veya GitHub Pages ile açılmalıdır.

## Görsel kaynakları

- **Ürün görselleri:** Apex Halı web sitesinden, yalnızca bu okul ödevinde kullanılmak üzere alındı. Telif hakları ilgili firmaya aittir, ticari amaçla kullanılmamıştır.
- **Mekan (oda) fotoğrafları:** İnternetten bulunan genel örnek fotoğraflardır, yalnızca bu ödevde kullanıldı. Telif hakları sahiplerine aittir.
- **Logo:** Logonun fikri ve tasarım yönü bana aittir. Görselini yapay zekâ aracı ile benim yönlendirmelerimle ürettirdim.

## Yapay zekâ kullanım beyanı

Projenin HTML, CSS ve JavaScript kodları yapay zekâ aracı Claude ile birlikte, benim yönlendirmelerimle hazırlandı. Logo görseli de yapay zekâ aracıyla üretildi.

Projenin yönünü ve kararlarını ben verdim: sitenin konusu, tasarım tarzı, marka adı, kategoriler, sepet, favoriler, indirim sayfası, ebata göre fiyat ve ödeme sayfası gibi özellikler, logonun fikri, görsellerin bulunması ve seçilmesi, tasarım ve renk tercihleri bana aittir. Kodları dosyalara kendim yerleştirdim, tarayıcıda test ettim, düzeltilecek yerleri belirleyip düzelttirdim. Git ve GitHub işlemlerini (commit, push, GitHub Pages) kendim yaptım.

## Geliştirme

GitHub deposundaki commit geçmişinde sayfaların, ürün verisinin, görsellerin, stillerin ve JavaScript işlevlerinin ayrı ayrı eklendiği görülebilir.
