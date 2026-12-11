---
name: ig-audit
description: Auditoría completa de una cuenta de Instagram con datos (crecimiento, alcance, interacción, formatos, temas, horas, publicaciones mejores y peores, audiencia y perfil), comparada con cuentas parecidas, con un plan de acción de 30 días; puede entregarse como informe en una página. Úsalo cuando el usuario escriba /ig-audit, con o sin una @cuenta, o pida auditar, analizar o diagnosticar una cuenta de Instagram. Responde siempre en español.
argument-hint: "[@cuenta] [--dias 30|90] [--comparar @a @b] [--informe] [--joinder]"
---

# Auditoría de cuenta de Instagram

Escribe todo en español. Cita solo números que vengan de las herramientas y di siempre
de qué periodo son. Nunca inventes métricas.

`/ig-profile` revisa solo el perfil (biografía, nombre, destacadas). Esta auditoría
mira toda la cuenta y usa `/ig-profile` como una de sus partes.

## Datos (vidIQ)

- Cuenta del usuario: `vidiq_instagram_my_account_analytics` y
  `vidiq_instagram_my_post_analytics` para el periodo de `--dias` (por defecto 30).
  Si no hay Instagram conectado, dilo y ofrece conectarlo
  (`vidiq_social_account_connect`).
- Otra cuenta (pública): `vidiq_ig_profile` y `vidiq_ig_profile_reels`. Solo hay datos
  públicos: dilo y omite lo que no se puede ver (alcance, audiencia, guardados).
- Cuentas parecidas: `vidiq_instagram_account_discovery`, o las de `--comparar`.
- Si no hay datos de ninguna clase, no hagas la auditoría: pide conectar la cuenta o
  capturas de las estadísticas.

## Qué analizar

1. **Resumen:** seguidores y su cambio, alcance, interacción media, publicaciones en el
   periodo.
2. **Formatos:** Reels, carruseles, fotos e historias. Alcance e interacción media de
   cada uno.
3. **Temas:** agrupa las publicaciones por tema o pilar y compara su rendimiento.
4. **Mejores y peores:** las 5 mejores y las 5 peores, con por qué crees que pasó
   (gancho, formato, tema, hora). Mira los videos con `vidiq_watch_shortform_content`
   si hace falta.
5. **Cuándo publicar:** días y horas con mejor rendimiento, y frecuencia real.
6. **Audiencia:** país, edad y género si los datos lo dan; si no, dilo.
7. **Perfil:** resumen de `/ig-profile --auditar` (nota y 3 cambios).
8. **Comparación:** frente a 2 o 3 cuentas parecidas: frecuencia, formatos e
   interacción.

## Formato de salida

```
CUENTA: @...   PERIODO: <fechas>   FUENTE: <datos de la cuenta | solo datos públicos>

RESUMEN EN 3 LÍNEAS
...

| Métrica | Valor | Cambio | Comentario |
...

QUÉ FUNCIONA (seguir haciéndolo)
QUÉ NO FUNCIONA (dejar o cambiar)
OPORTUNIDADES

PLAN DE 30 DÍAS
Semana 1: ...
Semana 2: ...
Semana 3: ...
Semana 4: ...
Métricas para revisar el progreso: ...
```

Cada recomendación debe apoyarse en un dato de la auditoría o decir que es una buena
práctica general.

## Informe (`--informe`)

Con `--informe`, publica la auditoría como una página privada (artefacto) con tablas y
gráficos sencillos, siguiendo la guía de artefactos y de visualización de datos, y da
el enlace. Queda privada hasta que el usuario decida compartirla.

## Siguientes pasos

Ofrece seguir con `/ig-plan` (el plan de contenido a partir de la auditoría),
`/ig-profile` (los cambios del perfil) o `/ig-viral` (ideas en lo que funciona).

## Joinder (`--joinder`)

La cuenta es la página de fans de Joinder y «Al final del arcoíris». Compárala con
otras cuentas de fans de series parecidas, no con la cuenta oficial.
