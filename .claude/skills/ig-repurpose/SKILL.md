---
name: ig-repurpose
description: Convierte un contenido existente (video de YouTube, Reel, TikTok, artículo, publicación, transcripción o idea larga) en varias piezas para Instagram (Reels, carrusel, historias, descripciones) adaptadas al formato, y puede recortar clips del video original. Úsalo cuando el usuario escriba /ig-repurpose, con o sin un enlace o texto, o pida reutilizar o reciclar contenido para Instagram. Responde siempre en español.
argument-hint: "<enlace o texto> [--reels N | --carrusel | --historias | --todo] [--clips] [--joinder]"
---

# Reutilizar contenido para Instagram

Escribe todo en español, aunque el original esté en otro idioma.

## Fuente

- Solo contenido del usuario o que tenga derecho a usar. Si es de otra persona, úsalo
  solo como inspiración y no recortes ni copies su video, imágenes o texto; dilo.
- Video de YouTube: `vidiq_video_transcript` y `vidiq_video_watch`. Reel o TikTok:
  `vidiq_watch_shortform_content`. Artículo o página: léela con la herramienta web.
  Texto pegado: úsalo tal cual.
- Si no puedes leer la fuente, dilo y pide el texto o la transcripción.

## Modos

- `--todo` (por defecto): un paquete completo (abajo).
- `--reels N`: N ideas de Reels (por defecto 3), cada una con su momento del original.
- `--carrusel`: un carrusel de 5 a 10 diapositivas.
- `--historias`: una secuencia de 3 a 7 historias.
- `--clips`: recorta los mejores momentos del video original en Reels verticales con
  `vidiq_generate_clips` (o `vidiq_edit_media`). Dile al usuario el precio antes y
  empieza solo con su sí.
- `--joinder`: tono y marca de la página de fans de Joinder.

## Proceso

1. Resume el original en 5 ideas clave, con la marca de tiempo de cada una si es video.
2. Elige las ideas que funcionan solas, sin el resto del contexto.
3. Adapta cada una al formato: gancho nuevo en el primer segundo, 9:16, texto en
   pantalla, sin referencias a "como dije antes" ni a la otra plataforma.

## Formato de salida (modo todo)

```
ORIGINAL: <título o enlace>   IDEAS CLAVE: 1) ... (mm:ss) 2) ...

REELS
| # | Idea | Momento del original | Gancho | Duración | Comando |
...

CARRUSEL (n diapositivas)
1. Portada: ...
2. ...
Última: llamada a la acción

HISTORIAS
1. ... (sticker: ...)

DESCRIPCIONES: una por pieza, 2–3 líneas + 3–5 hashtags
```

En "Comando" pon el que la termina: `/ig-reel`, `/ig-storie`, `/minimal-grafico`. Para
que las descripciones suenen naturales, aplica las reglas de `/ig-human`.
