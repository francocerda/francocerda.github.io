"""Genera index.html (español) y en/index.html (inglés). Uso: python3 tools/build.py
Los textos de ambos idiomas viven juntos aquí para que nunca se desfasen."""
import json, math, random
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
URL = "https://francocerda.github.io"
MAIL = "franco.cerda@usm.cl"
LINKEDIN = "https://www.linkedin.com/in/franco-cerda-a21a85276/"


def shower():
    """Cascada atmosférica esquemática: un trazo se divide y pierde energía hasta el suelo."""
    rnd, W, H, ground = random.Random(21), 960, 600, 520
    paths = [[] for _ in range(9)]

    def grow(x, y, ang, step, lvl):
        if lvl == 9 or y > ground:
            return
        x2, y2 = x + math.sin(ang) * step, y + math.cos(ang) * step
        if y2 > ground:
            k = (ground - y) / (y2 - y); x2, y2 = x + (x2 - x) * k, ground
        paths[lvl].append(f"M{x:.0f} {y:.0f}L{x2:.0f} {y2:.0f}")
        for s in (-1, 1):
            if lvl < 4 or rnd.random() < .86:
                grow(x2, y2, ang * .9 - .03 + s * rnd.uniform(.07, .27), step * rnd.uniform(.72, .98), lvl + 1)

    grow(640, 0, -.3, 118, 0)
    out = [f'<path class="s" style="--i:{i}" pathLength="1" d="{"".join(p)}" stroke-width="{max(.8, 3 - i * .3):.1f}" opacity="{1 - i * .07:.2f}"/>'
           for i, p in enumerate(paths) if p]
    tanks = "".join(f'<rect x="{x}" y="528" width="22" height="13" rx="2"/>' for x in range(70, 900, 34))
    return (f'<svg viewBox="0 0 {W} {H}" aria-hidden="true"><g fill="none" stroke="#8ecbff" stroke-linecap="round">{"".join(out)}</g>'
            f'<g class="tanks" fill="#3f6aa3">{tanks}</g></svg>')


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
    "bio": ("Estudio Ingeniería Civil Informática y el Magíster en Ciencias de la Ingeniería Informática en la Universidad Técnica Federico Santa María, en Valparaíso, Chile.",
            "I study informatics engineering and a master's in informatics engineering at Universidad Técnica Federico Santa María in Valparaíso, Chile."),
    "see": ("Ver trabajo", "View work"), "cv": ("CV en PDF", "CV (PDF)"),
    "photo": ("Franco Cerda en un pasaje de Valparaíso, con el mar al fondo", "Franco Cerda on a hillside street in Valparaíso, with the sea behind"),
    "swgo_h": ("La energía de un rayo gamma", "The energy of a gamma ray"),
    "swgo_p": ("Cuando un rayo gamma llega a la atmósfera, produce una cascada de partículas. En mi tesis de magíster estimo la energía del rayo original con redes neuronales entrenadas con simulaciones, con miras al futuro observatorio SWGO.",
               "When a gamma ray reaches the atmosphere, it sets off a shower of particles. My master's thesis estimates the energy of the original ray with neural networks trained on simulations, looking ahead to the future SWGO observatory."),
    "swgo_alt": ("Esquema: un rayo gamma se divide en una cascada de partículas que cae sobre una fila de detectores", "Diagram: a gamma ray splits into a shower of particles that falls on a row of detectors"),
    "swgo_m": ("Tesis en curso. Python, PyTorch.", "Thesis in progress. Python, PyTorch."),
    "chr_p": ("Un simulador web 3D para aprender relojería. Armas, aceitas y regulas movimientos basados en calibres reales, y ves cómo la energía recorre el mecanismo.",
              "A 3D web simulator for learning watchmaking. You assemble, oil and regulate movements based on real calibres, and see how energy travels through the mechanism."),
    "chr_alt": ("Movimiento mecánico armado en Chronos, con puentes, volante y tornillos azules", "Mechanical movement assembled in Chronos, with bridges, balance wheel and blue screws"),
    "chr_m": ("Proyecto personal. React, TypeScript, Three.js.", "Personal project. React, TypeScript, Three.js."),
    "bio_p": ("Una app que identifica aves a partir de una foto, en el teléfono y sin conexión. Su piloto en Parque Tricao, Chile, reconoce 55 especies.",
              "An app that identifies birds from a photo, on the phone and offline. Its pilot at Parque Tricao, Chile, recognises 55 species."),
    "bio_alt": ("Tres pantallas de Biodex: el mapa del parque, un tricahue identificado y el álbum de especies", "Three Biodex screens: the park map, an identified burrowing parrot and the species album"),
    "bio_m": ("Proyecto en equipo. Flutter, PyTorch, TensorFlow Lite.", "Team project. Flutter, PyTorch, TensorFlow Lite."),
    "visit": ("Visitar biodex.cl", "Visit biodex.cl"),
    "also": ("También", "Also"),
    "edu": ("Estudios", "Education"), "exp": ("Experiencia", "Experience"), "tra": ("Formación y competencias", "Training and contests"), "ski": ("Herramientas e idiomas", "Tools and languages"),
    "talk": ("Conversemos", "Get in touch"),
    "talk_p": ("Escríbeme sobre investigación, simulación o IA.", "Write to me about research, simulation or AI."),
    "copy": ("Copiar correo", "Copy email"), "copied": ("Copiado", "Copied"),
}
ALSO = [
    (("Detector de imágenes generadas por IA", "AI-generated image detector"), ("Clasifica imágenes y explica cada decisión. En equipo, 2025.", "Classifies images and explains each decision. Team project, 2025."), "https://github.com/sanwandter/AI-Generated-Image-Detector-XAI"),
    (("Estante", "Estante"), ("Inventario y ventas para una librería de Valparaíso. Piloto en desarrollo.", "Inventory and sales for a Valparaíso bookshop. Pilot in development."), None),
    (("Taller en casa", "Home workshop"), ("Servidor doméstico, impresión 3D y electrónica con Raspberry Pi.", "Home server, 3D printing and electronics with Raspberry Pi."), None),
]
LISTS = {
    "edu": [
        (("Magíster en Ciencias de la Ingeniería Informática, USM", "Master's in informatics engineering, USM"), ("2026 a 2027 (esperado)", "2026 to 2027 (expected)")),
        (("Ingeniería Civil Informática, USM", "Informatics engineering degree, USM"), ("2022 a 2027 (esperado)", "2022 to 2027 (expected)")),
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
        (("Python, C++, TypeScript, SQL", "Python, C++, TypeScript, SQL"), ("Lenguajes", "Languages")),
        (("PyTorch, React, Docker, Linux", "PyTorch, React, Docker, Linux"), ("Herramientas", "Tools")),
        (("Español nativo, inglés avanzado, japonés principiante", "Spanish (native), English (advanced), Japanese (beginner)"), ("Idiomas", "Spoken")),
    ],
}


