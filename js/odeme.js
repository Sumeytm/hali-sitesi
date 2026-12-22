/* Ödeme sayfası (DEMO): sipariş özeti, form doğrulaması, sipariş onayı.
   Kart bilgisi hiçbir yere gönderilmez, kaydedilmez ve konsola yazılmaz. */
import { urunleriYukle, fiyatHesapla, paraYaz, sepet } from "./veri.js";

const $ = (id) => document.getElementById(id);
let siparisTamamlandi = false;

/* ===== Doğrulama yardımcıları ===== */
function luhnGecerliMi(numara) {
  let toplam = 0;
  let cift = false;
  for (let i = numara.length - 1; i >= 0; i--) {
    let basamak = Number(numara[i]);
    if (cift) {
      basamak *= 2;
      if (basamak > 9) basamak -= 9;
    }
    toplam += basamak;
    cift = !cift;
  }
  return toplam % 10 === 0;
}

function sonKullanmaGecerliMi(deger) {
  const eslesme = /^(\d{2})\/(\d{2})$/.exec(deger.trim());
  if (!eslesme) return false;
  const ay = Number(eslesme[1]);
  const yil = 2000 + Number(eslesme[2]);
  if (ay < 1 || ay > 12) return false;
  return new Date(yil, ay, 1) > new Date();
}

const kurallar = {
  fullname: (d) =>
    d.trim().length >= 3 ? "" : "Ad soyad en az 3 karakter olmalı.",
  email: (d) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.trim())
      ? ""
      : "Geçerli bir e-posta adresi girin.",
  phone: (d) =>
    /^(\+90|0)?5\d{9}$/.test(d.replace(/[\s()-]/g, ""))
      ? ""
      : "Geçerli bir cep telefonu girin (örn. 0532 123 45 67).",
  city: (d) => (d.trim().length >= 2 ? "" : "İl bilgisini girin."),
  district: (d) => (d.trim().length >= 2 ? "" : "İlçe bilgisini girin."),
  address: (d) =>
    d.trim().length >= 10 ? "" : "Adres en az 10 karakter olmalı.",
  cardName: (d) => (d.trim().length >= 3 ? "" : "Karttaki ismi girin."),
  cardNumber: (d) => {
    const numara = d.replace(/\s/g, "");
    return /^\d{13,19}$/.test(numara) && luhnGecerliMi(numara)
      ? ""
      : "Geçerli bir kart numarası girin.";
  },
  cardExpiry: (d) =>
    sonKullanmaGecerliMi(d)
      ? ""
      : "Geçerli bir son kullanma tarihi girin (AA/YY).",
  cardCvv: (d) =>
    /^\d{3,4}$/.test(d.trim()) ? "" : "CVV 3 veya 4 haneli olmalı.",
};

function kontrolEt(id) {
  const alan = $(id);
  const hata = kurallar[id](alan.value);
  $(id + "-error").textContent = hata;
  alan.setAttribute("aria-invalid", hata ? "true" : "false");
  return hata === "";
}

/* ===== Sipariş özeti ===== */
async function sepetSatirlariniAl() {
  const urunler = await urunleriYukle();
  return sepet
    .liste()
    .map((s) => {
      const urun = urunler.find((u) => u.id === s.id);
      if (!urun) return null;
      const fiyat = fiyatHesapla(urun, s.ebat);
      return {
        urun,
        ebat: s.ebat,
        adet: s.adet,
        birim: fiyat.yeni,
        toplam: fiyat.yeni * s.adet,
      };
    })
    .filter(Boolean);
}

function satirOlustur(etiket, deger, sinif) {
  const p = document.createElement("p");
  p.className = "total-row" + (sinif ? " " + sinif : "");
  const e = document.createElement("span");
  e.textContent = etiket;
  const d = document.createElement("span");
  d.textContent = deger;
  p.append(e, d);
  return p;
}

