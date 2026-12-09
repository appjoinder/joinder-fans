---
name: nuevo-personaje
description: Agrega un personaje nuevo a Joinder (perfil, foto, contador, fecha de llegada y, si es de Azul, quiz, canción y chat). Úsala cuando el usuario diga «agrega a…», «nuevo personaje», «nuevo perfil» o mande la foto de alguien para Joinder.
---

# Nuevo personaje en Joinder

Lee `CLAUDE.md` (canon y dónde vive cada cosa) y `VOZ.md` (cómo habla cada quien) antes de empezar.

## 1. Junta los datos (pregunta solo lo que falte)
- **Nombre** y **edad**: 18 o más. Si es adulto sin edad exacta, usa `"+18"`.
- **Serie**:
  - Azul: sin `uni`.
  - Multiverso: `uni` con el nombre exacto, «Mi sapo azul», «Los chicos del cole» o «Devuélveme el corazón».
  - Perfil de relleno: `extra:1`.
  - Llega en otra temporada: `soon:1`.
- **Capítulo** donde aparece (`cap`) y su línea `capTxt`. Solo para personajes de Azul.
- **Fecha de llegada** a Joinder, si tiene video de presentación. Va en `ARR`.
- **Foto**: JPG vertical 4:5. Sin foto (anónimo o secreto), usa `noFoto:1` y, si es misterioso, `anon:1`.
- Si es mujer, `fem:1` (cambia «Conócelo» por «Conócela»).
- Si el usuario no da bio, gustos o color, propónlos tú y enséñaselos antes de escribir el código.

## 2. Escribe el perfil (una sola línea en `P`, junto a los de su misma serie)
```
{id:"x",n:"Nombre",age:20,c:"#RRGGBB",d:"dónde está",bio:"…",busco:"…",gustos:["…","…","…"],cap:null,uni:"…",capTxt:"…"},
```
- `id`: minúsculas, sin acentos ni espacios. Es también el nombre de la foto.
- `c`: un color que no repita el de otro personaje.
- `d`: un lugar con personalidad, no una distancia, salvo en los perfiles de relleno («a 2 km»).
- `bio`: una o dos frases que solo este personaje diría (ver `VOZ.md`). Si encaja, cierra con humor en paréntesis.
- `busco`: empieza con «Alguien que…» o «Que…».
- `capTxt`: dice dónde verlo sin hacer spoiler.

## 3. Toca todo lo que depende del `id`
1. `fotos/<id>.jpg`: guarda la foto. Si pesa más de ~120 KB, redúcela a 1080×1350 o menos.
2. `api/match.js` → agrega el `id` a `IDS`. **Sin esto, sus matches no cuentan.**
3. `ARR` (si tiene fecha): `id:"AAAA-MM-DD"`, en orden de fecha.
4. Solo si es de Azul y el usuario quiere:
   - Ponlo en una o dos respuestas de `QZ` y agrega su frase en `QWHY`.
   - Asígnale una canción en `SONG_OF` (índice de `SONGS`).
   - Dale un chat en `SCRIPTS`: nodos `start` → opciones → `fin`, con una `cta` que mande a ver la serie.
5. El Ángel y Mr. D ya opinan solos con `{n}` y `{g}`. No hace falta tocarlos.

## 4. Revisa
- Abre la página en Playwright (viewport de celular, 390×844) y prueba con el código `JOINDERPRUEBA`:
  - Que la tarjeta aparezca en Explorar con su foto y en el filtro correcto (Azul, Multiverso o Cerca).
  - Que abra el perfil y que el match funcione.
  - Si tiene fecha en `ARR`: sin JOINDERPRUEBA no debe salir antes de esa fecha, y la cuenta regresiva muestra «Próximo en llegar».
- Revisa la consola: cero errores.
- Pasa la bio y los textos por la lista «Antes de publicar» de `VOZ.md`.

## 5. Commit
Mensaje en español y desde lo que ve el fan, como en el historial: «Agrega a Wendy (Devuélveme el corazón)».
Si el personaje cambia algo del canon, actualiza también `CLAUDE.md`.
