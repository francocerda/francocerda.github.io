"""Genera index.html (español) y en/index.html (inglés). Uso: python3 tools/build.py
Los textos de ambos idiomas viven juntos aquí para que nunca se desfasen."""
import json, math
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
URL = "https://francocerda.github.io"
MAIL = "franco.cerda@usm.cl"
LINKEDIN = "https://www.linkedin.com/in/franco-cerda-a21a85276/"


def field():
    """Red de detectores vista desde arriba: centro denso y borde disperso. Esquema, no la geometría de SWGO."""
    core, energy, dots = (150, 215), .55, []

    def dot(x, y, r):
        d = math.hypot(x - core[0], y - core[1])
        v = min(1, (.3 + 1.5 * energy) * math.exp(-d / (22 + 78 * energy)))
        dots.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" style="--v:{v:.2f}"/>')

    for gap, r, lo, hi in ((17, 5.6, 0, 112), (33, 5.6, 122, 196)):
        n = int(hi / gap) + 2
        for j in range(-n, n + 1):
            for i in range(-n, n + 1):
                x, y = (i + (j % 2) / 2) * gap, j * gap * .866
                if lo <= math.hypot(x, y) <= hi:
                    dot(200 + x, 200 + y, r)
    ring = f'<circle id="ring" cx="{core[0]}" cy="{core[1]}" r="{22 + 78 * energy:.1f}"/>'
    return f'<svg id="field" viewBox="0 0 400 400" data-x="{core[0]}" data-y="{core[1]}" aria-hidden="true">{"".join(dots)}{ring}</svg>'


def net():
    """Tres entradas, una capa intermedia y una salida. Esquema, no la arquitectura real."""
    a, b, c = [(14, y) for y in (40, 120, 200)], [(120, y) for y in (24, 88, 152, 216)], [(226, 120)]
    links = [(p, q, 0) for p in a for q in b] + [(p, q, 1) for p in b for q in c]
    base = "".join(f"M{p[0]} {p[1]}L{q[0]} {q[1]}" for p, q, _ in links)
    run = "".join(f'<path pathLength="100" class="s{s}" d="M{p[0]} {p[1]}L{q[0]} {q[1]}"/>' for p, q, s in links)
    nodes = "".join(f'<circle cx="{x}" cy="{y}" r="{r}"/>' for pts, r in ((a, 7), (b, 7), (c, 11)) for x, y in pts)
    return f'<svg class="net" viewBox="0 0 240 240" aria-hidden="true"><path class="base" d="{base}"/><g class="run">{run}</g>{nodes}</svg>'


# Monograma FC: Mona Sans convertida a trazos, igual que favicon.svg.
MARK = '<svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true"><path fill="currentColor" d="M1 24.18V7.8H13.24V10.56H3.81L4.3 10.07V24.18ZM3.52 17.6V14.99H12.34V17.6ZM23.13 24.4Q21.19 24.4 19.63 23.82Q18.06 23.23 16.93 22.14Q15.8 21.04 15.22 19.49Q14.64 17.94 14.64 16Q14.64 14.02 15.23 12.48Q15.82 10.94 16.94 9.85Q18.06 8.76 19.63 8.18Q21.19 7.6 23.13 7.6Q25.3 7.6 26.99 8.31Q28.68 9.03 29.73 10.34Q30.77 11.64 31 13.39H27.68Q27.48 12.49 26.83 11.82Q26.19 11.15 25.27 10.75Q24.34 10.36 23.13 10.36Q21.57 10.36 20.41 11Q19.26 11.64 18.64 12.9Q18.03 14.15 18.03 16Q18.03 17.36 18.39 18.43Q18.75 19.49 19.41 20.2Q20.08 20.91 21.02 21.27Q21.96 21.63 23.13 21.63Q24.33 21.63 25.28 21.25Q26.24 20.87 26.87 20.17Q27.5 19.46 27.7 18.54H31Q30.8 20.31 29.73 21.63Q28.66 22.94 26.97 23.67Q25.27 24.4 23.13 24.4Z"/></svg>'
STEPS = [
    ("revision", ("Fotografía", "Photograph"), ("La app encuentra el ave en la imagen.", "The app finds the bird in the image.")),
    ("resultado", ("Identifica", "Identify"), ("El modelo corre en el teléfono.", "The model runs on the phone.")),
    ("ficha", ("Conoce", "Learn"), ("Canto, hábitat, dieta y origen.", "Song, habitat, diet and origin.")),
    ("mapa", ("Recorre", "Explore"), ("El aviario, punto por punto.", "The aviary, stop by stop.")),
]

