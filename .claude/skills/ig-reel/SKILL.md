---
name: ig-reel
description: Crea Reels de Instagram (9:16, 7 a 90 s): ideas, guion con gancho, planos, texto en pantalla, audio y descripción, y opcionalmente el video generado y publicado en Instagram tras confirmación; puede usar la marca de Joinder. Úsalo cuando el usuario escriba /ig-reel, con o sin un tema, o pida un Reel de Instagram. Responde siempre en español.
argument-hint: "[tema] [--ideas | --guion | --video] [--estilo 3d|minimal|real] [--duracion S] [--joinder] [--publicar]"
---

# Reels de Instagram

Escribe todo en español: respuestas, guion, narración, texto en pantalla y descripción.

## Modos

Lee los argumentos. Si no hay tema, pide uno u ofrece `--ideas`.

- `--ideas`: 8 ideas de Reels, cada una con gancho, formato (tutorial, lista, antes y
  después, dato curioso, tendencia, detrás de cámaras) y remate. Si las herramientas de
  vidIQ están disponibles, compáralas con lo que funciona ahora
  (`vidiq_instagram_tiktok_outlier_search`, `vidiq_tiktok_trending_sound_search`).
- `--guion` (el modo por defecto cuando hay tema): guion completo del Reel.
- `--video`: escribe el guion y genera el video con `mcp__vidIQ__vidiq_generate_video`.
  Pide antes el precio con `quoteOnly: true` y empieza solo cuando el usuario diga que sí.
- `--estilo`: `3d` (animación 3D explicativa, como `/zachdfilms`), `minimal` (motion
  graphics planos, como `/minimal-video`) o `real` (imagen realista, por defecto).
- `--duracion S`: duración en segundos (7 a 90; por defecto 20 a 30).
- `--joinder`: usa la marca de Joinder (ver abajo).
- `--publicar`: después de crearlo, ofrece publicarlo (ver abajo).

## Reglas del Reel

- Formato 9:16, 1080×1920. Deja libres los 250 px de arriba y los 420 px de abajo
  (ahí Instagram pone la descripción y los botones).
- **Gancho en el primer segundo:** movimiento, una imagen extraña o un texto que haga
  una promesa. Nada de logos ni presentaciones al principio.
- Un cambio de plano cada 1,5 a 3 segundos.
- Texto en pantalla en todos los planos clave (mucha gente lo ve sin sonido): máximo
  8 palabras por pantalla.
- Termina con un remate o con una vuelta al principio para que el Reel haga bucle.
- Narración a unas 2,5 palabras por segundo. Segunda persona ("tú") y presente. Sin
  relleno ni "sígueme para más" dentro del video.
- Audio: sugiere un tipo de música o un sonido en tendencia, pero no prometas un audio
  concreto con derechos; en el video generado usa la música de la herramienta.
- Comprueba cada dato. Si alguno es dudoso, suavízalo o quítalo.

## Formato de salida (modo guion)

```
TÍTULO (portada): <máximo 6 palabras>
DURACIÓN: <segundos>   ESTILO: <3d | minimal | real>
AUDIO: <tipo de música o sonido sugerido>

| # | Tiempo | Plano (visual) | Texto en pantalla | Narración |
|---|--------|----------------|-------------------|-----------|
| 1 | 0–1 s | ... | ... | ... |
...

DESCRIPCIÓN: <2–3 líneas con llamada a la acción + 3–5 hashtags>
PORTADA: <qué imagen usar como portada y su texto>
```

## Notas para el modo video

- Pasa cada fila como una entrada de `scenes[]`: el `prompt` describe solo la imagen,
  empezando por el estilo (`3d`: "Stylized glossy 3D animation, macro close-up, soft
  studio lighting"; `minimal`: "Flat 2D minimal motion graphics, solid background,
  single accent color"; `real`: "Cinematic realistic footage, natural light"). La
  narración completa va en `narration`, con `aspectRatio: "9:16"`, `duration` igual a
  la del guion y `voiceover: "on"` (o `"off_not_suited"` si el Reel es solo música).
- Informa el videoId y di qué falta por pagar.

## Marca de Joinder (`--joinder`)

Joinder es la app de la serie «Al final del arcoíris». Datos sacados de `index.html`
de este repositorio; si cambian allí, manda lo de `index.html`.

- Fondo principal: azul marino `#1E2347`.
- Acentos del arcoíris: verde `#2BCB6E`, amarillo `#FFC81E`, rosa `#FF4D7A`,
  azul `#1EA2FF`, naranja `#FF8A1F`, morado `#8B5CFF`.
- Tipografías del texto en pantalla: Poppins (titulares), Nunito (texto) y Permanent
  Marker (detalles a mano).
- Tono: cercano, alegre y de fan. Es una página de fans: no presentes el Reel como
  comunicación oficial de la serie ni de sus creadores, ni recrees escenas o personajes
  de la serie.
- Fotos: puedes usar las de la carpeta `fotos/` si el usuario lo pide.

## Publicar (`--publicar`)

- Comprueba qué cuentas hay conectadas (`mcp__vidIQ__vidiq_social_account_list`). Si no
  hay Instagram conectado, dilo y ofrece conectarlo
  (`mcp__vidIQ__vidiq_social_account_connect`).
- Publica con `mcp__vidIQ__vidiq_instagram_publish_reel` o crea un borrador con
  `mcp__vidIQ__vidiq_social_post_draft_create`.
- Nunca publiques ni programes sin un sí explícito del usuario para esa publicación,
  diciendo la cuenta, el video, la descripción y la hora.
