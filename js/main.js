"use strict";

/* ===== localStorage yardımcıları ===== */
const STORAGE_KEYS = {
  theme: "tema",
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    /* depolama kapalıysa site yine de çalışır */
  }
}

/* ===== Mobil menü ===== */
function initMenu() {
  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("main-nav");
  if (!toggle || !nav) return;

  function setOpen(isOpen) {
    nav.classList.toggle("open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
  }

  toggle.addEventListener("click", () => {
    setOpen(!nav.classList.contains("open"));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
}

/* ===== Karanlık mod ===== */
function initTheme() {
  const button = document.getElementById("theme-toggle");
  const saved = readStorage(STORAGE_KEYS.theme, null);
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  let current = saved || (prefersDark ? "dark" : "light");

  function applyTheme() {
    document.documentElement.dataset.theme = current;
    if (button) {
      button.textContent = current === "dark" ? "Aydınlık" : "Karanlık";
    }
  }

  applyTheme();

  if (!button) return;
  button.addEventListener("click", () => {
    current = current === "dark" ? "light" : "dark";
    writeStorage(STORAGE_KEYS.theme, current);
    applyTheme();
  });
}

/* ===== Başlat ===== */
initTheme();
initMenu();
