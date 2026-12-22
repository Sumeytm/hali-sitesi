/* Tüm sayfalarda çalışan ortak kod: tema, menü, paneller ve sayfaya özel listeler */
import { urunleriYukle, fiyatHesapla } from "./veri.js";
import { kartOlustur } from "./kart.js";
import { panelleriBaslat } from "./panel.js";
import "./footer.js";
import "./gezilen.js";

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
      const acik = menu.classList.toggle("open");
      dugme.setAttribute("aria-expanded", String(acik));
    });
  }

  document.querySelectorAll(".nav-title").forEach((baslik) => {
    baslik.addEventListener("click", () => {
      const kutu = baslik.closest(".has-mega");
      const acik = kutu.classList.toggle("open");
      baslik.setAttribute("aria-expanded", String(acik));
    });
  });
}

/* ===== 3. Ürün listeleme yardımcısı ===== */
function urunleriListele(kutu, liste) {
  kutu.replaceChildren();
  liste.forEach((urun) => kutu.appendChild(kartOlustur(urun)));
}

/* ===== 4. Ana sayfa: öne çıkan ürünler ===== */
async function anaSayfaBaslat() {
  const kutu = $("featured-list");
  if (!kutu) return;

  kutu.textContent = "Ürünler yükleniyor…";
  try {
    const urunler = await urunleriYukle();
    urunleriListele(kutu, urunler.filter((u) => u.oneCikan).slice(0, 4));
  } catch (hata) {
    kutu.textContent = "Ürünler yüklenemedi. Sayfayı yenileyip tekrar deneyin.";
  }
}

/* ===== 5. İndirim sayfası ===== */
async function indirimBaslat() {
  const kutu = $("discount-list");
  if (!kutu) return;

  const durum = $("status-message");
  durum.textContent = "Ürünler yükleniyor…";
  try {
    const urunler = await urunleriYukle();
    const indirimli = urunler
      .filter((u) => u.indirim)
      .sort((a, b) => b.indirim - a.indirim);
    urunleriListele(kutu, indirimli);
    durum.textContent = indirimli.length + " üründe indirim var.";
  } catch (hata) {
    durum.textContent =
      "Ürünler yüklenemedi. Sayfayı yenileyip tekrar deneyin.";
  }
}

/* ===== 6. Koleksiyon: arama, filtre, sıralama, URL parametreleri ===== */
async function koleksiyonBaslat() {
  const kutu = $("product-list");
  if (!kutu) return;

  const durum = $("status-message");
  const arama = $("search-input");
  const mekanSecim = $("room-select");
  const turSecim = $("type-select");
  const siralama = $("sort-select");
  const favSadece = $("favorites-only");
  const adres = new URLSearchParams(window.location.search);

  /* Menüden gelen ?mekan=salon veya ?tur=makine değerlerini seçim kutularına yaz */
  if (adres.get("mekan")) mekanSecim.value = adres.get("mekan");
  if (adres.get("tur")) turSecim.value = adres.get("tur");
  /* Üstteki arama simgesi koleksiyon.html#search adresine gelir */
  if (window.location.hash === "#search") arama.focus();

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
    const favoriIdleri = JSON.parse(localStorage.getItem("favoriler") || "[]");

    const sonuc = urunler.filter((u) => {
      const metin = (u.ad + " " + u.turAd + " " + u.mekanAd).toLocaleLowerCase(
        "tr",
      );
      if (aranan && !metin.includes(aranan)) return false;
      if (mekanSecim.value !== "hepsi" && u.mekan !== mekanSecim.value)
        return false;
      if (turSecim.value !== "hepsi" && u.tur !== turSecim.value) return false;
      if (favSadece.checked && !favoriIdleri.includes(u.id)) return false;
      return true;
    });

    if (siralama.value === "artan") {
      sonuc.sort((a, b) => fiyatHesapla(a).yeni - fiyatHesapla(b).yeni);
    } else if (siralama.value === "azalan") {
      sonuc.sort((a, b) => fiyatHesapla(b).yeni - fiyatHesapla(a).yeni);
    }

    urunleriListele(kutu, sonuc);
    durum.textContent = sonuc.length
      ? sonuc.length + " ürün bulundu."
      : "Aramanıza uygun ürün bulunamadı.";
  }

  arama.addEventListener("input", filtrele);
  mekanSecim.addEventListener("change", filtrele);
  turSecim.addEventListener("change", filtrele);
  siralama.addEventListener("change", filtrele);
  favSadece.addEventListener("change", filtrele);
  /* "Sadece favoriler" açıkken favori değişirse liste yenilenir */
  document.addEventListener("depo-degisti", () => {
    if (favSadece.checked) filtrele();
  });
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
temaBaslat();
menuBaslat();
panelleriBaslat();
anaSayfaBaslat();
indirimBaslat();
koleksiyonBaslat();
formBaslat();