T = {
    "lang": ("es", "en"), "other": ("en", "es"),
    "title": ("Franco Cerda, IA para física y simulación", "Franco Cerda, AI for physics and simulation"),
    "desc": ("Estudiante de Ingeniería Civil Informática y Magíster en la USM, Chile. Redes neuronales para física de astropartículas, simulación 3D y visión por computador.",
             "Informatics engineering and master's student at USM, Chile. Neural networks for astroparticle physics, 3D simulation and computer vision."),
    "skip": ("Saltar al contenido", "Skip to content"),
    "nav": ("Navegación", "Navigation"),
    "work": ("Trabajo", "Work"), "background": ("Trayectoria", "Background"), "contact": ("Contacto", "Contact"),
    "switch": ("EN, read in English", "ES, leer en español"),
    "theme": ("Cambiar entre tema claro y oscuro", "Switch between light and dark theme"),
    "lead": ("Uso IA y simulación para entender sistemas físicos.", "I use AI and simulation to understand physical systems."),
    "bio": ("Ingeniería Civil Informática y Magíster en la USM. Valparaíso, Chile.", "Informatics engineering and master's student at USM. Valparaíso, Chile."),
    "launch": ("Lanzar un rayo gamma", "Launch a gamma ray"),
    "home": ("Franco Cerda, inicio", "Franco Cerda, home"),
    "pause": ("Pausar movimiento", "Pause motion"), "play": ("Activar movimiento", "Play motion"),
    "about": ("Estudio Ingeniería Civil Informática y el Magíster en Ciencias de la Ingeniería Informática en la Universidad Técnica Federico Santa María. Hoy combino la tesis con mi trabajo como ayudante de docencia y de laboratorio.",
              "I study informatics engineering and a master's in the same field at Universidad Técnica Federico Santa María. Alongside the thesis, I work as a teaching and laboratory assistant."),
    "see": ("Ver trabajo", "View work"), "cv": ("CV", "CV"), "cv_long": ("Descargar CV en PDF", "Download CV (PDF)"),
    "photo": ("Franco Cerda haciendo el signo de la paz frente a un valle entre cerros", "Franco Cerda making a peace sign in front of a valley between hills"),
    "swgo_h": ("Eso que cae es mi tesis", "That shower is my thesis"),
    "swgo_p": ("Un rayo gamma choca con la atmósfera y produce una cascada de partículas. Al suelo solo llega su huella. Con datos simulados y una red neuronal guiada por la física, reconstruyo la energía que tenía el rayo, con miras al futuro observatorio SWGO.",
               "A gamma ray hits the atmosphere and becomes a shower of particles. Only its footprint reaches the ground. With simulated data and a physics-guided neural network, I reconstruct the energy the ray had, with the future SWGO observatory in mind."),
    "swgo_m": ("Tesis de magíster en curso. Python, PyTorch.", "Master's thesis in progress. Python, PyTorch."),
    "energy": ("Energía del rayo", "Gamma-ray energy"), "words": ("baja|media|alta", "low|medium|high"),
    "field_p": ("Ajusta la energía o toca los detectores. El anillo marca R<sub>kmax</sub>. Esquema ilustrativo.", "Change the energy or tap the detectors. The ring marks R<sub>kmax</sub>. Illustrative diagram."),
    "flow_h": ("Tres medidas, una energía", "Three measurements, one energy"),
    "flow_net": ("Red neuronal guiada por la física", "Physics-guided neural network"),
    "flow_out": ("Energía inicial del rayo gamma", "Initial energy of the gamma ray"),
    "chr_p": ("Un simulador web 3D para aprender relojería. Armas, aceitas y regulas movimientos basados en calibres reales, y ves cómo la energía recorre el mecanismo.",
              "A 3D web simulator for learning watchmaking. You assemble, oil and regulate movements based on real calibres, and see how energy travels through the mechanism."),
    "chr_alt": ("Vista de rayos X de un movimiento mecánico andando en Chronos: engranajes dorados, volante y tornillos azules", "X-ray view of a mechanical movement running in Chronos: golden gears, balance wheel and blue screws"),
    "chr_m": ("Proyecto personal, en pruebas. React, TypeScript, Three.js.", "Personal project, in testing. React, TypeScript, Three.js."),
    "bio_p": ("Una app que identifica aves a partir de una foto, sin conexión. En su piloto en Parque Tricao, Chile, reconoce 55 especies.",
              "An app that identifies birds from a photo, offline. In its pilot at Parque Tricao, Chile, it recognises 55 species."),
    "bio_alt": (("Biodex detecta un tricahue en una foto", "Biodex identifica un tricahue con coincidencia alta", "Ficha del tricahue en Biodex", "Mapa del aviario en Biodex"),
                ("Biodex detects a burrowing parrot in a photo", "Biodex identifies a burrowing parrot with a high match", "Burrowing parrot profile in Biodex", "Aviary map in Biodex")),
    "bio_tabs": ("Pantallas de Biodex", "Biodex screens"),
    "bio_m": ("Proyecto en equipo. Flutter, PyTorch, TensorFlow Lite.", "Team project. Flutter, PyTorch, TensorFlow Lite."),
    "bio_role": ("Fui el guía técnico del equipo y trabajé en todo el sistema: la aplicación, el panel y el modelo.", "I was the team's technical lead and worked across the whole system: the app, the dashboard and the model."),
    "visit": ("Visitar biodex.cl", "Visit biodex.cl"),
    "also": ("Detector de imágenes generadas por IA", "AI-generated image detector"),
    "also_p": ("Clasifica imágenes y explica cada decisión. Trabajé en el flujo de datos, de principio a fin.", "It classifies images and explains each decision. I worked on the data pipeline, end to end."),
    "also_m": ("Proyecto en equipo, 2025.", "Team project, 2025."), "repo": ("Ver código en GitHub", "View code on GitHub"),
    "small": ("También hago Estante, un sistema de inventario y ventas para una librería, y en casa armo cosas con impresión 3D y Raspberry Pi.",
              "I also make Estante, an inventory and sales system for a bookshop, and build things at home with 3D printing and a Raspberry Pi."),
    "skills": ("Habilidades", "Skills"), "skills_p": ("Cada tramo encendido es un proyecto donde trabajé en esa área.", "Each lit segment is a project where I worked in that area."),
    "edu": ("Estudios", "Education"), "exp": ("Experiencia", "Experience"), "tra": ("Cursos y concursos", "Courses and contests"), "ski": ("Idiomas", "Languages"),
    "talk": ("Conversemos", "Get in touch"),
    "talk_p": ("Escríbeme sobre investigación, simulación o IA.", "Write to me about research, simulation or AI."),
    "copy": ("Copiar correo", "Copy email"), "copied": ("Copiado", "Copied"),
}
REPO = "https://github.com/sanwandter/AI-Generated-Image-Detector-XAI"
INPUTS = [
    ("R<sub>kmax</sub>", ("Radio del anillo que recibe más energía", "Radius of the ring that receives the most energy")),
    ("F<sub>Rkmax</sub>", ("Energía que llega al suelo dentro de ese radio", "Energy reaching the ground within that radius")),
    ("D<sub>x</sub>", ("Atmósfera entre el máximo de partículas y el suelo", "Atmosphere between the particle maximum and the ground")),
]
USED = [("Tesis", "Thesis"), ("Chronos", "Chronos"), ("Biodex", "Biodex"), ("Detector", "Detector")]
# Barras sin porcentajes: cada tramo encendido es un proyecto donde se usó.
SKILLS = [
    (("Aprendizaje automático", "Machine learning"), "Python, PyTorch, TensorFlow Lite", (0, 2, 3)),
    (("Desarrollo full stack", "Full-stack development"), "TypeScript, React, Flutter", (1, 2)),
    (("Simulación y 3D", "Simulation and 3D"), "Python, Three.js", (0, 1)),
    (("Datos y sistemas", "Data and systems"), "Python, C++, SQL, Docker, Linux", (0, 2, 3)),
]
LISTS = {
    "edu": [
        (("Magíster en Ciencias de la Ingeniería Informática, USM", "Master's in informatics engineering, USM"), ("2026 a 2027 (previsto)", "2026 to 2027 (expected)")),
        (("Ingeniería Civil Informática, USM", "Informatics engineering degree, USM"), ("2022 a 2027 (previsto)", "2022 to 2027 (expected)")),
    ],
    "exp": [
        (("Colaborador de investigación, SWGO", "Research collaborator, SWGO"), ("Desde enero de 2026", "Since January 2026")),
        (("Asistente, Laboratorio de Computación, USM", "Assistant, Computing Laboratory, USM"), ("Desde agosto de 2025", "Since August 2025")),
        (("Práctica en ingeniería de software, Ceduc UCN", "Software engineering internship, Ceduc UCN"), ("Dic. 2025 a mar. 2026", "Dec 2025 to Mar 2026")),
        (("Asistente, Laboratorio de Experiencia de Usuario, USM", "Assistant, User Experience Laboratory, USM"), ("Mar. a jul. 2025", "Mar to Jul 2025")),
        (("Ayudante de Programación Avanzada, Estructura de Datos, Física General y Python", "Teaching assistant in Advanced Programming, Data Structures, General Physics and Python"), ("Desde 2024", "Since 2024")),
    ],
    "tra": [
        (("OCEANS Machine Learning School", "OCEANS Machine Learning School"), ("2025", "2025")),
        (("School on Machine Learning in Physics", "School on Machine Learning in Physics"), ("2024", "2024")),
        (("ICPC, competencia de programación", "ICPC programming contest"), ("2023 y 2024", "2023 and 2024")),
    ],
    "ski": [
        (("Español", "Spanish"), ("Nativo", "Native")),
        (("Inglés", "English"), ("Avanzado", "Advanced")),
        (("Japonés", "Japanese"), ("Principiante", "Beginner")),
    ],
}


