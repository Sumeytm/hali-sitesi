/* Son gezilen ürünler: ürün sayfasına girilince id localStorage'a yazılır,
   ana sayfada ve ürün sayfasında "Son gezdiğiniz ürünler" bölümü gösterilir. */
import { urunleriYukle } from "./veri.js";
import { kartOlustur } from "./kart.js";

const ANAHTAR = "gezilenler";
const EN_COK = 8;

function oku() {
  try {
    const veri = JSON.parse(localStorage.getItem(ANAHTAR));
    return Array.isArray(veri) ? veri : [];
  } catch (hata) {
    return [];
  }
}

/* En son gezilen ürün başa gelir, aynı ürün iki kez yazılmaz */
export function gezileniKaydet(id) {
  const yeni = [id, ...oku().filter((x) => x !== id)].slice(0, EN_COK);
  try {
    localStorage.setItem(ANAHTAR, JSON.stringify(yeni));
  } catch (hata) {}
}

async function gezilenleriGoster() {
  /* Ana sayfada öne çıkanların, ürün sayfasında benzer ürünlerin altına eklenir */
  const oncekiBolum = document.getElementById("featured-list")
    ? document.getElementById("featured-list").closest("section")
    : document.querySelector(".related");
  if (!oncekiBolum) return;

  /* Ürün sayfasında şu an bakılan ürün listede gösterilmez */
  const suAnki = Number(new URLSearchParams(window.location.search).get("id"));
  const idler = oku().filter((id) => id !== suAnki);
  if (idler.length === 0) return;

  let urunler;
  try {
    urunler = await urunleriYukle();
  } catch (hata) {
    return;
  }
  const liste = idler
    .map((id) => urunler.find((u) => u.id === id))
    .filter(Boolean);
  if (liste.length === 0) return;

  const bolum = document.createElement("section");
  bolum.className = "recent related";
  bolum.setAttribute("aria-label", "Son gezilen ürünler");

  const ust = document.createElement("div");
  ust.className = "recent-head";
  const baslik = document.createElement("h2");
  baslik.textContent = "Son gezdiğiniz ürünler";
  const temizle = document.createElement("button");
  temizle.type = "button";
  temizle.className = "link-button";
  temizle.textContent = "Geçmişi temizle";
  temizle.addEventListener("click", () => {
    try {
      localStorage.removeItem(ANAHTAR);
    } catch (hata) {}
    bolum.remove();
  });
  ust.append(baslik, temizle);

  const izgara = document.createElement("div");
  izgara.className = "product-grid";
  liste.slice(0, 4).forEach((urun) => izgara.appendChild(kartOlustur(urun)));

  bolum.append(ust, izgara);
  oncekiBolum.after(bolum);
}

gezilenleriGoster();
