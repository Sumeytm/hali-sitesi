"use strict";

const kok = document.documentElement;
const $ = (id) => document.getElementById(id);

/* ===== 1. Karanlık mod (localStorage ile hatırlanır) ===== */
function temaUygula(tema) {
  kok.setAttribute("data-theme", tema);
  const dugme = $("theme-toggle");
  if (dugme) dugme.textContent = tema === "dark" ? "Aydınlık" : "Karanlık";
}

function temaBaslat() {
  let kayitli = null;
  try {
    kayitli = localStorage.getItem("tema");
  } catch (e) {}
  temaUygula(kayitli || "light");

  const dugme = $("theme-toggle");
  if (!dugme) return;
  dugme.addEventListener("click", () => {
    const yeni = kok.getAttribute("data-theme") === "dark" ? "light" : "dark";
    temaUygula(yeni);
    try {
      localStorage.setItem("tema", yeni);
    } catch (e) {}
  });
}

/* ===== 2. Mobil menü ve "Halı modelleri" açılır menüsü ===== */
function menuBaslat() {
  const dugme = $("menu-toggle");
  const menu = $("main-nav");
  if (dugme && menu) {
    dugme.addEventListener("click", () => {
      const acik = menu.classList.toggle("acik");
      dugme.setAttribute("aria-expanded", String(acik));
    });
  }

  document.querySelectorAll(".nav-title").forEach((baslik) => {
    baslik.addEventListener("click", () => {
      const kutu = baslik.closest(".has-mega");
      const acik = kutu.classList.toggle("acik");
      baslik.setAttribute("aria-expanded", String(acik));
    });
  });
}

/* ===== 3. Favoriler (localStorage) ===== */
let favoriler = [];

function favoriOku() {
  try {
    return JSON.parse(localStorage.getItem("favoriler")) || [];
  } catch (e) {
    return [];
  }
}

function favoriYaz() {
  try {
    localStorage.setItem("favoriler", JSON.stringify(favoriler));
  } catch (e) {}
}

/* ===== 4. Veri çekme ve kart oluşturma ===== */
async function urunleriYukle() {
  const yanit = await fetch("data.json");
  if (!yanit.ok) throw new Error("Veri alınamadı: " + yanit.status);
  return yanit.json();
}

function kartOlustur(urun, degisince) {
  const kart = document.createElement("article");
  kart.className = "product-card";

  const resim = document.createElement("img");
  resim.src = urun.gorsel;
  resim.alt = urun.alt;
  resim.loading = "lazy";

  const govde = document.createElement("div");
  govde.className = "product-body";

  const baslik = document.createElement("h3");
  baslik.textContent = urun.ad;

  const bilgi = document.createElement("p");
  bilgi.className = "product-meta";
  bilgi.textContent = [urun.turAd, urun.mekanAd, urun.boyut]
    .filter(Boolean)
    .join(" · ");

  const fiyat = document.createElement("p");
  fiyat.className = "product-price";
  fiyat.textContent = urun.fiyat.toLocaleString("tr-TR") + " TL";

  const favori = document.createElement("button");
  favori.type = "button";
  favori.className = "fav-button";

  function favoriGuncelle() {
    const secili = favoriler.includes(urun.id);
    favori.textContent = secili ? "Favorilerden çıkar" : "Favorilere ekle";
    favori.setAttribute("aria-pressed", String(secili));
    kart.classList.toggle("favori", secili);
  }
  favoriGuncelle();

  favori.addEventListener("click", () => {
    if (favoriler.includes(urun.id)) {
      favoriler = favoriler.filter((id) => id !== urun.id);
    } else {
      favoriler.push(urun.id);
    }
    favoriYaz();
    favoriGuncelle();
    if (degisince) degisince();
  });

  govde.append(baslik, bilgi, fiyat, favori);
  kart.append(resim, govde);
  return kart;
}

function listele(kutu, liste, degisince) {
  kutu.replaceChildren();
  liste.forEach((urun) => kutu.appendChild(kartOlustur(urun, degisince)));
}

