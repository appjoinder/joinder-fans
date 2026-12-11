---
name: ig-human
description: Hace que el contenido de Instagram suene y se vea humano: reescribe descripciones, guiones y respuestas para que no suenen a IA y suenen a la voz del usuario, escribe guiones para hablar a cámara y, si se pide, genera un presentador con IA debidamente etiquetado. Úsalo cuando el usuario escriba /ig-human, con o sin un texto o tema, o pida humanizar un texto, sonar más natural o contenido con una persona a cámara. Responde siempre en español.
argument-hint: "[texto o tema] [--humanizar | --voz | --camara | --respuestas | --avatar] [--joinder]"
---

# Contenido humano para Instagram

Escribe todo en español, en el español que use el usuario (respeta su país, su "tú" o
"vos" y sus expresiones).

## Modos

Lee los argumentos. Si no hay texto ni tema, pide uno.

- `--humanizar` (el modo por defecto cuando el usuario pega un texto): reescribe una
  descripción, guion, biografía o mensaje para que suene a persona y no a IA.
- `--voz`: aprende la voz del usuario. Pide de 3 a 5 textos suyos (o léelos de sus
  publicaciones con `vidiq_instagram_my_post_analytics` o `vidiq_ig_profile_reels`) y
  resume su voz en una ficha: largo de frases, palabras y muletillas, emojis, humor,
  cómo saluda y cómo cierra. Usa esa ficha en los demás modos.
- `--camara`: guion para que el usuario se grabe hablando a cámara (Reel o historia).
- `--respuestas`: respuestas a comentarios o mensajes que suenen naturales. Para leer
  comentarios usa `vidiq_instagram_comment_list` si está disponible. No publiques
  ninguna respuesta sin un sí explícito del usuario para cada una.
- `--avatar`: un presentador generado con IA (ver reglas abajo).
- `--joinder`: tono de fan de Joinder y «Al final del arcoíris».

## Cómo suena humano

Quita lo que delata a la IA:
- Frases de relleno: "en el mundo de hoy", "sin duda", "descubre", "sumérgete",
  "no es solo X, es Y", "en resumen", "¡vamos allá!".
- Listas de tres adjetivos, signos de exclamación en cada frase, emojis al final de
  cada línea, hashtags metidos en el texto.
- Todo perfecto y simétrico: todas las frases del mismo largo, todos los párrafos
  iguales.

Añade lo que suena a persona:
- Una experiencia, opinión o detalle concreto ("ayer me pasó que…", "yo lo hago así").
- Frases de largo distinto, alguna muy corta. Lenguaje hablado, contracciones y
  expresiones del país del usuario.
- Una pregunta real al final, que invite a responder.
- No inventes experiencias: si hace falta una anécdota, pídesela al usuario o deja un
  hueco marcado como `[tu anécdota aquí]`.

## Formato de salida (modo humanizar)

```
ANTES: <texto original>

DESPUÉS (opción 1): ...
DESPUÉS (opción 2, más corta): ...

QUÉ CAMBIÉ: <3 a 5 cambios, una línea cada uno>
```

## Guion a cámara (`--camara`)

```
DURACIÓN: <segundos>   ENCUADRE: <plano medio / primer plano>   LUGAR: <sugerencia>

| # | Tiempo | Qué dices (natural, no leído) | Qué haces | Texto en pantalla |
|---|--------|-------------------------------|-----------|-------------------|
...

CONSEJOS: mira al lente, graba con luz de ventana, di el gancho en el primer segundo,
y si te equivocas sigue: los pequeños errores hacen que se sienta real.
```

Escribe las frases como se dicen, no como se escriben: cortas y con pausas. Ofrece
pasarlo a `/ig-reel` o `/ig-storie`.

## Presentador con IA (`--avatar`)

- Solo con personas ficticias. Nunca uses la cara, la voz ni el nombre de una persona
  real sin que sea el propio usuario y lo pida.
- El video debe llevar la etiqueta de IA de Instagram ("Información de IA") al
  publicarse, y la descripción debe decir que el presentador está hecho con IA. No lo
  presentes como una persona real ni inventes testimonios o reseñas.
- Genera con `mcp__vidIQ__vidiq_generate_video` usando `spokenLine` y
  `spokenBy: "on_camera"` y `spokenLanguage: "es"`. Pide antes el precio con
  `quoteOnly: true` y empieza solo cuando el usuario diga que sí.

## Joinder (`--joinder`)

Tono cercano, alegre y de fan de la serie «Al final del arcoíris». No escribas como si
fueras la cuenta oficial de la serie, de la app ni de sus creadores.
