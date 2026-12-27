// Tres mejoras; la página funciona completa sin este archivo.
const root = document.documentElement;
const still = matchMedia("(prefers-reduced-motion: reduce)");

const theme = document.getElementById("theme");
theme.hidden = false;
theme.addEventListener("click", () => {
  const now = root.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  const next = now === "dark" ? "light" : "dark";
  const apply = () => { root.dataset.theme = next; };
  if (document.startViewTransition && !still.matches) document.startViewTransition(apply); else apply();
  try { localStorage.setItem("theme", next); } catch { /* sin almacenamiento: dura esta visita */ }
});

const copy = document.getElementById("copy");
if (navigator.clipboard) {
  const label = copy.textContent;
  copy.hidden = false;
  copy.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(copy.dataset.mail); } catch { return; }
    copy.textContent = document.getElementById("said").textContent = copy.dataset.done;
    setTimeout(() => { copy.textContent = label; document.getElementById("said").textContent = ""; }, 2000);
  });
}

// La cascada cae una vez, cuando se ve.
const sky = document.querySelector(".sky");
new IntersectionObserver((seen, watcher) => {
  if (!seen[0].isIntersecting) return;
  sky.classList.add("play");
  watcher.disconnect();
}, { threshold: .35 }).observe(sky);
