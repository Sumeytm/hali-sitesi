/* Üst menüdeki arama, favori ve sepet simgeleri ile yan paneller */
import {
  urunleriYukle,
  fiyatHesapla,
  paraYaz,
  favoriler,
  sepet,
  VARSAYILAN_EBAT,
} from "./veri.js";
import { fiyatBlokunuDoldur } from "./kart.js";
import { toastGoster } from "./ui.js";

const SVG_NS = "http://www.w3.org/2000/svg";
const SIMGELER = {
  ara: ["M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z", "M21 21l-4.3-4.3"],
  kalp: [
    "M12 20.5s-7.5-4.6-9.2-9.5C1.7 7.6 3.8 4.5 7 4.5c2 0 3.5 1.1 5 3 1.5-1.9 3-3 5-3 3.2 0 5.3 3.1 4.2 6.5-1.7 4.9-9.2 9.5-9.2 9.5z",
  ],
  sepet: ["M3 9h18l-2 11H5L3 9z", "M8 9l3-5", "M16 9l-3-5"],
};

function simgeOlustur(ad) {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", "22");
  svg.setAttribute("height", "22");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.6");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  SIMGELER[ad].forEach((d) => {
    const yol = document.createElementNS(SVG_NS, "path");
    yol.setAttribute("d", d);
    svg.appendChild(yol);
  });
  return svg;
}

function eylemDugmesiOlustur(simge, etiket, rozet) {
  const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.className = "icon-button";
  dugme.setAttribute("aria-label", etiket);
  dugme.appendChild(simgeOlustur(simge));
  dugme.appendChild(rozet);
  return dugme;
}

function rozetOlustur() {
  const rozet = document.createElement("span");
  rozet.className = "badge";
  rozet.hidden = true;
  return rozet;
}

function panelKur(id, baslikMetni) {
  const kutu = document.createElement("aside");
  kutu.className = "drawer";
  kutu.id = id;
  kutu.setAttribute("role", "dialog");
  kutu.setAttribute("aria-modal", "true");
  kutu.setAttribute("aria-labelledby", id + "-baslik");
  kutu.setAttribute("aria-hidden", "true");

  const ust = document.createElement("div");
  ust.className = "drawer-head";
  const baslik = document.createElement("h2");
  baslik.id = id + "-baslik";
  baslik.textContent = baslikMetni;
  const kapat = document.createElement("button");
  kapat.type = "button";
  kapat.className = "drawer-close";
  kapat.setAttribute("aria-label", "Paneli kapat");
  kapat.textContent = "×";
  ust.append(baslik, kapat);

  const govde = document.createElement("div");
  govde.className = "drawer-body";
  const alt = document.createElement("div");
  alt.className = "drawer-foot";

  kutu.append(ust, govde, alt);
  return { kutu, govde, alt, kapat };
}

let perde;
let favoriPaneli;
let sepetPaneli;
let acikPanel = null;
let sonOdak = null;
let favoriRozeti;
let sepetRozeti;
let favoriDugmesi;
let sepetDugmesi;

function panelAc(panel) {
  if (acikPanel) panelKapat(false);
  sonOdak = document.activeElement;
  panel.kutu.classList.add("acik");
  panel.kutu.setAttribute("aria-hidden", "false");
  perde.classList.add("acik");
  document.body.classList.add("panel-acik");
  acikPanel = panel;
  panel.kapat.focus();
}

function panelKapat(odagiGeriVer = true) {
  if (!acikPanel) return;
  acikPanel.kutu.classList.remove("acik");
  acikPanel.kutu.setAttribute("aria-hidden", "true");
  perde.classList.remove("acik");
  document.body.classList.remove("panel-acik");
  acikPanel = null;
  if (odagiGeriVer && sonOdak) sonOdak.focus();
}

export function sepetiAc() {
  if (sepetPaneli) panelAc(sepetPaneli);
}

function bosMesajOlustur(metin, baglantiMetni, adres) {
  const kutu = document.createElement("div");
  kutu.className = "drawer-empty";
  const p = document.createElement("p");
  p.textContent = metin;
  const a = document.createElement("a");
  a.className = "button";
  a.href = adres;
  a.textContent = baglantiMetni;
  kutu.append(p, a);
  return kutu;
}

