---
name: minimal-video
description: Crea Shorts verticales de motion graphics minimalistas en 2D plano (formas simples, texto animado, pocos colores, narrador). Úsalo cuando el usuario escriba /minimal-video, con o sin un tema, o pida ideas, un guion o un video explicativo minimalista. Responde siempre en español.
argument-hint: "[tema] [--ideas | --guion | --video]"
---

# Shorts de motion graphics minimalistas

Escribe todo en español: respuestas, guion, narración, textos en pantalla y descripción.

## Principios de estilo

- **Menos es más:** un solo mensaje por escena.
- **Paleta:** fondo neutro (blanco roto, negro o gris muy claro) y **un** color de acento.
  Como máximo 3 colores en total. Usa la misma paleta en todas las escenas.
- **Formas:** geométricas y planas (círculos, líneas, rectángulos redondeados), sin
  degradados, texturas ni sombras realistas. Íconos de trazo simple.
- **Tipografía:** una sola familia sans-serif. Títulos grandes y en negrita, con pocas
  palabras (máximo 6 por pantalla).
- **Espacio en blanco:** al menos un 40 % del cuadro vacío. Alinea todo a una cuadrícula.
- **Movimiento:** transiciones suaves con easing (deslizar, escalar, morphing de formas).
  Nada de sacudidas de cámara ni efectos llamativos.
- Comprueba cada dato. Si alguno es dudoso, suavízalo o quítalo.

## Modos

Lee los argumentos. Si no hay tema, pide uno u ofrece `--ideas`.

- `--ideas`: 8 ideas de temas que se expliquen bien con formas simples (datos,
  comparaciones, procesos, "en números"). Cada una con frase gancho y remate. Si las
  herramientas de vidIQ están disponibles, compáralas con lo que es tendencia
  (`vidiq_trending_videos`, `vidiq_outliers`).
- `--guion` (el modo por defecto cuando hay tema): guion de un Short vertical (9:16)
  de 30 a 60 segundos.
- `--video`: escribe el guion y genera el video con `mcp__vidIQ__vidiq_generate_video`.
  Pide antes el precio con `quoteOnly: true` y empieza solo cuando el usuario diga que sí.

## Estructura del guion

1. **Gancho (0–3 s):** una cifra o pregunta en texto grande sobre fondo limpio.
2. **Contexto (3–10 s):** una forma simple que represente el tema.
3. **Desarrollo (10–45 s):** de 3 a 5 escenas. Cada escena es una idea, una forma y una
   frase en pantalla.
4. **Remate (últimos 5–10 s):** el dato clave en el color de acento y una frase final.
5. La narración va a unas 2,5 palabras por segundo, así que de 75 a 140 palabras.
   Segunda persona ("tú") y presente. Sin relleno y sin "suscríbete".

## Formato de salida (modo guion)

```
TÍTULO: <menos de 60 caracteres>
DURACIÓN: <segundos>
PALETA: <fondo> / <acento> / <texto>

| # | Tiempo | Imagen (formas y movimiento) | Texto en pantalla | Narración |
|---|--------|------------------------------|-------------------|-----------|
| 1 | 0–3 s | ... | ... | ... |
...

DESCRIPCIÓN: <1 línea + 3–5 hashtags>
```

## Notas para el modo video

- Pasa cada fila como una entrada de `scenes[]`: el `prompt` describe la imagen (empieza
  con "Flat 2D minimal motion graphics, solid <fondo> background, single <acento> accent
  color, simple geometric shapes, smooth eased animation") y no lleva la narración. Pasa
  la narración completa en `narration`, con `aspectRatio: "9:16"`, `duration` igual a
  la del guion y `voiceover: "on"`. La narración va en español.
- Informa el videoId y di qué falta por pagar.