/* ===== 5. Ana sayfa: öne çıkan ürünler ===== */
async function anaSayfaBaslat() {
  const kutu = $("featured-list");
  if (!kutu) return;

  kutu.textContent = "Ürünler yükleniyor…";
  try {
    const urunler = await urunleriYukle();
    listele(kutu, urunler.filter((u) => u.oneCikan).slice(0, 4));
  } catch (hata) {
    kutu.textContent = "Ürünler yüklenemedi. Sayfayı yenileyip tekrar deneyin.";
  }
}

/* ===== 6. Koleksiyon: arama, filtre, URL parametreleri ===== */
async function koleksiyonBaslat() {
  const kutu = $("product-list");
  if (!kutu) return;

  const durum = $("status-message");
  const arama = $("search-input");
  const mekanSecim = $("room-select");
  const turSecim = $("type-select");
  const favSadece = $("favorites-only");
  const adres = new URLSearchParams(window.location.search);

  /* Menüden gelen ?mekan=salon veya ?tur=makine değerlerini seçim kutularına yaz */
  if (adres.get("mekan")) mekanSecim.value = adres.get("mekan");
  if (adres.get("tur")) turSecim.value = adres.get("tur");

  durum.textContent = "Ürünler yükleniyor…";

  let urunler;
  try {
    urunler = await urunleriYukle();
  } catch (hata) {
    durum.textContent =
      "Ürünler yüklenemedi. Sayfayı yenileyip tekrar deneyin.";
    return;
  }

  function filtrele() {
    const aranan = arama.value.trim().toLocaleLowerCase("tr");

    const sonuc = urunler.filter((u) => {
      const metin = (u.ad + " " + u.turAd + " " + u.mekanAd).toLocaleLowerCase(
        "tr",
      );
      if (aranan && !metin.includes(aranan)) return false;
      if (mekanSecim.value !== "hepsi" && u.mekan !== mekanSecim.value)
        return false;
      if (turSecim.value !== "hepsi" && u.tur !== turSecim.value) return false;
      if (favSadece.checked && !favoriler.includes(u.id)) return false;
      return true;
    });

    listele(kutu, sonuc, filtrele);
    durum.textContent = sonuc.length
      ? sonuc.length + " ürün bulundu."
      : "Aramanıza uygun ürün bulunamadı.";
  }

  arama.addEventListener("input", filtrele);
  mekanSecim.addEventListener("change", filtrele);
  turSecim.addEventListener("change", filtrele);
  favSadece.addEventListener("change", filtrele);
  filtrele();
}

/* ===== 7. İletişim formu doğrulaması ===== */
function formBaslat() {
  const form = $("contact-form");
  if (!form) return;

  const kurallar = {
    name: (d) =>
      d.trim().length >= 3 ? "" : "Ad soyad en az 3 karakter olmalı.",
    email: (d) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.trim())
        ? ""
        : "Geçerli bir e-posta adresi girin.",
    message: (d) =>
      d.trim().length >= 10 ? "" : "Mesaj en az 10 karakter olmalı.",
  };

  function kontrolEt(id) {
    const alan = $(id);
    const hata = kurallar[id](alan.value);
    $(id + "-error").textContent = hata;
    alan.setAttribute("aria-invalid", hata ? "true" : "false");
    return hata === "";
  }

  Object.keys(kurallar).forEach((id) => {
    $(id).addEventListener("input", () => kontrolEt(id));
  });

  form.addEventListener("submit", (olay) => {
    olay.preventDefault();
    const gecerli = Object.keys(kurallar).map(kontrolEt).every(Boolean);
    $("form-success").textContent = gecerli
      ? "Mesajınız alındı. Teşekkürler."
      : "";
    if (gecerli) form.reset();
  });
}

/* ===== Başlat ===== */
favoriler = favoriOku();
temaBaslat();
menuBaslat();
anaSayfaBaslat();
koleksiyonBaslat();
formBaslat();
