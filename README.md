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

| Gereksinim                                            | Dosya ve yer                                                                                          |
| ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| En az 3 sayfa, ortak menü                             | 7 HTML dosyası, her birinde `<header>` ve `<nav>`                                                     |
| Semantik etiketler                                    | `index.html`: `header` (24), `nav` (51), `main` (122), `footer` (243)                                 |
| `meta viewport`                                       | Her HTML dosyasının 5. satırı                                                                         |
| Doğrulama öznitelikli form                            | `iletisim.html` 139-185, `odeme.html` 124-295 (`required`, `minlength`, `type="email"`, `type="tel"`) |
| Görsellerde `alt` metni                               | `index.html` 38, 137-197 ve tüm ürün görselleri (`data.json` içindeki `alt` alanı)                    |
| Tek harici CSS                                        | `css/style.css`                                                                                       |
| Flexbox                                               | `css/style.css` 249 (menü), 413 (mekan kutuları)                                                      |
| Grid                                                  | `css/style.css` 106 (header), 493 (ürün ızgarası)                                                     |
| En az 2 media query                                   | `css/style.css` 700 (600px), 712 (960px), 1718 (768px), 1742 (1100px)                                 |
| Mobil açılır menü                                     | `js/main.js` `menuBaslat` (37-53), `css/style.css` 225 (`.main-nav.open`)                             |
| `:root` CSS değişkenleri                              | `css/style.css` 2 ve 900                                                                              |
| `transition`                                          | `css/style.css` 46, 134 ve kartlar, paneller                                                          |
| `:hover` ve `:focus`                                  | `css/style.css` 137, 157 (`:hover`), 83 ve 967 (`:focus-visible`)                                     |
| Harici JS, satır içi `onclick` yok                    | `js/` klasörü, HTML dosyalarında yalnızca `<script type="module">`                                    |
| En az 3 farklı `addEventListener` olayı               | `click`, `input`, `change`, `submit`, `keydown`: `js/main.js` 27-194, `js/panel.js` 212-373           |
| `createElement` ile JSON'dan listeleme                | `js/kart.js` `kartOlustur` (50. satırdan itibaren)                                                    |
| Arama ve filtre                                       | `js/main.js` `koleksiyonBaslat` (97-165, `filtrele` 126)                                              |
| `classList`                                           | `js/main.js` 42, 50, `js/kart.js` 42                                                                  |
| `fetch` + `async/await` ile `data.json`               | `js/veri.js` 16, `js/main.js` 63-69 (`async` ve `await`)                                              |
| Yükleniyor ve hata durumları                          | `js/main.js` 67-72, 82-92, 115-122                                                                    |
| `localStorage`                                        | `js/veri.js` 49-58 (favoriler, sepet), `js/main.js` 21-31 (tema), `js/gezilen.js` 11-22               |
| JS form doğrulaması, `preventDefault`, satır içi hata | `js/main.js` `formBaslat` (167-202, `preventDefault` 195), `js/odeme.js` 63, 219-220                  |
| `innerHTML` yerine `textContent`                      | Tüm JS dosyalarında; hiçbir yerde `innerHTML` kullanılmadı                                            |
| API anahtarı yok                                      | Dış servis kullanılmadı, veri `data.json` dosyasından gelir                                           |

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

Projenin HTML, CSS ve JavaScript kodları ile bu README dosyası, yapay zekâ aracı Claude ile birlikte, benim yönlendirmelerimle hazırlandı. Logo görseli de yapay zekâ aracıyla üretildi.

Projenin yönünü ve kararlarını ben verdim: sitenin konusu, tasarım tarzı, marka adı, kategoriler, sepet, favoriler, indirim sayfası, ebata göre fiyat ve ödeme sayfası gibi özellikler, logonun fikri, görsellerin bulunması ve seçilmesi, tasarım ve renk tercihleri bana aittir. Kodları dosyalara kendim yerleştirdim, tarayıcıda test ettim, düzeltilecek yerleri belirleyip düzelttirdim. Git ve GitHub işlemlerini (commit, push, GitHub Pages) kendim yaptım.

## Geliştirme

GitHub deposundaki commit geçmişinde sayfaların, ürün verisinin, görsellerin, stillerin ve JavaScript işlevlerinin ayrı ayrı eklendiği görülebilir.
