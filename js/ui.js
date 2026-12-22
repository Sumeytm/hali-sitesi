/* Küçük bildirim kutusu (toast): "Sepete eklendi" gibi geri bildirimler için */
export function toastGoster(mesaj) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }
  toast.textContent = mesaj;
  toast.classList.add("gorunur");
  clearTimeout(toastGoster.zaman);
  toastGoster.zaman = setTimeout(() => toast.classList.remove("gorunur"), 2200);
}