async function ozetiCiz() {
  if (siparisTamamlandi) return;
  const ozet = $("order-summary");
  const form = $("checkout-form");

  let satirlar;
  try {
    satirlar = await sepetSatirlariniAl();
  } catch (hata) {
    ozet.textContent = "Ürünler yüklenemedi. Sayfayı yenileyin.";
    return;
  }

  ozet.replaceChildren();
  const baslik = document.createElement("h2");
  baslik.textContent = "Sipariş özeti";
  ozet.appendChild(baslik);

  if (satirlar.length === 0) {
    form.hidden = true;
    const mesaj = document.createElement("p");
    mesaj.textContent = "Sepetiniz boş. Ödeme yapmak için önce ürün ekleyin.";
    const bag = document.createElement("a");
    bag.className = "button";
    bag.href = "koleksiyon.html";
    bag.textContent = "Koleksiyona göz at";
    ozet.append(mesaj, bag);
    return;
  }
  form.hidden = false;

  const liste = document.createElement("ul");
  liste.className = "summary-list";
  let araToplam = 0;
  satirlar.forEach((s) => {
    araToplam += s.toplam;
    const li = document.createElement("li");
    const resim = document.createElement("img");
    resim.src = s.urun.gorsel;
    resim.alt = s.urun.alt;
    const yazi = document.createElement("div");
    const ad = document.createElement("strong");
    ad.textContent = s.urun.ad;
    const detay = document.createElement("span");
    detay.textContent = s.ebat + " cm · " + s.adet + " adet";
    yazi.append(ad, detay);
    const tutar = document.createElement("span");
    tutar.className = "summary-price";
    tutar.textContent = paraYaz(s.toplam);
    li.append(resim, yazi, tutar);
    liste.appendChild(li);
  });

  ozet.append(
    liste,
    satirOlustur("Ara toplam", paraYaz(araToplam)),
    satirOlustur("Kargo", "Ücretsiz"),
    satirOlustur("Toplam", paraYaz(araToplam), "total-final"),
  );
}

/* ===== Sipariş onayı ===== */
function onayiGoster(satirlar, form) {
  const siparisNo =
    "HLR-" + String(Math.floor(100000 + Math.random() * 900000));
  const toplam = satirlar.reduce((t, s) => t + s.toplam, 0);

  $("order-number").textContent = "Sipariş numaranız: " + siparisNo;
  $("order-mail").textContent =
    "Onay e-postası " +
    $("email").value.trim() +
    " adresine gönderilmiş gibi kabul edilir (demo).";
  $("order-total").textContent = "Toplam: " + paraYaz(toplam);

  const liste = $("order-lines");
  liste.replaceChildren();
  satirlar.forEach((s) => {
    const li = document.createElement("li");
    li.textContent = s.urun.ad + " · " + s.ebat + " cm · " + s.adet + " adet";
    liste.appendChild(li);
  });

  siparisTamamlandi = true;
  form.reset();
  form.hidden = true;
  $("order-summary").hidden = true;
  $("order-success").hidden = false;
  $("order-success").scrollIntoView({ behavior: "smooth", block: "start" });
  sepet.temizle();
}

function baslat() {
  const form = $("checkout-form");
  if (!form) return;

  Object.keys(kurallar).forEach((id) => {
    $(id).addEventListener("input", () => kontrolEt(id));
  });

  /* Kart numarası dörtlü gruplanır, son kullanma tarihine otomatik "/" eklenir */
  $("cardNumber").addEventListener("input", (olay) => {
    olay.target.value = olay.target.value
      .replace(/\D/g, "")
      .slice(0, 19)
      .replace(/(.{4})/g, "$1 ")
      .trim();
  });
  $("cardExpiry").addEventListener("input", (olay) => {
    let rakamlar = olay.target.value.replace(/\D/g, "").slice(0, 4);
    if (rakamlar.length > 2)
      rakamlar = rakamlar.slice(0, 2) + "/" + rakamlar.slice(2);
    olay.target.value = rakamlar;
  });
  $("cardCvv").addEventListener("input", (olay) => {
    olay.target.value = olay.target.value.replace(/\D/g, "").slice(0, 4);
  });

  form.addEventListener("submit", async (olay) => {
    olay.preventDefault();
    const sonuclar = Object.keys(kurallar).map((id) => [id, kontrolEt(id)]);
    const ilkHata = sonuclar.find(([, gecerli]) => !gecerli);
    if (ilkHata) {
      $(ilkHata[0]).focus();
      return;
    }
    try {
      const satirlar = await sepetSatirlariniAl();
      if (satirlar.length === 0) return;
      onayiGoster(satirlar, form);
    } catch (hata) {
      $("form-status").textContent =
        "Sipariş oluşturulamadı. Lütfen tekrar deneyin.";
    }
  });

  document.addEventListener("depo-degisti", ozetiCiz);
  ozetiCiz();
}

baslat();
