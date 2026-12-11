---
name: ig-plan
description: Crea un plan de contenido de Instagram para 1 a 4 semanas (pilares, calendario con día, hora, formato, tema y gancho de cada publicación, Reels, historias y carruseles) con datos de la cuenta cuando los hay, y lo puede guardar en Google Calendar o Google Sheets; puede usar la marca de Joinder. Úsalo cuando el usuario escriba /ig-plan, con o sin un objetivo o nicho, o pida un calendario o plan de publicaciones. Responde siempre en español.
argument-hint: "[objetivo o nicho] [--semanas N] [--ritmo bajo|medio|alto] [--calendario | --hoja] [--joinder]"
---

# Plan de contenido de Instagram

Escribe todo en español.

## Antes de planear

Si no lo sabes, pregunta en un solo mensaje (y usa valores por defecto si no responde):
- Objetivo: crecer, interacción, tráfico al enlace, ventas o comunidad.
- Nicho y público.
- Ritmo (`--ritmo`): bajo = 3 publicaciones y 3 días de historias por semana; medio
  (por defecto) = 4 y 5; alto = 6 y 7.
- Semanas (`--semanas`, de 1 a 4; por defecto 2).
- Zona horaria del usuario.

## Datos (vidIQ, si están disponibles)

- Cuenta del usuario: `vidiq_instagram_my_account_analytics`,
  `vidiq_instagram_my_post_analytics` para saber qué formatos, temas y horas le
  funcionan. Si no hay datos, usa buenas prácticas y márcalo.
- Tendencias del nicho: lo mismo que `/ig-viral` (`vidiq_instagram_tiktok_outlier_search`).

## Cómo planear

1. **De 3 a 4 pilares** de contenido (por ejemplo: enseñar, entretener, comunidad,
   detrás de cámaras / producto). Reparte las publicaciones entre ellos.
2. **Mezcla de formatos:** sobre todo Reels para alcance, carruseles para guardados,
   historias a diario para la relación con los seguidores.
3. **Cada publicación** tiene una sola idea, un gancho y una llamada a la acción.
4. **Fechas especiales** del país del usuario y del nicho, si caen en esas semanas.
5. Deja un hueco por semana para algo de actualidad o una tendencia.

## Formato de salida

```
OBJETIVO: ...   RITMO: ...   SEMANAS: ...   FUENTE: <datos de vidIQ | buenas prácticas>
PILARES: 1) ... 2) ... 3) ...

| Fecha | Hora | Formato | Pilar | Tema | Gancho | Llamada a la acción | Comando |
|-------|------|---------|-------|------|--------|---------------------|---------|
| lun 14 | 19:00 | Reel | Enseñar | ... | ... | Guarda esto | /ig-reel ... |
...

HISTORIAS DE LA SEMANA: <una línea por día>
CÓMO MEDIRLO: <2 o 3 métricas según el objetivo>
```

En la columna "Comando" pon el comando que crea esa pieza (`/ig-reel`, `/ig-storie`,
`/minimal-grafico`, `/zachdfilms`, `/minimal-video`).

## Guardar el plan

- `--calendario`: crea un evento por publicación en Google Calendar
  (`mcp__Google_Calendar__create_event`), con el tema, el gancho y el comando en la
  descripción. Antes muestra cuántos eventos vas a crear y en qué calendario, y espera
  un sí.
- `--hoja`: crea una hoja de Google Sheets con la tabla (`mcp__Google_Drive__create_file`
  y `mcp__Google_Sheets__update_values`) y da el enlace.

## Joinder (`--joinder`)

Plan para la página de fans de Joinder y «Al final del arcoíris». Pilares sugeridos:
novedades de la serie, teorías y curiosidades, comunidad de fans, la app. Tono de fan;
nada presentado como oficial. Colores y tipografías: los de `index.html`.
