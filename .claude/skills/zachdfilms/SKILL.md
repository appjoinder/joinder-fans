---
name: zachdfilms
description: Crea un Short vertical de animación 3D rápida del tipo "cómo funciona / por qué pasa", al estilo explicativo de zachdfilms. Úsalo cuando el usuario escriba /zachdfilms, con o sin un tema, o pida un video, guion o lista de ideas de explicación corta en 3D con ese estilo. Responde siempre en español.
argument-hint: "[tema] [--ideas | --guion | --video]"
---

# Shorts explicativos al estilo zachdfilms

Crea explicaciones verticales (9:16) de 30 a 60 segundos: una pregunta sorprendente
respondida con animación 3D brillante en primer plano y un narrador tranquilo y ágil.
Toma el formato solo como inspiración. Nunca copies el guion, las imágenes ni el título
de un video real, y nunca presentes el resultado como obra del creador.

Escribe todo en español: respuestas, guion, narración, título y descripción.

## Modos

Lee los argumentos:

- Sin tema: pide uno u ofrece `--ideas`.
- `--ideas`: da 8 ideas de temas. Cada una lleva una frase gancho y un remate de una
  línea. Si las herramientas de vidIQ están disponibles, compáralas con lo que es
  tendencia (`vidiq_trending_videos`, `vidiq_outliers`).
- `--guion` (el modo por defecto cuando hay tema): escribe el guion como se indica abajo.
- `--video`: escribe el guion y luego genera el video con
  `mcp__vidIQ__vidiq_generate_video`. Pide antes el precio con `quoteOnly: true` y
  empieza solo cuando el usuario diga que sí.

## Reglas del formato

1. **Gancho (0–3 s):** una imagen extraña y una pregunta. Por ejemplo: "Esto es lo que
   le pasa a tu cuerpo cuando…" o "¿Alguna vez te has preguntado por qué…?" Muestra el
   objeto del remate desde el principio.
2. **Planteamiento (3–10 s):** la situación cotidiana, en 3D macro.
3. **Mecanismo (10–40 s):** de 3 a 5 momentos. Cada momento es una sola acción vista
   como rayos X, corte transversal o zoom hacia dentro. Cada frase es corta: de 8 a 14
   palabras.
4. **Remate (últimos 5–10 s):** el dato sorprendente y luego una frase final o una
   vuelta al gancho para que el video haga bucle.
5. La narración va a unas 2,5 palabras por segundo, así que de 75 a 140 palabras en
   total. Usa la segunda persona ("tu") y el presente. Sin relleno y sin "suscríbete".
6. Estilo visual: 3D estilizado y limpio, luz suave de estudio, colores saturados,
   acercamientos de cámara suaves y anatomía o mecánica interna mostrada en cortes
   claros. Nada de gore.
7. Comprueba cada dato. Si alguno es dudoso, suavízalo o quítalo.

## Formato de salida (modo guion)

```
TÍTULO: <menos de 60 caracteres, que despierte curiosidad>
DURACIÓN: <segundos>

| # | Tiempo | Imagen (plano 3D) | Narración |
|---|--------|-------------------|-----------|
| 1 | 0–3 s | ... | ... |
...

DESCRIPCIÓN: <1 línea + 3–5 hashtags>
```

## Notas para el modo video

- Pasa cada fila de la tabla como una entrada de `scenes[]`: el `prompt` describe la
  imagen y no debe llevar la narración. Pasa la narración completa en `narration`,
  junto con `aspectRatio: "9:16"`, `duration` igual a la duración del guion y
  `voiceover: "on"`. La narración va en español.
- Informa el videoId y di qué falta por pagar (las demás escenas después de la vista
  previa).
