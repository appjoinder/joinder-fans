# Reels de AFA con Remotion

Plantilla vertical 1080×1920, 34 s: gancho (2.5 s), 3 pasos (8.5 s c/u) con perfiles de Joinder y cierre solo con Joinder (6 s) con su sonido de marca (`sonido/joinder.py`).
Colores de Joinder (azul noche #1E2347, verde agua #159A8C, rosa #D96C85, arcoíris) y Poppins.

- Guiones: `src/guiones.js` (uno por video; `foto` es el nombre de `fotos/<id>.jpg` del sitio).
- `npm i`, luego `npm run stills` (4 cuadros por video, para revisar) o `npm run videos` (MP4 en `out/`).
- En la nube de Claude: `REMOTION_BROWSER=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell npm run videos`.
- Uno solo: `node render.mjs video 03`.
