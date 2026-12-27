# Portafolio de Franco Cerda

Sitio estático publicado en https://francocerda.github.io desde `main` (GitHub Pages). No confundir con el perfil de GitHub, que es otro repo: `francocerda/francocerda`, en `../perfil-github/`.

- **Textos:** se editan en `tools/build.py`, con español e inglés juntos, y se generan con `python3 tools/build.py`. No editar `index.html` ni `en/index.html` a mano.
- **CV:** fuentes en `../curriculum/main.tex` y `main_en.tex` (fuera de git). Compilar con `latexmk -pdf` y copiar a `assets/cv_franco_cerda.pdf` y `assets/cv_franco_cerda_en.pdf`. Sin teléfono.
- **Estilo:** menos es más. Sin frameworks ni iconos decorativos, una sola animación (la cascada) y texto breve.
- **Veracidad:** SWGO es estimación de energía con simulaciones; no publicar cifras, datos ni nombres de colaboradores. Los estudios están en curso. Biodex es un proyecto en equipo.
- **Antes de publicar:** revisar a 320, 390, 768 y 1280 px, en claro y oscuro, en ambos idiomas, sin JavaScript y con axe.