function paneldeUrunSatiri(urun, ebat) {
  const satir = document.createElement("article");
  satir.className = "drawer-item";

  const resim = document.createElement("img");
  resim.src = urun.gorsel;
  resim.alt = urun.alt;

  const govde = document.createElement("div");
  govde.className = "drawer-item-body";

  const ad = document.createElement("a");
  ad.className = "drawer-item-name";
  ad.href = "urun.html?id=" + urun.id;
  ad.textContent = urun.ad;
  govde.appendChild(ad);

  if (ebat) {
    const bilgi = document.createElement("p");
    bilgi.className = "product-meta";
    bilgi.textContent = "Ebat: " + ebat + " cm";
    govde.appendChild(bilgi);
  }
  satir.append(resim, govde);
  return { satir, govde };
}

async function sepetiCiz() {
  const { govde, alt } = sepetPaneli;
  let urunler;
  try {
    urunler = await urunleriYukle();
  } catch (hata) {
    govde.textContent = "Ürünler yüklenemedi. Sayfayı yenileyin.";
    return;
  }

  const satirlar = sepet.liste();
  govde.replaceChildren();
  alt.replaceChildren();

  if (satirlar.length === 0) {
    govde.appendChild(
      bosMesajOlustur(
        "Sepetiniz boş.",
        "Koleksiyona göz at",
        "koleksiyon.html",
      ),
    );
    return;
  }

  let toplam = 0;
  satirlar.forEach((s) => {
    const urun = urunler.find((u) => u.id === s.id);
    if (!urun) return;
    const fiyat = fiyatHesapla(urun, s.ebat);
    toplam += fiyat.yeni * s.adet;

    const { satir, govde: icerik } = paneldeUrunSatiri(urun, s.ebat);

    const fiyatKutusu = document.createElement("p");
    fiyatKutusu.className = "price-box";
    fiyatBlokunuDoldur(fiyatKutusu, {
      liste: fiyat.liste * s.adet,
      yeni: fiyat.yeni * s.adet,
      oran: fiyat.oran,
    });

    const adetKutusu = document.createElement("div");
    adetKutusu.className = "qty";
    const azalt = document.createElement("button");
    azalt.type = "button";
    azalt.textContent = "−";
    azalt.setAttribute("aria-label", urun.ad + " adedini azalt");
    azalt.addEventListener("click", () => sepet.adetDegistir(s.id, s.ebat, -1));
    const sayi = document.createElement("span");
    sayi.textContent = String(s.adet);
    const arttir = document.createElement("button");
    arttir.type = "button";
    arttir.textContent = "+";
    arttir.setAttribute("aria-label", urun.ad + " adedini artır");
    arttir.addEventListener("click", () => sepet.adetDegistir(s.id, s.ebat, 1));
    adetKutusu.append(azalt, sayi, arttir);

    const sil = document.createElement("button");
    sil.type = "button";
    sil.className = "link-button";
    sil.textContent = "Kaldır";
    sil.addEventListener("click", () => sepet.sil(s.id, s.ebat));

    icerik.append(fiyatKutusu, adetKutusu, sil);
    govde.appendChild(satir);
  });

  const satirEkle = (etiket, deger, sinif) => {
    const p = document.createElement("p");
    p.className = "total-row" + (sinif ? " " + sinif : "");
    const e = document.createElement("span");
    e.textContent = etiket;
    const d = document.createElement("span");
    d.textContent = deger;
    p.append(e, d);
    alt.appendChild(p);
  };
  satirEkle("Ara toplam", paraYaz(toplam));
  satirEkle("Kargo", "Ücretsiz");
  satirEkle("Toplam", paraYaz(toplam), "total-final");

  const odeme = document.createElement("a");
  odeme.className = "button";
  odeme.href = "odeme.html";
  odeme.textContent = "Ödemeye geç";

  const temizle = document.createElement("button");
  temizle.type = "button";
  temizle.className = "link-button";
  temizle.textContent = "Sepeti temizle";
  temizle.addEventListener("click", () => sepet.temizle());

  alt.append(odeme, temizle);
}

