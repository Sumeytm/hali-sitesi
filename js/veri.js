/* Ortak veri işlemleri: ürün verisi, ebat ve fiyat hesabı, favoriler, sepet */

/* Her ebatın fiyat çarpanı. data.json'daki "fiyat", 160x230 ebadın liste fiyatıdır. */
export const EBATLAR = [
  { ad: "100x300", carpan: 0.82 },
  { ad: "160x230", carpan: 1 },
  { ad: "200x290", carpan: 1.58 },
  { ad: "240x340", carpan: 2.22 },
];
export const VARSAYILAN_EBAT = "160x230";

/* data.json bir kez çekilir, sonraki çağrılar aynı sonucu kullanır */
let veriSozu = null;
export function urunleriYukle() {
  if (!veriSozu) {
    veriSozu = fetch("data.json")
      .then((yanit) => {
        if (!yanit.ok) throw new Error("Veri alınamadı: " + yanit.status);
        return yanit.json();
      })
      .catch((hata) => {
        veriSozu = null;
        throw hata;
      });
  }
  return veriSozu;
}

function elliyeYuvarla(sayi) {
  return Math.round(sayi / 50) * 50;
}

/* Bir ürünün seçilen ebattaki fiyatı: liste fiyatı, indirimli fiyat ve indirim oranı */
export function fiyatHesapla(urun, ebatAdi = VARSAYILAN_EBAT) {
  const ebat = EBATLAR.find((e) => e.ad === ebatAdi) || EBATLAR[1];
  const liste = elliyeYuvarla(urun.fiyat * ebat.carpan);
  const oran = urun.indirim || 0;
  const yeni = oran ? elliyeYuvarla((liste * (100 - oran)) / 100) : liste;
  return { liste, yeni, oran };
}

export function paraYaz(sayi) {
  return sayi.toLocaleString("tr-TR") + " TL";
}

/* ===== localStorage yardımcıları ===== */
function oku(anahtar) {
  try {
    const veri = JSON.parse(localStorage.getItem(anahtar));
    return Array.isArray(veri) ? veri : [];
  } catch (hata) {
    return [];
  }
}

function yaz(anahtar, deger) {
  try {
    localStorage.setItem(anahtar, JSON.stringify(deger));
  } catch (hata) {}
  /* Sayfadaki rozetler, paneller ve düğmeler bu olayı dinleyip kendini günceller */
  document.dispatchEvent(new CustomEvent("depo-degisti"));
}

export const favoriler = {
  liste: () => oku("favoriler"),
  var: (id) => oku("favoriler").includes(id),
  degistir(id) {
    const liste = oku("favoriler");
    const yeni = liste.includes(id)
      ? liste.filter((x) => x !== id)
      : [...liste, id];
    yaz("favoriler", yeni);
    return yeni.includes(id);
  },
};

const EN_COK_ADET = 10;

export const sepet = {
  liste: () => oku("sepet"),
  ekle(id, ebat, adet = 1) {
    const liste = oku("sepet");
    const satir = liste.find((s) => s.id === id && s.ebat === ebat);
    if (satir) satir.adet = Math.min(satir.adet + adet, EN_COK_ADET);
    else liste.push({ id, ebat, adet });
    yaz("sepet", liste);
  },
  adetDegistir(id, ebat, fark) {
    let liste = oku("sepet");
    const satir = liste.find((s) => s.id === id && s.ebat === ebat);
    if (!satir) return;
    satir.adet = Math.min(satir.adet + fark, EN_COK_ADET);
    if (satir.adet <= 0) liste = liste.filter((s) => s !== satir);
    yaz("sepet", liste);
  },
  sil(id, ebat) {
    yaz(
      "sepet",
      oku("sepet").filter((s) => !(s.id === id && s.ebat === ebat)),
    );
  },
  temizle() {
    yaz("sepet", []);
  },
  toplamAdet: () => oku("sepet").reduce((toplam, s) => toplam + s.adet, 0),
};
