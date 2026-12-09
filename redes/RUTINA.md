# Rutina diaria: publicar la campaña de Azul en redes

Esta es la instrucción que corre Claude cada día (tarea programada). Los datos salen de la app:
`node redes/generar.mjs` vuelve a armar `calendario.json` desde `index.html`, así que si cambia una fecha en la app, cambia también en redes.

## Archivos

| Archivo | Qué es |
|---|---|
| `generar.mjs` | Lee ARR, EPS, NOTAS, SONGS y P de `index.html` y escribe `calendario.json`. |
| `calendario.json` | Cada publicación: `id`, `publicar` (hora de México), `cuentas`, `texto`, `media` (fotos del repo) y `media_pendiente`. |
| `videos.json` | Liga del video por `id` (Drive público o MP4). La llenas tú. |
| `publicados.json` | Lo que ya se programó: `id` → `{postId, fecha}`. Lo escribe la rutina. |

Esta carpeta no se publica en el sitio (`.vercelignore`).

## Cuentas (vidIQ)

- Instagram `@elnandobaena`: platformAccountId `29577727438532681`
- YouTube `@afamusica`: platformAccountId `UCy5P_YPyUnxr7LFseNbZoFA`

## Prompt de la tarea programada

> Corre la rutina de redes de Joinder en `appjoinder/joinder-fans` siguiendo `redes/RUTINA.md`.
>
> 1. `git pull`, luego `node redes/generar.mjs`.
> 2. Toma las publicaciones de `calendario.json` cuyo `publicar` cae en los próximos 3 días y cuyo `id` no está en `publicados.json`.
> 3. Para cada una:
>    - Revisa en `vidiq_social_account_list` que las dos cuentas sigan con `canPublish: true`. Si no, para y avisa.
>    - Si `videos.json` tiene liga para ese `id`: súbela con `vidiq_video_upload` (url). Úsala para Instagram (Reel) y para YouTube (Short, con `titulo_youtube`, `privacyStatus: "public"`, categoría 24).
>    - Si no hay video: sube cada imagen de `media` con `vidiq_upload_image` (sin `image` para obtener el uploadUrl, `curl -X PUT --data-binary @fotos/x.jpg`, luego con `transferId`) y publica solo en Instagram. Si tampoco hay imagen, **no publiques**: anótalo en el resumen como «falta material».
>    - `vidiq_social_post_draft_create` con `texto` y `publishAt` = `publicar`. Si vuelve con un rechazo, arréglalo con `vidiq_social_post_draft_update`, no con otro borrador.
>    - **Modo revisión (por defecto):** deja el borrador y manda el resumen con el texto y la hora. **Modo automático** (solo si `MODO_AUTOMATICO.txt` existe en esta carpeta): `vidiq_social_post_publish` con la revisión del borrador.
> 4. Escribe en `publicados.json` `id → {postId, estado: "borrador"|"programado", fecha}`; commit y push a la rama de trabajo.
> 5. Termina con un resumen corto: qué quedó programado, qué quedó en borrador y qué falta (videos, portadas).

## Reglas

- Nunca reveles un código de capítulo (CORONA, CAMIONETA…). Los textos solo dicen que hay un código al final del capítulo.
- Nada de video generado con IA sin que lo pidas: cuesta créditos de vidIQ (hoy hay 60, y un video ronda 120).
- Si una publicación ya pasó de hora y no salió, no la publiques tarde: avísalo.
