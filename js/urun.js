/* Ürün detay sayfası: ebat seçimi, ebada göre fiyat, sepete ekleme */
import {
  urunleriYukle,
  fiyatHesapla,
  EBATLAR,
  VARSAYILAN_EBAT,
  favoriler,
  sepet,
} from "./veri.js";
import {
  kartOlustur,
  fiyatBlokunuDoldur,
  indirimRozetiOlustur,
  favoriDugmesiGuncelle,
} from "./kart.js";
import { sepetiAc } from "./panel.js";
import { toastGoster } from "./ui.js";
import { gezileniKaydet } from "./gezilen.js";

/* Kendi WhatsApp numaranı ülke koduyla, başında + veya 0 olmadan yaz (örn. 905321234567) */
const WHATSAPP_NO = "905000000000";

const kutu = document.getElementById("product-detail");

function etiketliSatir(metin) {
  const li = document.createElement("li");
  li.textContent = metin;
  return li;
}

/* Ürün türüne göre açıklama ve bakım önerileri (genel bilgilendirme metinleridir) */
const ICERIK = {
  makine: {
    aciklama:
      "Makine dokuma halılar sık ve düzenli desenleriyle günlük kullanıma uygundur. Yüzeyi dayanıklıdır ve kolay temizlenir.",
    bakim: [
      "Haftada bir elektrikli süpürge ile temizleyin.",
      "Dökülen sıvıyı ovalamadan, kuru bir bezle çekerek alın.",
      "Uzun süre doğrudan güneş ışığında bırakmayın, renkler solabilir.",
    ],
  },
  dekoratif: {
    aciklama:
      "Dekoratif halılar mekâna renk ve karakter katar. Modern desenleri ve yumuşak dokusuyla oturma alanlarına uyum sağlar.",
    bakim: [
      "Düzenli ve hafif süpürme yapın, sert fırça kullanmayın.",
      "Lekeleri hemen nemli bir bezle silin.",
      "Ağır mobilyaların altında uzun süre bırakmayın, ara sıra yerini değiştirin.",
    ],
  },
  vintage: {
    aciklama:
      "Vintage halılar eskitme görünümüyle nostaljik bir hava verir. Solmuş tonları ve karakterli desenleri tasarımın parçasıdır.",
    bakim: [
      "Çekme ve silkeleme yerine yumuşak ayarda süpürün.",
      "Yıkamadan önce etiketine bakın, mümkünse profesyonel yıkama tercih edin.",
      "Nemli ortamlarda uzun süre bırakmayın.",
    ],
  },
  "dijital-baski": {
    aciklama:
      "Dijital baskı halılar, canlı renkleri ve detaylı desenleriyle dikkat çeker. Hafif yapısı sayesinde yerleştirmesi ve taşıması kolaydır.",
    bakim: [
      "Düşük güçte süpürün, yüzeyi aşındıracak fırçalardan kaçının.",
      "Leke çıkarırken yüzeyi ovmayın, sadece bastırarak silin.",
      "Sıcak su ve sert kimyasal temizleyici kullanmayın.",
    ],
  },
};

function metinBolumuOlustur(urun) {
  const icerik = ICERIK[urun.tur];
  if (!icerik) return null;

  const bolum = document.createElement("div");
  bolum.className = "detail-text";

  const aciklama = document.createElement("section");
  const aciklamaBaslik = document.createElement("h2");
  aciklamaBaslik.textContent = "Ürün açıklaması";
  const aciklamaMetin = document.createElement("p");
  aciklamaMetin.textContent = icerik.aciklama;
  aciklama.append(aciklamaBaslik, aciklamaMetin);

  const bakim = document.createElement("section");
  const bakimBaslik = document.createElement("h2");
  bakimBaslik.textContent = "Bakım önerileri";
  const bakimListe = document.createElement("ul");
  icerik.bakim.forEach((madde) => bakimListe.appendChild(etiketliSatir(madde)));
  bakim.append(bakimBaslik, bakimListe);

  bolum.append(aciklama, bakim);
  return bolum;
}

