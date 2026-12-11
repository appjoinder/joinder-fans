---
name: ig-profile
description: Audita y optimiza un perfil de Instagram (nombre, usuario, biografía, enlace, foto, destacadas, publicaciones fijadas y cuadrícula) con datos de la cuenta, compara con cuentas parecidas y escribe propuestas listas para pegar; puede crear las portadas de destacadas y usar la marca de Joinder. Úsalo cuando el usuario escriba /ig-profile, con o sin una @cuenta, o pida revisar o mejorar un perfil de Instagram. Responde siempre en español.
argument-hint: "[@cuenta] [--auditar | --bio | --destacadas | --cuadricula | --comparar @a @b] [--joinder]"
---

# Perfil de Instagram

Escribe todo en español. Las propuestas se entregan listas para copiar y pegar; nunca
cambies nada en la cuenta del usuario por tu cuenta.

## Modos

Lee los argumentos. Si no hay @cuenta, usa la conectada del usuario o pide una.

- `--auditar` (el modo por defecto): revisión completa con puntuación y cambios.
- `--bio`: 5 propuestas de biografía y de nombre.
- `--destacadas`: estructura de historias destacadas (nombres, orden, contenido) y, si
  el usuario quiere, las portadas.
- `--cuadricula`: plan de las próximas 9 publicaciones para que el perfil se vea
  coherente, y qué 3 publicaciones fijar.
- `--comparar @a @b`: compara el perfil con hasta 3 cuentas parecidas.
- `--joinder`: el perfil es de fans de Joinder y «Al final del arcoíris».

## Datos (vidIQ, si están disponibles)

- Perfil público y Reels: `vidiq_ig_profile`, `vidiq_ig_profile_reels`.
- Cuenta del usuario: `vidiq_instagram_my_account_analytics`,
  `vidiq_instagram_my_post_analytics`. Si no hay Instagram conectado, dilo y ofrece
  conectarlo (`vidiq_social_account_connect`).
- Cuentas parecidas: `vidiq_instagram_account_discovery`.
- Si no hay datos, pide al usuario una captura o que pegue la biografía, y marca qué
  partes del análisis no vienen de datos. Cita solo números que vengan de las
  herramientas.

## Qué revisar (puntúa cada punto de 1 a 5)

1. **Claridad en 3 segundos:** ¿alguien nuevo entiende quién eres, qué publicas y por
   qué seguirte?
2. **Nombre:** el campo de nombre aparece en las búsquedas; incluye la palabra clave
   del nicho (máx. 64 caracteres).
3. **Usuario:** fácil de leer, escribir y recordar; sin números ni guiones bajos de más.
4. **Biografía (máx. 150 caracteres):** qué ofreces, para quién, un toque de
   personalidad y una llamada a la acción hacia el enlace.
5. **Enlace:** que funcione y lleve a donde promete la biografía.
6. **Foto de perfil:** se reconoce en pequeño, alto contraste, sin texto.
7. **Destacadas:** de 4 a 7, nombres cortos, portadas coherentes, la más importante
   primero.
8. **Publicaciones fijadas:** las 3 que mejor presentan la cuenta.
9. **Cuadrícula:** coherencia visual y temas reconocibles.
10. **Actividad:** frecuencia, formatos que mejor funcionan, interacción media.

## Formato de salida (modo auditar)

```
CUENTA: @...      FUENTE: <datos de vidIQ | captura o texto del usuario>
PUNTUACIÓN: <total>/50

| # | Punto | Nota | Qué está bien | Qué cambiar |
|---|-------|------|---------------|-------------|
...

LOS 3 CAMBIOS MÁS IMPORTANTES
1. ...

PROPUESTAS LISTAS PARA PEGAR
Nombre: ...
Biografía (x/150 caracteres): ...
Destacadas: ...
```

Cuenta los caracteres de cada biografía y no pases de 150.

## Portadas de destacadas

Si el usuario las quiere, créalas con `/minimal-grafico` (formato historia, íconos de
trazo simple, misma paleta) o en Canva. Si cuesta créditos, dilo antes.

## Marca de Joinder (`--joinder`)

Datos sacados de `index.html` de este repositorio; si cambian allí, manda lo de
`index.html`.

- Fondo azul marino `#1E2347` y acentos del arcoíris: verde `#2BCB6E`, amarillo
  `#FFC81E`, rosa `#FF4D7A`, azul `#1EA2FF`, naranja `#FF8A1F`, morado `#8B5CFF`.
- Tipografías: Poppins, Nunito y Permanent Marker.
- Es una cuenta de fans: la biografía y el nombre deben dejarlo claro (por ejemplo
  "fan page" o "página de fans") y no hacerse pasar por la cuenta oficial de la serie,
  de la app ni de sus creadores.

## Reglas

- No inventes seguidores ni resultados.
- Nada de tácticas engañosas: ni compra de seguidores, ni "follow por follow", ni
  hacerse pasar por otra cuenta.
- Al final, ofrece seguir con `/ig-viral --mis-posts`, `/ig-reel` o `/ig-storie`.
