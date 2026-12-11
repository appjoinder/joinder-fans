---
name: ig-storie
description: Crea historias de Instagram (9:16): una historia suelta o una secuencia de 3 a 7 con gancho, desarrollo y llamada a la acción, stickers sugeridos y diseño de cada una; opcionalmente con la marca de Joinder y publicadas en Instagram tras confirmación. Úsalo cuando el usuario escriba /ig-storie, con o sin un tema, o pida historias de Instagram. Responde siempre en español.
argument-hint: "[tema] [--una | --secuencia N] [--joinder] [--canva] [--publicar]"
---

# Historias de Instagram

Escribe todo en español: respuestas, guion y textos que aparecen en las historias.

## Modos

Lee los argumentos. Si no hay tema, pide uno.

- `--secuencia N` (por defecto, N = 5; de 3 a 7): una serie de historias que cuentan algo.
- `--una`: una sola historia lista para subir.
- `--joinder`: usa la marca de Joinder (ver abajo).
- `--canva`: crea los diseños en Canva para que el usuario los pueda editar.
- `--publicar`: después de crearlas, ofrece publicarlas o programarlas (ver abajo).

## Reglas de las historias

- Formato 9:16, 1080×1920. Deja libres los 250 px de arriba y los 340 px de abajo
  (ahí Instagram pone el perfil y la barra de respuesta). Nada importante en esas zonas.
- Una idea por historia y como máximo 15 palabras de texto. Se lee en 3 segundos.
- Titular grande y legible, con alto contraste sobre el fondo.
- Estructura de una secuencia:
  1. **Gancho:** una pregunta o una afirmación sorprendente que haga tocar "siguiente".
  2. **Desarrollo:** de 1 a 5 historias, una idea cada una.
  3. **Llamada a la acción:** qué hacer ahora (tocar el enlace, responder, compartir).
- Sugiere un sticker interactivo donde ayude: encuesta, pregunta, cuestionario,
  deslizador de emoji, cuenta atrás o enlace. Al menos uno por secuencia.
- Comprueba cada dato. Si alguno es dudoso, suavízalo o quítalo.

## Formato de salida

```
TEMA: <tema>
PALETA: <fondo> / <acento> / <texto>

| # | Papel | Visual | Texto en pantalla | Sticker | Duración |
|---|-------|--------|-------------------|---------|----------|
| 1 | Gancho | ... | ... | Encuesta: "..." / "..." | 5 s |
...
```

Después pregunta si quiere que genere las imágenes. Si cuesta créditos, dilo antes.

## Generar las imágenes

- Usa `mcp__vidIQ__vidiq_image_generate` o `mcp__Elevenlabs_MCP__creative_generate_image`
  en 9:16, o Canva con `--canva` (`mcp__Canva__create-design` o
  `mcp__Canva__generate-image`).
- Mantén la misma paleta, tipografía y composición en toda la secuencia.
- El prompt puede ir en inglés, pero el texto de la imagen va en español y entre comillas
  exactas. Revisa que el texto salga bien escrito; si no, dilo y ofrece repetirla o
  hacerla en Canva.
- Los stickers no se generan en la imagen: se añaden en Instagram al subirla. Deja su
  espacio libre y di dónde va cada uno.

## Marca de Joinder (`--joinder`)

Joinder es la app de la serie «Al final del arcoíris». Datos sacados de `index.html`
de este repositorio; si cambian allí, manda lo de `index.html`.

- Fondo principal: azul marino `#1E2347`.
- Acentos del arcoíris: verde `#2BCB6E`, amarillo `#FFC81E`, rosa `#FF4D7A`,
  azul `#1EA2FF`, naranja `#FF8A1F`, morado `#8B5CFF`. Usa uno o dos por historia.
- Tipografías: Poppins (titulares), Nunito (texto) y Permanent Marker (detalles a mano).
- Tono: cercano, alegre y de fan. Es una página de fans: no presentes las historias
  como comunicación oficial de la serie ni de sus creadores.
- Fotos: puedes usar las de la carpeta `fotos/` si el usuario lo pide.

## Publicar (`--publicar`)

- Comprueba qué cuentas hay conectadas (`mcp__vidIQ__vidiq_social_account_list`). Si no
  hay Instagram conectado, dilo y ofrece conectarlo
  (`mcp__vidIQ__vidiq_social_account_connect`).
- Nunca publiques ni programes sin un sí explícito del usuario para esa publicación,
  diciendo la cuenta, las imágenes y la hora.
- Si la herramienta no admite historias (solo publicaciones o Reels), dilo y entrega
  las imágenes para que las suba a mano.
