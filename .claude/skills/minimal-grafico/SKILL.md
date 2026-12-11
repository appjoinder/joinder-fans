---
name: minimal-grafico
description: Crea gráficos estáticos minimalistas (publicaciones, historias, miniaturas, pósters) con mucho espacio en blanco, un solo color de acento y tipografía fuerte, como imagen o como diseño editable en Canva. Úsalo cuando el usuario escriba /minimal-grafico, con o sin un tema, o pida una imagen o diseño minimalista. Responde siempre en español.
argument-hint: "[tema] [--post | --historia | --miniatura | --poster] [--canva]"
---

# Gráficos estáticos minimalistas

Escribe todo en español: respuestas, brief y textos que aparecen en la imagen.

## Principios de estilo

- **Menos es más:** un solo mensaje por pieza.
- **Paleta:** fondo neutro (blanco roto, negro o gris muy claro) y **un** color de acento.
  Como máximo 3 colores en total.
- **Formas:** geométricas y planas, sin degradados, texturas ni sombras realistas.
  Íconos de trazo simple.
- **Tipografía:** una sola familia sans-serif. Titular grande y en negrita, de máximo
  6 palabras.
- **Espacio en blanco:** al menos un 40 % del lienzo vacío. Alinea todo a una cuadrícula.
- Comprueba cada dato. Si alguno es dudoso, suavízalo o quítalo.

## Formatos

| Opción | Formato | Proporción |
|--------|---------|------------|
| `--post` (por defecto) | Publicación | 1:1 (1080×1080) |
| `--historia` | Historia o Reel | 9:16 (1080×1920) |
| `--miniatura` | Miniatura de YouTube | 16:9 (1280×720) |
| `--poster` | Póster | 2:3 |

Si no hay tema, pide uno.

## Flujo

1. Muestra el brief: formato y tamaño, paleta (fondo / acento / texto), titular,
   elemento visual y composición.
2. Genera la imagen con `mcp__vidIQ__vidiq_image_generate` o
   `mcp__Elevenlabs_MCP__creative_generate_image`. Con `--canva`, créala en Canva
   (`mcp__Canva__create-design` o `mcp__Canva__generate-image`) para que el usuario la
   pueda editar. Si cuesta créditos, dilo antes de generar.
3. Escribe el prompt de la imagen en inglés si el modelo lo entiende mejor (empieza con
   "Minimal flat graphic design, solid <fondo> background, single <acento> accent color,
   large bold sans-serif headline, generous whitespace"), pero el texto que aparece en la
   imagen va en español y entre comillas exactas.
4. Revisa que el texto de la imagen esté bien escrito. Si sale mal, dilo y ofrece
   repetirla o hacerla en Canva.
