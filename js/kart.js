/* Ürün kartı ve fiyat kutusu: tüm sayfalarda ortak kullanılır */
import {
  fiyatHesapla,
  paraYaz,
  VARSAYILAN_EBAT,
  favoriler,
  sepet,
} from "./veri.js";
import { toastGoster } from "./ui.js";

/* İndirim varsa üstü çizili eski fiyat ve yeni fiyat, yoksa tek fiyat yazar */
export function fiyatBlokunuDoldur(kutu, fiyat) {
  kutu.replaceChildren();
  if (fiyat.oran) {
    const eski = document.createElement("del");
    eski.className = "old-price";
    eski.textContent = paraYaz(fiyat.liste);
    const yeni = document.createElement("span");
    yeni.className = "new-price";
    yeni.textContent = paraYaz(fiyat.yeni);
    kutu.append(eski, yeni);
  } else {
    const normal = document.createElement("span");
    normal.className = "current-price";
    normal.textContent = paraYaz(fiyat.yeni);
    kutu.appendChild(normal);
  }
}

export function indirimRozetiOlustur(oran) {
  const rozet = document.createElement("span");
  rozet.className = "badge-sale";
  rozet.textContent = "%" + oran + " indirim";
  return rozet;
}

export function favoriDugmesiGuncelle(dugme) {
  const secili = favoriler.var(Number(dugme.dataset.id));
  dugme.setAttribute("aria-pressed", String(secili));
  dugme.textContent = secili ? "Favorilerde" : "Favorilere ekle";
  const kart = dugme.closest(".product-card");
  if (kart) kart.classList.toggle("favori", secili);
}

/* Depo değişince sayfadaki tüm favori düğmeleri güncellenir */
document.addEventListener("depo-degisti", () => {
  document.querySelectorAll(".fav-button").forEach(favoriDugmesiGuncelle);
});

export function kartOlustur(urun) {
  const adres = "urun.html?id=" + urun.id;

  const kart = document.createElement("article");
  kart.className = "product-card";

  const gorselBaglanti = document.createElement("a");
  gorselBaglanti.className = "product-media";
  gorselBaglanti.href = adres;
  const resim = document.createElement("img");
  resim.src = urun.gorsel;
  resim.alt = urun.alt;
  resim.loading = "lazy";
  gorselBaglanti.appendChild(resim);
  if (urun.indirim)
    gorselBaglanti.appendChild(indirimRozetiOlustur(urun.indirim));

  const govde = document.createElement("div");
  govde.className = "product-body";

  const baslik = document.createElement("h3");
  const baslikBaglanti = document.createElement("a");
  baslikBaglanti.href = adres;
  baslikBaglanti.textContent = urun.ad;
  baslik.appendChild(baslikBaglanti);

  const bilgi = document.createElement("p");
  bilgi.className = "product-meta";
  bilgi.textContent = urun.turAd + " · " + urun.mekanAd;

  const fiyat = document.createElement("p");
  fiyat.className = "price-box";
  fiyatBlokunuDoldur(fiyat, fiyatHesapla(urun));

  const islemler = document.createElement("div");
  islemler.className = "card-actions";

  const favori = document.createElement("button");
  favori.type = "button";
  favori.className = "fav-button";
  favori.dataset.id = String(urun.id);
  favoriDugmesiGuncelle(favori);
  favori.addEventListener("click", () => {
    const eklendi = favoriler.degistir(urun.id);
    toastGoster(eklendi ? "Favorilere eklendi" : "Favorilerden çıkarıldı");
  });

  const sepeteEkle = document.createElement("button");
  sepeteEkle.type = "button";
  sepeteEkle.className = "cart-button";
  sepeteEkle.textContent = "Sepete ekle";
  sepeteEkle.addEventListener("click", () => {
    sepet.ekle(urun.id, VARSAYILAN_EBAT);
    toastGoster(urun.ad + " sepete eklendi");
  });

  islemler.append(favori, sepeteEkle);
  govde.append(baslik, bilgi, fiyat, islemler);
  kart.append(gorselBaglanti, govde);
  return kart;
}