function detayCiz(urun) {
  let secilenEbat = VARSAYILAN_EBAT;

  const medya = document.createElement("div");
  medya.className = "detail-media";
  const resim = document.createElement("img");
  resim.src = urun.gorsel;
  resim.alt = urun.alt;
  medya.appendChild(resim);
  if (urun.indirim) medya.appendChild(indirimRozetiOlustur(urun.indirim));

  const bilgi = document.createElement("div");
  bilgi.className = "detail-info";

  const baslik = document.createElement("h1");
  baslik.textContent = urun.ad;

  const alt = document.createElement("p");
  alt.className = "product-meta";
  alt.textContent = urun.turAd + " · " + urun.mekanAd;

  const fiyatKutusu = document.createElement("p");
  fiyatKutusu.className = "price-box price-large";
  fiyatBlokunuDoldur(fiyatKutusu, fiyatHesapla(urun, secilenEbat));

  /* Ebat seçenekleri */
  const ebatBaslik = document.createElement("p");
  ebatBaslik.className = "size-title";
  ebatBaslik.append("Ebat: ");
  const ebatDeger = document.createElement("strong");
  ebatDeger.textContent = secilenEbat + " cm";
  ebatBaslik.appendChild(ebatDeger);

  const ebatGrubu = document.createElement("div");
  ebatGrubu.className = "size-options";
  ebatGrubu.setAttribute("role", "group");
  ebatGrubu.setAttribute("aria-label", "Ebat seçimi");

  const whatsapp = document.createElement("a");
  whatsapp.className = "button button-outline";
  whatsapp.target = "_blank";
  whatsapp.rel = "noopener noreferrer";
  whatsapp.textContent = "WhatsApp ile bilgi al";
  function whatsappGuncelle() {
    const mesaj =
      "Merhaba, " +
      urun.ad +
      " (" +
      secilenEbat +
      " cm) hakkında bilgi almak istiyorum.";
    whatsapp.href =
      "https://wa.me/" + WHATSAPP_NO + "?text=" + encodeURIComponent(mesaj);
  }
  whatsappGuncelle();

  EBATLAR.forEach((ebat) => {
    const dugme = document.createElement("button");
    dugme.type = "button";
    dugme.className = "size-option";
    dugme.textContent = ebat.ad;
    dugme.setAttribute("aria-pressed", String(ebat.ad === secilenEbat));
    dugme.addEventListener("click", () => {
      secilenEbat = ebat.ad;
      ebatGrubu.querySelectorAll(".size-option").forEach((d) => {
        d.setAttribute("aria-pressed", String(d === dugme));
      });
      ebatDeger.textContent = secilenEbat + " cm";
      fiyatBlokunuDoldur(fiyatKutusu, fiyatHesapla(urun, secilenEbat));
      whatsappGuncelle();
    });
    ebatGrubu.appendChild(dugme);
  });

  /* Eylemler */
  const sepeteEkle = document.createElement("button");
  sepeteEkle.type = "button";
  sepeteEkle.className = "button";
  sepeteEkle.textContent = "Sepete ekle";
  sepeteEkle.addEventListener("click", () => {
    sepet.ekle(urun.id, secilenEbat);
    toastGoster(urun.ad + " (" + secilenEbat + ") sepete eklendi");
    sepetiAc();
  });

  const favori = document.createElement("button");
  favori.type = "button";
  favori.className = "fav-button button-outline";
  favori.dataset.id = String(urun.id);
  favoriDugmesiGuncelle(favori);
  favori.addEventListener("click", () => {
    const eklendi = favoriler.degistir(urun.id);
    toastGoster(eklendi ? "Favorilere eklendi" : "Favorilerden çıkarıldı");
  });

  const kargoListesi = document.createElement("ul");
  kargoListesi.className = "ship-list";
  kargoListesi.append(
    etiketliSatir("Tüm siparişlerde ücretsiz kargo"),
    etiketliSatir("14 gün içinde ücretsiz iade"),
    etiketliSatir("Tahmini teslimat: 2-4 iş günü"),
  );

  bilgi.append(
    baslik,
    alt,
    fiyatKutusu,
    ebatBaslik,
    ebatGrubu,
    sepeteEkle,
    whatsapp,
    favori,
    kargoListesi,
  );
  const metinler = metinBolumuOlustur(urun);
  kutu.replaceChildren(medya, bilgi);
  if (metinler) kutu.appendChild(metinler);
}

async function baslat() {
  if (!kutu) return;

  let urunler;
  try {
    urunler = await urunleriYukle();
  } catch (hata) {
    kutu.textContent = "Ürün yüklenemedi. Sayfayı yenileyip tekrar deneyin.";
    return;
  }

  const id = Number(new URLSearchParams(window.location.search).get("id"));
  const urun = urunler.find((u) => u.id === id);
  if (!urun) {
    kutu.textContent =
      "Aradığınız ürün bulunamadı. Koleksiyondan başka bir halı seçebilirsiniz.";
    return;
  }

  document.title = urun.ad + " | Halora";
  detayCiz(urun);
  gezileniKaydet(urun.id);

  /* Benzer ürünler: aynı mekandan, kendisi hariç dört ürün */
  const benzerler = urunler
    .filter((u) => u.mekan === urun.mekan && u.id !== urun.id)
    .slice(0, 4);
  const benzerKutu = document.getElementById("related-list");
  if (benzerKutu) {
    benzerKutu.replaceChildren();
    benzerler.forEach((b) => benzerKutu.appendChild(kartOlustur(b)));
  }
}

baslat();
