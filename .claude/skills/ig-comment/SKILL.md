---
name: ig-comment
description: Gestiona los comentarios de Instagram: lee los comentarios de tus publicaciones, los clasifica (preguntas, elogios, críticas, spam, oportunidades), escribe respuestas naturales con tu voz y las publica solo con tu sí; también escribe comentarios para participar en otras cuentas y resume qué pide tu comunidad. Úsalo cuando el usuario escriba /ig-comment, con o sin una publicación, o pida responder o analizar comentarios de Instagram. Responde siempre en español.
argument-hint: "[enlace de publicación] [--responder | --resumen | --participar @cuenta] [--joinder]"
---

# Comentarios de Instagram

Escribe todo en español, con la voz del usuario. Si existe una ficha de voz de
`/ig-human --voz`, úsala.

## Modos

- `--responder` (por defecto): respuestas para los comentarios sin responder.
- `--resumen`: qué dice y qué pide la comunidad, y qué contenido hacer con eso.
- `--participar @cuenta`: comentarios con valor para dejar en publicaciones de otras
  cuentas del nicho (para darse a conocer).
- `--joinder`: tono de la página de fans de Joinder.

## Leer comentarios

- `vidiq_instagram_comment_list` (y `vidiq_instagram_my_post_analytics` para elegir las
  publicaciones). Si no hay Instagram conectado, dilo y ofrece conectarlo
  (`vidiq_social_account_connect`), o pide que el usuario pegue los comentarios.
- Por defecto, las 5 publicaciones más recientes.

## Clasificar

| Tipo | Qué hacer |
|------|-----------|
| Pregunta | Responder con la respuesta concreta; si da para más, idea de contenido. |
| Elogio | Agradecer de forma personal, no "¡gracias! ❤️" a todos igual. |
| Crítica | Reconocer, responder con calma o con datos; nunca discutir. Si es seria, avisar al usuario antes. |
| Petición o idea | Agradecer y anotar como idea de contenido. |
| Spam, estafa u odio | No responder; sugerir ocultar, borrar o bloquear (lo hace el usuario). |
| Oportunidad (colaboración, prensa, venta) | Destacar al usuario y no responder por él. |

## Respuestas

- Cortas (1 o 2 frases), con el nombre o un detalle del comentario, para que no parezcan
  automáticas. Ningún texto repetido entre respuestas.
- Si se puede, termina con una pregunta para seguir la conversación.
- No inventes datos, promesas, precios ni fechas. Si no sabes la respuesta, déjala
  marcada para el usuario.

## Formato de salida

```
PUBLICACIÓN: <enlace o tema>

| # | Usuario | Comentario | Tipo | Respuesta propuesta |
|---|---------|------------|------|---------------------|
...

PARA TI: <críticas serias, oportunidades y spam a revisar>
IDEAS DE CONTENIDO: <de preguntas y peticiones>
```

## Publicar

- Publica con `vidiq_reply_to_comment` solo después de un sí explícito del usuario,
  diciendo cuántas respuestas y en qué publicación. El usuario puede aprobar todas,
  algunas por número o editarlas.
- En `--participar`, nunca comentes por el usuario en otras cuentas: entrega los textos
  para que los pegue él. Nada de comentarios genéricos ni de "sígueme".
