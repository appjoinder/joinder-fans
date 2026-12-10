---
name: minimal-graphics
description: Crea piezas de estilo minimalista: Shorts verticales de motion graphics en 2D plano (formas simples, texto animado, pocos colores, narrador) y gráficos estáticos (pósters, publicaciones, miniaturas). Úsalo cuando el usuario escriba /minimal-graphics, con o sin un tema, o pida un video, guion, imagen o diseño minimalista. Responde siempre en español.
argument-hint: "[tema] [--ideas | --guion | --video | --grafico | --canva]"
---

# Gráficos minimalistas

Escribe todo en español: respuestas, guion, narración, textos en pantalla y descripciones.

## Principios de estilo (para todo)

- **Menos es más:** un solo mensaje por pieza o por escena.
- **Paleta:** fondo neutro (blanco roto, negro o gris muy claro) y **un** color de acento.
  Como máximo 3 colores en total. Usa la misma paleta en todas las escenas.
- **Formas:** geométricas y planas (círculos, líneas, rectángulos redondeados), sin
  degradados, texturas ni sombras realistas. Íconos de trazo simple.
- **Tipografía:** una sola familia sans-serif. Títulos grandes y en negrita, con pocas
  palabras (máximo 6 por pantalla).
- **Espacio en blanco:** al menos un 40 % del lienzo vacío. Alinea todo a una cuadrícula.
- **Movimiento (video):** transiciones suaves con easing (deslizar, escalar, morphing de
  formas). Nada de sacudidas de cámara ni efectos llamativos.
- Comprueba cada dato. Si alguno es dudoso, suavízalo o quítalo.

## Modos

Lee los argumentos. Si no hay tema, pide uno u ofrece `--ideas`.

- `--ideas`: 8 ideas de temas que se expliquen bien con formas simples (datos,
  comparaciones, procesos, "en números"). Cada una con frase gancho y remate. Si las
  herramientas de vidIQ están disponibles, compáralas con lo que es tendencia
  (`vidiq_trending_videos`, `vidiq_outliers`).
- `--guion` (por defecto con un tema): guion de un Short vertical (9:16) de 30 a 60
  segundos.
- `--video`: escribe el guion y genera el video con `mcp__vidIQ__vidiq_generate_video`.
  Pide antes el precio con `quoteOnly: true` y empieza solo cuando el usuario diga que sí.
- `--grafico`: una imagen estática. Pregunta el formato si no lo dio (post 1:1, historia
  9:16, miniatura 16:9, póster) y genérala con `mcp__vidIQ__vidiq_image_generate` o
  `mcp__Elevenlabs_MCP__creative_generate_image`. Si cuesta créditos, dilo antes.
- `--canva`: el mismo diseño estático, pero creado en Canva
  (`mcp__Canva__create-design` o `mcp__Canva__generate-image`) para que el usuario
  lo pueda editar.

## Estructura del guion (Short)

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

## Formato de salida (modo gráfico)

Antes de generar, muestra el brief: formato y tamaño, paleta, titular (máximo 6
palabras), elemento visual y composición. Escribe el prompt de la imagen en inglés si
el modelo lo entiende mejor, pero el texto que aparece en la imagen va en español.

## Notas para el modo video

- Pasa cada fila como una entrada de `scenes[]`: el `prompt` describe la imagen (empieza
  con "Flat 2D minimal motion graphics, solid <fondo> background, single <acento> accent
  color, simple geometric shapes, smooth eased animation") y no lleva la narración. Pasa
  la narración completa en `narration`, con `aspectRatio: "9:16"`, `duration` igual a
  la del guion y `voiceover: "on"`. La narración va en español.
- Informa el videoId y di qué falta por pagar.