def page(k):
    t = {a: b[k] for a, b in T.items()}
    up = "" if k == 0 else "../"
    canon = URL + ("/" if k == 0 else "/en/")
    other = "en/" if k == 0 else "../"
    ld = {"@context": "https://schema.org", "@type": "Person", "name": "Franco Cerda Álvarez", "url": URL, "image": f"{URL}/assets/img/franco-800.webp",
          "affiliation": {"@type": "CollegeOrUniversity", "name": "Universidad Técnica Federico Santa María"},
          "knowsAbout": ["Machine learning", "Astroparticle physics", "Simulation", "Computer vision"],
          "sameAs": ["https://github.com/francocerda", LINKEDIN]}

    def rows(key):
        return "".join(f"<li><span>{a[k]}</span><span class=\"when\">{b[k]}</span></li>" for a, b in LISTS[key])

    also = "".join(f'<li>{f"<a href={chr(34)}{u}{chr(34)}>{n[k]}</a>" if u else f"<b>{n[k]}</b>"}<span>{d[k]}</span></li>' for n, d, u in ALSO)
    lists = "".join(f'<section><h3>{t[x]}</h3><ul class="rows">{rows(x)}</ul></section>' for x in ("edu", "exp", "tra", "ski"))
    return f'''<!DOCTYPE html>
<!-- Generado por tools/build.py: editar allí, no aquí. -->
<html lang="{t["lang"]}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{t["title"]}</title>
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
<meta name="theme-color" content="#0b1736" media="(prefers-color-scheme: dark)">
<meta name="theme-color" content="#f5f9ff" media="(prefers-color-scheme: light)">
<link rel="icon" type="image/svg+xml" href="{up}assets/img/favicon.svg">
<link rel="preload" href="{up}assets/fonts/fraunces-500.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{up}assets/css/styles.css">
<script>try{{const t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}}catch{{}}</script>
<script src="{up}assets/js/script.js" defer></script>
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
</head>
<body>
<a class="skip" href="#work">{t["skip"]}</a>
<header class="bar">
<nav class="wrap" aria-label="{t["nav"]}">
<a href="#work">{t["work"]}</a><a href="#background">{t["background"]}</a><a href="#contact">{t["contact"]}</a>
<a class="end" href="{other}" hreflang="{t["other"]}" lang="{t["other"]}" aria-label="{t["switch"]}">{t["other"].upper()}</a>
<button id="theme" type="button" aria-label="{t["theme"]}" hidden><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/></svg></button>
</nav>
</header>
<main>
<section class="hero">
<div class="wrap">
<div>
<h1>Franco Cerda</h1>
<p class="lead">{t["lead"]}</p>
<p>{t["bio"]}</p>
<p class="actions"><a class="btn" href="#work">{t["see"]}</a><a class="btn quiet" href="{up}assets/cv_franco_cerda{"" if k == 0 else "_en"}.pdf">{t["cv"]}</a></p>
</div>
<img class="me" src="{up}assets/img/franco-800.webp" srcset="{up}assets/img/franco-400.webp 400w, {up}assets/img/franco-800.webp 800w" sizes="(max-width: 760px) 200px, 340px" width="800" height="1000" alt="{t["photo"]}" fetchpriority="high">
</div>
</section>
<section id="work" class="wrap work" aria-labelledby="h-work">
<h2 id="h-work">{t["work"]}</h2>
<article>
<div class="art sky" role="img" aria-label="{t["swgo_alt"]}">{shower()}</div>
<div><h3>{t["swgo_h"]}</h3><p>{t["swgo_p"]}</p><p class="meta">{t["swgo_m"]}</p></div>
</article>
<article>
<div class="art"><img src="{up}assets/img/chronos.webp" srcset="{up}assets/img/chronos-720.webp 720w, {up}assets/img/chronos.webp 1240w" sizes="(max-width: 900px) 92vw, 640px" width="1240" height="775" loading="lazy" alt="{t["chr_alt"]}"></div>
<div><h3>Chronos</h3><p>{t["chr_p"]}</p><p class="meta">{t["chr_m"]}</p></div>
</article>
<article>
<div class="art phones" role="img" aria-label="{t["bio_alt"]}">{"".join(f'<img src="{up}assets/img/biodex-{n}.webp" width="450" height="979" loading="lazy" alt="">' for n in ("mapa", "resultado", "album"))}</div>
<div><h3>Biodex</h3><p>{t["bio_p"]}</p><p class="meta">{t["bio_m"]}</p><p><a href="https://biodex.cl">{t["visit"]}</a></p></div>
</article>
<h3 class="also">{t["also"]}</h3>
<ul class="also-list">{also}</ul>
</section>
<section id="background" class="wrap" aria-labelledby="h-bg">
<h2 id="h-bg">{t["background"]}</h2>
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
