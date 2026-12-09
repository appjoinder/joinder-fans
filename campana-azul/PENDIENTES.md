# Pendientes · Campaña de la Temporada Azul

Última actualización: 9 de diciembre de 2026.
Fechas clave: **12 dic** arranca la Fase 0 · **23 dic** teaser y «Cierra el Ciclo» · **10 ene** primera llegada · **14 feb** estreno.

---

## 1. Comprar el dominio — *te toca a ti* (antes del 12 dic)

Vercel no cambia: el sitio sigue publicado ahí y no hay que mudar nada. El dominio es solo una dirección más bonita; `joinder-fans.vercel.app` seguirá funcionando.

**Decisión (9 dic):** revisar esta noche la compra en Vercel.

**Cómo:** en Vercel, con la cuenta del proyecto `joinder-fans` → **Domains → Buy** → si pregunta, conectarlo a **joinder-fans**. Después avisa cuál compraste.

**Opciones disponibles** (consultadas en Vercel el 9 dic 2026, en dólares por año):

| Dominio | Primer año | Renovación | Nota |
|---|---|---|---|
| **joinderapp.app** | $9.99 | $15 | ⭐ Barata. Igual que la cuenta @joinderapp |
| **joinder.mx** | $49.99 | $49.99 | ⭐ La mejor marca: corta y mexicana |
| joinder.fans | $10 | $10 | Corta; el precio no sube al renovar |
| joinder.com.mx | $33.99 | $33.99 | Mexicana, más larga |
| joinderfans.com | $11.90 | $11.90 | .com clásico |
| alfinaldelarcoiris.com | $11.90 | $11.90 | Más para la serie que para la app |

**Recomendación de nombre:** `joinder.mx` → se dice fácil en voz alta («joinder punto eme equis»), es corto para pósters y es claramente mexicano. Alternativa barata: `joinderapp.app`, igual que la cuenta @joinderapp. Se descarta `appjoinder` (el orden de las palabras confunde con la cuenta de redes).

**Dónde comprarlo:**
- **Vercel** (recomendado por sencillez): se conecta solo al proyecto, sin configurar nada. `joinder.mx` ≈ $49.99 USD/año.
- **GoDaddy** (cotizado el 9 dic 2026): `joinder.mx` $599.99 MXN el 1er año, pero renueva a $1,049.99 MXN. Si se compra ahí: no agregar «Protección de dominios» ni extras (correo, hosting); activar verificación en 2 pasos en la cuenta; antes de dic 2027, pasarlo a Akky o Vercel para no pagar la renovación cara.
- **Akky** (registrador mexicano de NIC México): `.mx` ≈ $689 MXN/año y `.com.mx` ≈ $249 MXN (precios de oct–nov 2026 según blogs; confirmar en akky.mx). Más barato, pero hay que copiar 2 registros DNS que da Vercel (te guío).

Ocupados: joinder.com, joinder.app, joinderapp.com, joinder.me, joinder.xyz, joinder.net. También libres: appjoinder.com ($11.90), appjoinder.app ($9.99), joinderapp.com.mx ($33.99), joinderapp.net ($13.50).
Evitar: joinder.lat / .lol / .site / .online (de $1.49–$1.99 suben a $27–$31), joinder.fan (sube a $71.99), joinder.co ($308).

## 2. Cuando avises del dominio — *me toca a mí*

- [ ] Conectar el dominio al proyecto en Vercel y redirigir `joinder-fans.vercel.app` → dominio nuevo.
- [ ] Cambiar la liga en `index.html` (5 lugares: liga para compartir, imagen de vista previa, `og:url`, textos de la hoja «Instala Joinder» y del kit).
- [ ] Cambiar `URL_SITIO` en `posters/generar.js` y volver a generar los pósters (`fase0-*`, `instala-joinder-*`).
- [ ] Cambiar `URL_SITIO` en `video/src/Expectativa.tsx` y volver a renderizar `expectativa.mp4`.
- [ ] Revisar que el QR lea la dirección nueva y que el sitio abra con https.
- [ ] Actualizar `BRIEF.md`.

## 3. Publicar en el sitio — *decisión tuya*

Todo el trabajo de la campaña (kit, botón «Instala Joinder», piezas) está en la rama `claude/vibrant-planck-jiy0rv` y **todavía no está publicado**. Vercel publica la rama principal.

- [ ] Preparar un pull request hacia la rama principal (lo hago cuando me digas).
- [ ] Revisarlo y aprobarlo; al unirlo, Vercel lo publica.
- Ideal: hacerlo junto con el cambio de dominio, antes del 12 de diciembre.

## 4. Aprobaciones — *te tocan a ti*

- [ ] Aprobar el brief (`BRIEF.md`): concepto «¿Quién eres tú?», público, tono y calendario.
- [ ] Aprobar los textos de las notificaciones de la Fase 0 (son nuevos, no salen de la serie).
- [ ] Confirmar que los retratos de `fotos/` se pueden usar en publicidad de redes, no solo en el sitio.
- [ ] Confirmar la licencia de Remotion: gratis para personas y empresas de hasta 3 empleados.
- [ ] Revisión final de textos, consistencia de personajes y música antes de cada publicación.

## 5. Mejoras opcionales

- [ ] Retratos de **Ana** y **Karla**: hoy salen con el marcador de color e inicial. Al subir sus fotos a `fotos/`, se vuelven a generar sus tarjetas, los pósters del estreno y el video.
- [ ] **Higgsfield** (foto y video con IA, de pago): si quieren tomas nuevas, primero preparo el plan de tomas con su costo en créditos para aprobarlo.
- [ ] Instalación de un toque en Android: agregar un *service worker* para que Chrome ofrezca «Instalar» directo. Hoy el botón muestra los pasos manuales, que sí funcionan.

## 6. Calendario de publicación (resumen)

| Fecha | Qué sale |
|---|---|
| 12 dic | Video de notificaciones |
| 13–15 dic | Historias de notificaciones + encuestas |
| 16 dic | Póster «Descarga Joinder» con QR |
| 17–22 dic | Reposts del quiz y del café con Jano |
| 23 dic – 9 ene | Teaser «¿Quién eres tú?» (+ «Cierra el Ciclo») |
| 10 ene – 7 feb | Una tarjeta por llegada (10 personajes) |
| 7 feb | Póster, historia y video del estreno |
| 8 feb | Calendario de capítulos |
| 14 feb | Estreno del Cap. 1 y San Valentín |

El detalle de cada pieza está en `BRIEF.md`, secciones 5 y 6.
