/* Alt bilgi: bülten kutusu, bağlantı sütunları, iletişim bilgisi ve sosyal medya.
   Her sayfadaki <footer class="site-footer"> öğesinin en üstüne eklenir. */

/* Dükkân bilgilerini buradan değiştir */
const DUKKAN = {
  adres: "Adresinizi buraya yazın",
  telefon: "+90 000 000 00 00",
  eposta: "info@halora.example",
  facebook: "https://www.facebook.com/",
  instagram: "https://www.instagram.com/",
};

const MENU = [
  ["Ana sayfa", "index.html"],
  ["Tüm koleksiyon", "koleksiyon.html"],
  ["İndirim", "indirim.html"],
  ["İletişim", "iletisim.html"],
];

const SOZLESMELER = [
  ["İptal ve İade Koşulları", "bilgi.html#iade"],
  ["Mesafeli Satış Sözleşmesi", "bilgi.html#mesafeli"],
  ["Gizlilik Sözleşmesi", "bilgi.html#gizlilik"],
  ["Üyelik Sözleşmesi", "bilgi.html#uyelik"],
  ["KVKK Bilgilendirme Metni", "bilgi.html#kvkk"],
];

const SVG_NS = "http://www.w3.org/2000/svg";

function eleman(etiket, sinif, metin) {
  const e = document.createElement(etiket);
  if (sinif) e.className = sinif;
  if (metin) e.textContent = metin;
  return e;
}

function svgSimge(parcalar) {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", "22");
  svg.setAttribute("height", "22");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.8");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  parcalar.forEach(([ad, ozellikler]) => {
    const parca = document.createElementNS(SVG_NS, ad);
    Object.entries(ozellikler).forEach(([k, v]) => parca.setAttribute(k, v));
    svg.appendChild(parca);
  });
  return svg;
}

function baglantiSutunu(baslik, liste) {
  const sutun = eleman("nav", "footer-col");
  sutun.setAttribute("aria-label", baslik);
  sutun.appendChild(eleman("h3", "", baslik));
  const ul = eleman("ul");
  liste.forEach(([metin, adres]) => {
    const li = eleman("li");
    const a = eleman("a", "", metin);
    a.href = adres;
    li.appendChild(a);
    ul.appendChild(li);
  });
  sutun.appendChild(ul);
  return sutun;
}

function bultenOlustur() {
  const kutu = eleman("div", "footer-news");
  kutu.appendChild(eleman("h2", "", "İlk siparişe %10 indirim 🎁"));

  const form = eleman("form", "news-form");
  form.noValidate = true;

  const etiket = eleman("label", "visually-hidden", "E-posta adresiniz");
  etiket.htmlFor = "news-email";

  const alan = eleman("input");
  alan.type = "email";
  alan.id = "news-email";
  alan.name = "email";
  alan.placeholder = "E-posta";
  alan.autocomplete = "email";
  alan.required = true;

  const dugme = eleman("button", "news-submit");
  dugme.type = "submit";
  dugme.setAttribute("aria-label", "Bültene abone ol");
  dugme.textContent = "›";

  const mesaj = eleman("p", "news-message");
  mesaj.setAttribute("role", "status");
  mesaj.setAttribute("aria-live", "polite");

  form.append(etiket, alan, dugme);

  /* Doğrulama: adres geçerliyse teşekkür yazılır. Bilgi hiçbir yere kaydedilmez veya gönderilmez. */
  form.addEventListener("submit", (olay) => {
    olay.preventDefault();
    const gecerli = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(alan.value.trim());
    alan.setAttribute("aria-invalid", gecerli ? "false" : "true");
    mesaj.classList.toggle("hata", !gecerli);
    if (gecerli) {
      mesaj.textContent =
        "Teşekkürler! (Demo: e-posta adresiniz kaydedilmedi.)";
      form.reset();
    } else {
      mesaj.textContent = "Geçerli bir e-posta adresi girin.";
    }
  });

  kutu.append(form, mesaj);
  return kutu;
}

function iletisimSutunu() {
  const sutun = eleman("div", "footer-col");
  sutun.appendChild(eleman("h3", "", "İletişim"));
  [
    ["Adres:", DUKKAN.adres],
    ["Tel:", DUKKAN.telefon],
    ["E-posta:", DUKKAN.eposta],
  ].forEach(([etiket, deger]) => {
    const p = eleman("p", "footer-contact");
    p.appendChild(eleman("strong", "", etiket));
    p.appendChild(eleman("span", "", deger));
    sutun.appendChild(p);
  });
  return sutun;
}

function sosyalOlustur() {
  const ul = eleman("ul", "footer-social");
  const liste = [
    [
      "Facebook",
      DUKKAN.facebook,
      [
        [
          "path",
          {
            d: "M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.5V11H7v4h2.5v6h4v-6H16l.5-4h-3V8.8c0-.5.2-.8 1-.8z",
          },
        ],
      ],
    ],
    [
      "Instagram",
      DUKKAN.instagram,
      [
        ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "5" }],
        ["circle", { cx: "12", cy: "12", r: "4" }],
        ["circle", { cx: "17.5", cy: "6.5", r: "0.6" }],
      ],
    ],
  ];
  liste.forEach(([ad, adres, parcalar]) => {
    const li = eleman("li");
    const a = eleman("a");
    a.href = adres;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.setAttribute("aria-label", ad);
    a.appendChild(svgSimge(parcalar));
    li.appendChild(a);
    ul.appendChild(li);
  });
  return ul;
}

function altBilgiBaslat() {
  const alt = document.querySelector(".site-footer");
  if (!alt) return;

  const ust = eleman("div", "footer-top");
  const sutunlar = eleman("div", "footer-cols");
  sutunlar.append(
    baglantiSutunu("Menü", MENU),
    baglantiSutunu("Sözleşmeler", SOZLESMELER),
    iletisimSutunu(),
  );

  ust.append(bultenOlustur(), sutunlar, sosyalOlustur());
  alt.prepend(ust);
}

altBilgiBaslat();
