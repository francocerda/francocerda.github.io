# Portafolio de Franco Cerda

Sitio estático publicado en https://francocerda.github.io desde `main` (GitHub Pages). No confundir con el perfil de GitHub, que es otro repo: `francocerda/francocerda`, en `../perfil-github/`.

- **Textos:** se editan en `tools/build.py`, con español e inglés juntos, y se generan con `python3 tools/build.py`. No editar `index.html` ni `en/index.html` a mano.
- **CV:** fuentes en `../curriculum/main.tex` y `main_en.tex` (fuera de git). Compilar con `latexmk -pdf` y copiar a `assets/cv_franco_cerda.pdf` y `assets/cv_franco_cerda_en.pdf`. Sin teléfono.
- **Estilo:** minimalismo con motivo. Azul de noche o de día; el dorado (`--lit`) solo marca lo encendido o activo. Una familia, Mona Sans. Sin frameworks, etiquetas decorativas ni entradas genéricas al hacer scroll. Las barras de habilidades no llevan porcentajes: cada tramo es un proyecto real.
- **Movimiento:** se mueven solos la cascada (`assets/js/sky.js`), los pulsos de la red, el reloj de Chronos y las pantallas de Biodex (hasta que alguien las toca); todos obedecen al botón de pausa y a `prefers-reduced-motion`. Todo lo demás responde a una acción.
- **Imágenes:** siempre del producto real. El video es el laboratorio Rayos X de Chronos (Unitas 6497-1, a 0,25×), grabado del canvas. Las pantallas de Biodex vienen de `biodex-web/public/media/app` (tema oscuro). El retrato muestra el paisaje, con la persona (mano y cara) centrada.
- **Veracidad:** SWGO es estimación de energía con simulaciones; los dibujos de detectores son esquemas y se rotulan así; la red es «guiada por la física», no una PINN; no publicar cifras, datos ni nombres de colaboradores. Los estudios están en curso. Biodex es un proyecto en equipo.
- **Antes de publicar:** revisar a 320, 390, 768 y 1280 px, en claro y oscuro, en ambos idiomas, sin JavaScript y con axe.