def page(k):
    t = {a: b[k] for a, b in T.items()}
    up = "" if k == 0 else "../"
    canon = URL + ("/" if k == 0 else "/en/")
    other = "en/" if k == 0 else "../"
    ld = {"@context": "https://schema.org", "@type": "Person", "name": "Franco Cerda Álvarez", "url": URL, "image": f"{URL}/assets/img/franco-1280.webp",
          "affiliation": {"@type": "CollegeOrUniversity", "name": "Universidad Técnica Federico Santa María"},
          "knowsAbout": ["Machine learning", "Astroparticle physics", "Simulation", "Computer vision"],
          "sameAs": ["https://github.com/francocerda", LINKEDIN]}

    def rows(key):
        return "".join(f"<li><span>{a[k]}</span><span class=\"when\">{b[k]}</span></li>" for a, b in LISTS[key])

    inputs = "".join(f"<li><b>{s}</b><span>{d[k]}</span></li>" for s, d in INPUTS)
    names = [n[k] for n in USED]
    skills = "".join(f'<li><b>{n[k]}</b><p>{tools}</p><div class="bar4" aria-hidden="true">{"".join(f"<i{' class=on' if i in on else ''}>{names[i]}</i>" for i in range(4))}</div><p class="sr">{", ".join(names[i] for i in on)}</p></li>' for n, tools, on in SKILLS)
    cv = f'{up}assets/cv_franco_cerda{"" if k == 0 else "_en"}.pdf'
    tabs = "".join(f'<button role="tab" id="tab-{n}" type="button" aria-controls="scr-{n}"><b>{a[k]}</b><span>{b[k]}</span></button>' for n, a, b in STEPS)
    screens = "".join(f'<div class="screen" role="tabpanel" id="scr-{n}" aria-labelledby="tab-{n}"><img src="{up}assets/img/biodex-{n}-dark.webp" width="640" height="1392" loading="lazy" alt="{t["bio_alt"][i]}"></div>' for i, (n, _, _) in enumerate(STEPS))
    lists = "".join("<div>" + "".join(f'<section><h3>{t[x]}</h3><ul class="rows">{rows(x)}</ul></section>' for x in keys) + "</div>" for keys in (("exp",), ("edu", "tra", "ski")))
    return f'''<!DOCTYPE html>
<!-- Generado por tools/build.py: editar allí, no aquí. -->
<html lang="{t["lang"]}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Franco Cerda</title>
<meta name="description" content="{t["desc"]}">
<link rel="canonical" href="{canon}">
<link rel="alternate" hreflang="es" href="{URL}/">
<link rel="alternate" hreflang="en" href="{URL}/en/">
<link rel="alternate" hreflang="x-default" href="{URL}/en/">
<meta property="og:type" content="website">
<meta property="og:url" content="{canon}">
<meta property="og:title" content="{t["title"]}">
<meta property="og:description" content="{t["desc"]}">
<meta property="og:image" content="{URL}/images/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{t["title"]}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#050b1e" media="(prefers-color-scheme: dark)">
<meta name="theme-color" content="#b9d7f6" media="(prefers-color-scheme: light)">
<link rel="icon" type="image/svg+xml" href="{up}assets/img/favicon.svg">
<link rel="preload" href="{up}assets/fonts/mona-sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{up}assets/css/styles.css">
<script>try{{const t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}}catch{{}}</script>
<link rel="modulepreload" href="{up}assets/js/sky.js">
<script type="module" src="{up}assets/js/script.js"></script>
<noscript><style>.js{{display:none}}.hero{{background:url({up}assets/img/cielo-dark.webp) 85% 100%/cover}}@media(prefers-color-scheme:light){{.hero{{background-image:url({up}assets/img/cielo-light.webp)}}}}</style></noscript>
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
</head>
<body>
<a class="skip" href="#work">{t["skip"]}</a>
<header class="bar">
<nav class="wrap" aria-label="{t["nav"]}">
<a class="home" href="#top" aria-label="{t["home"]}">{MARK}</a>
<a href="#work">{t["work"]}</a><a href="#background">{t["background"]}</a><a href="#contact">{t["contact"]}</a>
<a class="end" href="{cv}" aria-label="{t["cv_long"]}">{t["cv"]}</a>
<a href="{other}" hreflang="{t["other"]}" lang="{t["other"]}" aria-label="{t["switch"]}">{t["other"].upper()}</a>
<button id="motion" type="button" data-pause="{t["pause"]}" data-play="{t["play"]}" hidden><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path class="i-pause" d="M8.500 6v12M15.500 6v12" fill="none" stroke="currentColor" stroke-width="2.500" stroke-linecap="round"/><path class="i-play" d="M8 5.500v13l10.500-6.500z" fill="currentColor" stroke="currentColor" stroke-width="1.500" stroke-linejoin="round"/></svg></button>
<button id="theme" type="button" aria-label="{t["theme"]}" title="{t["theme"]}" hidden><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/></svg></button>
</nav>
</header>
<main id="top">
<section class="hero">
<canvas id="sky" aria-hidden="true"></canvas>
<div class="wrap">
<div class="hero-text">
<h1>Franco Cerda</h1>
<p class="lead">{t["lead"]}</p>
<p class="bio">{t["bio"]}</p>
<p class="actions"><a class="btn" href="#work">{t["see"]}</a><button id="launch" class="btn quiet" type="button" hidden>{t["launch"]}</button></p>
</div>
</div>
</section>
<div id="work">
<section class="wrap thesis" aria-labelledby="h-swgo">
<div class="say">
<h2 id="h-swgo">{t["swgo_h"]}</h2>
<p>{t["swgo_p"]}</p>
<p class="meta">{t["swgo_m"]}</p>
</div>
<div class="print">
{field()}
<div class="dial"><label for="energy">{t["energy"]}</label><output id="level" for="energy">{t["words"].split("|")[1]}</output></div>
<input id="energy" type="range" min="5" max="100" value="55" data-words="{t["words"]}" disabled>
<p class="meta js">{t["field_p"]}</p>
</div>
<div class="flow">
<h3>{t["flow_h"]}</h3>
<ul>{inputs}</ul>
<figure>{net()}<figcaption>{t["flow_net"]}</figcaption></figure>
<p class="out"><b>E<sub>0</sub></b><span>{t["flow_out"]}</span></p>
</div>
</section>
<section class="chronos" aria-labelledby="h-chr">
<div class="wrap">
<div class="say">
<h2 id="h-chr">Chronos</h2>
<p>{t["chr_p"]}</p>
<p class="meta">{t["chr_m"]}</p>
</div>
<video id="clock" poster="{up}assets/img/chronos-poster.webp" width="1200" height="960" muted loop playsinline preload="none" aria-label="{t["chr_alt"]}"><source src="{up}assets/video/chronos.mp4" type="video/mp4"></video>
</div>
</section>
<section class="wrap biodex" aria-labelledby="h-bio">
<div class="phone">{screens}</div>
<div class="say">
<h2 id="h-bio">Biodex</h2>
<p>{t["bio_p"]}</p>
<div class="steps" role="tablist" aria-label="{t["bio_tabs"]}" hidden>{tabs}</div>
<p>{t["bio_role"]}</p>
<p class="meta">{t["bio_m"]}</p>
<p><a href="https://biodex.cl">{t["visit"]}</a></p>
</div>
</section>
<section class="wrap others" aria-labelledby="h-also">
<h2 id="h-also">{t["also"]}</h2>
<div><p>{t["also_p"]}</p>
<p class="meta">{t["also_m"]}</p>
<p><a href="{REPO}">{t["repo"]}</a></p>
<p class="meta small">{t["small"]}</p></div>
</section>
</div>
<section id="background" class="wrap" aria-labelledby="h-bg">
<div class="who">
<img src="{up}assets/img/franco-1280.webp" srcset="{up}assets/img/franco-720.webp 720w, {up}assets/img/franco-1280.webp 1280w" sizes="(max-width: 760px) 92vw, 576px" width="1280" height="986" loading="lazy" alt="{t["photo"]}">
<div><h2 id="h-bg">{t["background"]}</h2>
<p>{t["about"]}</p>
<p><a class="btn quiet" href="{cv}">{t["cv_long"]}</a></p></div>
</div>
<div class="skills"><h3>{t["skills"]}</h3><p class="meta">{t["skills_p"]}</p><ul>{skills}</ul></div>
<div class="cols">{lists}</div>
</section>
<section id="contact" class="contact" aria-labelledby="h-ct">
<div class="wrap">
<h2 id="h-ct">{t["talk"]}</h2>
<p>{t["talk_p"]}</p>
<p class="mail"><a href="mailto:{MAIL}">{MAIL}</a><button id="copy" class="btn quiet" type="button" data-mail="{MAIL}" data-done="{t["copied"]}" hidden>{t["copy"]}</button><span id="said" class="sr" role="status"></span></p>
<p class="links"><a href="{LINKEDIN}">LinkedIn</a><a href="https://github.com/francocerda">GitHub</a></p>
</div>
</section>
</main>
</body>
</html>
'''


(ROOT / "index.html").write_text(page(0))
(ROOT / "en").mkdir(exist_ok=True)
(ROOT / "en/index.html").write_text(page(1))
(ROOT / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    f"  <url><loc>{URL}/</loc></url>\n  <url><loc>{URL}/en/</loc></url>\n</urlset>\n")
print("ok")
