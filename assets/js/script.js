// La página se lee completa sin este archivo; aquí viven el cielo y las respuestas al tacto.
import { createSky } from "./sky.js";

const root = document.documentElement;
const $ = id => document.getElementById(id);
const still = matchMedia("(prefers-reduced-motion: reduce)");
const day = matchMedia("(prefers-color-scheme: light)");
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch { /* sin almacenamiento */ } } };
const isDay = () => (root.dataset.theme || (day.matches ? "light" : "dark")) === "light";

// Cielo
const hero = document.querySelector(".hero"), text = document.querySelector(".hero-text");
const sky = createSky($("sky"), { isDay, textBox });
function textBox() {
  const b = hero.getBoundingClientRect(), r = document.createRange();
  r.selectNodeContents(text);
  const right = Math.max(...[...r.getClientRects()].filter(q => q.width < text.clientWidth || text.clientWidth < 500).map(q => q.right));
  return { bottom: text.getBoundingClientRect().bottom - b.top, right: right - b.left };
}
const where = e => { const b = hero.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
hero.addEventListener("click", e => {
  if (e.target.closest("a, button") || String(getSelection())) return;
  sky.launchAt(...where(e));
});
hero.addEventListener("pointermove", e => {
  if (e.pointerType !== "mouse") return;
  const [x, y] = where(e);
  sky.setAim(e.target.closest(".hero-text") ? null : { x, y });
});
hero.addEventListener("pointerleave", () => sky.setAim(null));
$("launch").hidden = false;
$("launch").addEventListener("click", () => sky.launch());

// Tema
const theme = $("theme");
theme.hidden = false;
theme.addEventListener("click", () => {
  const next = isDay() ? "dark" : "light";
  const apply = () => { root.dataset.theme = next; tint(); sky.repaint(); };
  if (document.startViewTransition && !still.matches) document.startViewTransition(apply); else apply();
  store.set("theme", next);
});
day.addEventListener("change", () => { tint(); sky.repaint(); });
// La barra del navegador sigue al tema elegido.
function tint() { for (const m of document.querySelectorAll("meta[name=theme-color]")) m.content = isDay() ? "#b9d7f6" : "#050b1e"; }
tint();

// Un solo control detiene todo lo que se mueve solo: cielo y reloj.
const motion = $("motion"), clock = $("clock");
let moving = store.get("motion") ? store.get("motion") === "on" : !still.matches, clockSeen = false;
const applyMotion = () => {
  root.dataset.motion = moving ? "on" : "off";
  motion.setAttribute("aria-label", moving ? motion.dataset.pause : motion.dataset.play);
  motion.title = motion.getAttribute("aria-label");
  sky.setMoving(moving);
  if (moving && clockSeen) clock.play().catch(() => {}); else clock.pause();
};
motion.hidden = false;
motion.addEventListener("click", () => { moving = !moving; store.set("motion", moving ? "on" : "off"); applyMotion(); });
still.addEventListener("change", () => { if (!store.get("motion")) { moving = !still.matches; applyMotion(); } });
new IntersectionObserver(([e]) => { clockSeen = e.isIntersecting; applyClock(); }, { rootMargin: "200px" }).observe(clock);
function applyClock() { if (moving && clockSeen) clock.play().catch(() => {}); else clock.pause(); }
applyMotion();

// Huella: la energía y el punto de impacto cambian qué detectores se encienden.
const field = $("field"), energy = $("energy"), ring = $("ring"), dots = [...field.querySelectorAll("circle:not(#ring)")];
const pos = dots.map(d => [+d.getAttribute("cx"), +d.getAttribute("cy"), .8 + (Math.sin(d.getAttribute("cx") * 12.9 + d.getAttribute("cy") * 78.2) * 43758.5 % 1) * .2]);
let core = [field.dataset.x, field.dataset.y].map(Number);
function footprint(wave) {
  const e = energy.value / 100;
  field.classList.toggle("wave", wave);
  // En este dibujo, el anillo con más energía cae justo a la distancia de decaimiento.
  ring.setAttribute("cx", core[0]); ring.setAttribute("cy", core[1]); ring.style.r = `${22 + 78 * e}px`;
  dots.forEach((dot, i) => {
    const [x, y, n] = pos[i], d = Math.hypot(x - core[0], y - core[1]);
    dot.style.setProperty("--v", Math.min(1, (.3 + 1.5 * e) * Math.exp(-d / (22 + 78 * e)) * n).toFixed(3));
    if (wave) dot.style.setProperty("--t", `${Math.round(d * 1.5)}ms`);
  });
  energy.style.setProperty("--p", `${energy.value}%`);
  const word = energy.dataset.words.split("|")[Math.min(2, Math.floor(e * 3))];
  energy.setAttribute("aria-valuetext", word);
  $("level").textContent = word;
}
energy.disabled = false;
energy.addEventListener("input", () => footprint(false));
field.addEventListener("click", ev => {
  const p = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(field.getScreenCTM().inverse());
  core = [p.x, p.y];
  footprint(true);
});
footprint(false);

// Biodex: pestañas con flechas, según el patrón de ARIA.
const tabs = [...document.querySelectorAll("[role=tab]")], phone = document.querySelector(".phone");
document.querySelector("[role=tablist]").hidden = false;
phone.classList.add("tabbed");
const narrow = matchMedia("(max-width: 820px)");
const turn = () => document.querySelector("[role=tablist]").setAttribute("aria-orientation", narrow.matches ? "horizontal" : "vertical");
narrow.addEventListener("change", turn); turn();
function show(i, focus) {
  tabs.forEach((t, k) => {
    t.setAttribute("aria-selected", k === i);
    t.tabIndex = k === i ? 0 : -1;
    const panel = $(t.getAttribute("aria-controls"));
    panel.dataset.at = Math.sign(k - i);
    panel.toggleAttribute("inert", k !== i);
    panel.setAttribute("aria-hidden", k !== i);
  });
  if (focus) tabs[i].focus();
}
tabs.forEach((t, i) => {
  t.addEventListener("click", () => show(i));
  t.addEventListener("keydown", e => {
    const to = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault(); show((to + tabs.length) % tabs.length, true);
  });
});
show(0);

// Las pantallas avanzan solas, siguiendo el uso real, hasta que alguien toma el control.
let phoneSeen = false, touched = false, step = 0;
new IntersectionObserver(([e]) => { phoneSeen = e.isIntersecting; }, { threshold: .5 }).observe(phone);
for (const type of ["click", "keydown", "focusin"]) document.querySelector(".steps").addEventListener(type, () => { touched = true; });
setInterval(() => {
  if (touched || !moving || !phoneSeen || document.hidden || document.querySelector(".biodex .say:hover")) return;
  show(step = (step + 1) % tabs.length);
}, 3800);

// Los pulsos corren solo a la vista; las barras se encienden al llegar a ellas.
new IntersectionObserver(([e]) => e.target.classList.toggle("seen", e.isIntersecting)).observe(document.querySelector(".net"));
const skills = document.querySelector(".skills ul");
if (moving) {
  skills.classList.add("waiting");
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { skills.classList.remove("waiting"); o.disconnect(); } }, { threshold: .3 }).observe(skills);
}

// Correo
const copy = $("copy");
if (navigator.clipboard) {
  const label = copy.textContent;
  copy.hidden = false;
  copy.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(copy.dataset.mail); } catch { return; }
    copy.textContent = $("said").textContent = copy.dataset.done;
    setTimeout(() => { copy.textContent = label; $("said").textContent = ""; }, 2000);
  });
}
