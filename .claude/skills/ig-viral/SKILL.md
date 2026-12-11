---
name: ig-viral
description: Busca qué se está haciendo viral en Instagram en un nicho, explica por qué funciona (gancho, formato, audio, ritmo), analiza tus propias publicaciones y convierte los patrones en ideas originales listas para /ig-reel o /ig-storie. Úsalo cuando el usuario escriba /ig-viral, con o sin un nicho o tema, o pregunte qué es viral o cómo hacer un contenido más viral. Responde siempre en español.
argument-hint: "[nicho o tema] [--tendencias | --analizar <enlace o @cuenta> | --mis-posts | --mejorar] [--joinder]"
---

# Contenido viral en Instagram

Escribe todo en español. Nunca prometas que algo se hará viral: habla de patrones y
probabilidades, con los datos que tengas.

## Modos

Lee los argumentos. Si no hay nicho ni tema, pídelo (o usa Joinder con `--joinder`).

- `--tendencias` (el modo por defecto): qué está funcionando ahora en ese nicho.
- `--analizar <enlace o @cuenta>`: por qué un Reel o una cuenta concreta funciona.
- `--mis-posts`: qué funciona y qué no en la cuenta del usuario.
- `--mejorar`: el usuario pega un guion, una idea o una descripción y la haces más
  fuerte (gancho, ritmo, texto en pantalla, remate, descripción).
- `--joinder`: el nicho es la serie «Al final del arcoíris» y su app Joinder. Tono de
  fan; nada presentado como oficial.

## Herramientas (vidIQ, si están disponibles)

- Tendencias y contenidos que rinden por encima de lo normal:
  `vidiq_instagram_tiktok_outlier_search`, `vidiq_tiktok_trending_sound_search`,
  `vidiq_instagram_account_discovery`.
- Cuentas y Reels concretos: `vidiq_ig_profile`, `vidiq_ig_profile_reels`,
  `vidiq_watch_shortform_content` (para ver de verdad el video, no adivinarlo).
- Cuenta del usuario: `vidiq_instagram_my_account_analytics`,
  `vidiq_instagram_my_post_analytics`. Si no hay Instagram conectado, dilo y ofrece
  conectarlo (`vidiq_social_account_connect`).
- Si no hay datos, dilo claramente y trabaja con buenas prácticas generales, marcando
  que no vienen de datos.

## Qué analizar de cada contenido

1. **Gancho (0–2 s):** qué se ve y qué se dice o se lee. ¿Qué promesa hace?
2. **Formato:** tutorial, lista, antes y después, dato curioso, reacción, tendencia,
   historia personal, detrás de cámaras.
3. **Ritmo:** duración, cortes por segundo, cuándo llega el remate.
4. **Texto y audio:** texto en pantalla, narración, música o sonido en tendencia.
5. **Por qué se comparte o se guarda:** utilidad, identificación, sorpresa, humor,
   polémica sana. ¿Qué haría que alguien lo mande a un amigo?
6. **Números:** vistas, me gusta, comentarios, guardados y cuánto supera la media de la
   cuenta. Cita solo números que vengan de las herramientas.

## Formato de salida

```
NICHO: <nicho>      FUENTE: <datos de vidIQ | buenas prácticas generales>

PATRONES QUE FUNCIONAN
1. <patrón> — <ejemplo con enlace y números> — <por qué funciona>
...

IDEAS ORIGINALES PARA TI
| # | Idea | Gancho (primer segundo) | Formato | Audio | Por qué puede funcionar |
|---|------|-------------------------|---------|-------|-------------------------|
...

SIGUIENTE PASO: /ig-reel <idea> o /ig-storie <idea>
```

En `--mis-posts`, añade: lo que mejor te funciona, lo que peor, y 3 cambios concretos.
En `--mejorar`, muestra el antes y el después y explica cada cambio en una línea.

## Reglas

- Toma patrones, no copies: nunca reproduzcas el guion, las imágenes, el audio original
  ni la marca de otro creador. Las ideas deben ser propias del usuario.
- Nada de tácticas engañosas: ni compra de seguidores, ni sorteos falsos, ni
  "comenta X" sin entregar X, ni clickbait que el video no cumple.
- Ofrece pasar la idea elegida a `/ig-reel` o `/ig-storie` para hacerla.