async function favorileriCiz() {
  const { govde, alt } = favoriPaneli;
  let urunler;
  try {
    urunler = await urunleriYukle();
  } catch (hata) {
    govde.textContent = "Ürünler yüklenemedi. Sayfayı yenileyin.";
    return;
  }

  const idler = favoriler.liste();
  govde.replaceChildren();
  alt.replaceChildren();

  if (idler.length === 0) {
    govde.appendChild(
      bosMesajOlustur(
        "Henüz favori ürününüz yok.",
        "Koleksiyona göz at",
        "koleksiyon.html",
      ),
    );
    return;
  }

  idler.forEach((id) => {
    const urun = urunler.find((u) => u.id === id);
    if (!urun) return;
    const { satir, govde: icerik } = paneldeUrunSatiri(urun, null);

    const fiyatKutusu = document.createElement("p");
    fiyatKutusu.className = "price-box";
    fiyatBlokunuDoldur(fiyatKutusu, fiyatHesapla(urun));

    const islemler = document.createElement("div");
    islemler.className = "card-actions";
    const ekle = document.createElement("button");
    ekle.type = "button";
    ekle.className = "cart-button";
    ekle.textContent = "Sepete ekle";
    ekle.addEventListener("click", () => {
      sepet.ekle(urun.id, VARSAYILAN_EBAT);
      toastGoster(urun.ad + " sepete eklendi");
    });
    const kaldir = document.createElement("button");
    kaldir.type = "button";
    kaldir.className = "link-button";
    kaldir.textContent = "Kaldır";
    kaldir.addEventListener("click", () => favoriler.degistir(urun.id));
    islemler.append(ekle, kaldir);

    icerik.append(fiyatKutusu, islemler);
    govde.appendChild(satir);
  });
}

function rozetleriGuncelle() {
  const favoriSayisi = favoriler.liste().length;
  const sepetSayisi = sepet.toplamAdet();
  favoriRozeti.textContent = String(favoriSayisi);
  favoriRozeti.hidden = favoriSayisi === 0;
  sepetRozeti.textContent = String(sepetSayisi);
  sepetRozeti.hidden = sepetSayisi === 0;
  favoriDugmesi.setAttribute(
    "aria-label",
    "Favoriler (" + favoriSayisi + " ürün)",
  );
  sepetDugmesi.setAttribute("aria-label", "Sepet (" + sepetSayisi + " ürün)");
}

export function panelleriBaslat() {
  const baslik = document.querySelector(".site-header");
  if (!baslik) return;

  const eylemler = document.createElement("div");
  eylemler.className = "header-actions";

  const araBaglanti = document.createElement("a");
  araBaglanti.className = "icon-button";
  araBaglanti.href = "koleksiyon.html#search";
  araBaglanti.setAttribute("aria-label", "Ürün ara");
  araBaglanti.appendChild(simgeOlustur("ara"));

  favoriRozeti = rozetOlustur();
  sepetRozeti = rozetOlustur();
  favoriDugmesi = eylemDugmesiOlustur("kalp", "Favoriler", favoriRozeti);
  sepetDugmesi = eylemDugmesiOlustur("sepet", "Sepet", sepetRozeti);
  eylemler.append(araBaglanti, favoriDugmesi, sepetDugmesi);

  const temaDugmesi = document.getElementById("theme-toggle");
  if (temaDugmesi) temaDugmesi.before(eylemler);
  else baslik.appendChild(eylemler);

  perde = document.createElement("div");
  perde.className = "drawer-overlay";
  favoriPaneli = panelKur("favorites-drawer", "Favorilerim");
  sepetPaneli = panelKur("cart-drawer", "Sepetim");
  document.body.append(perde, favoriPaneli.kutu, sepetPaneli.kutu);

  favoriDugmesi.addEventListener("click", () => panelAc(favoriPaneli));
  sepetDugmesi.addEventListener("click", () => panelAc(sepetPaneli));
  perde.addEventListener("click", () => panelKapat());
  favoriPaneli.kapat.addEventListener("click", () => panelKapat());
  sepetPaneli.kapat.addEventListener("click", () => panelKapat());
  document.addEventListener("keydown", (olay) => {
    if (olay.key === "Escape") panelKapat();
  });

  function hepsiniGuncelle() {
    rozetleriGuncelle();
    favorileriCiz();
    sepetiCiz();
  }
  document.addEventListener("depo-degisti", hepsiniGuncelle);
  hepsiniGuncelle();
}
