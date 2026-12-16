# Joinder · página de fans

Página de fans de Joinder, la app de la serie «Al final del arcoíris» (Fase 1).
No guarda datos personales. Los avisos push de AFA son opcionales y solo guardan una suscripción técnica anónima del navegador, que se borra al terminar la campaña (ver `api/push.js`). Es un sitio estático: Vercel publica `index.html` tal cual.

## Avisos push diarios (campaña «Una sorpresa de AFA»)
Variables de entorno en Vercel (tipo *sensitive*, Production y Preview): `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY` (se generan con `npx web-push generate-vapid-keys`),
`VAPID_SUBJECT` (`https://joinder-fans.vercel.app`) y `CRON_SECRET` (cualquier texto largo; Vercel lo manda solo al cron).
El cron de `vercel.json` llama a `/api/push-send` a diario (16:00 UTC = 10:00 CDMX). Fechas y textos: `api/_campana.js`.

## La sorpresa de AFA (póster en 54 piezas)
El póster de «Azul» se destapa una pieza por día (la pieza *n* el día *n*, del 14 dic 2026 al 5 feb 2027) y el 5 feb se desbloquea la animación final.
El repo es público, así que las piezas están **cifradas** en `api/_piezas.json` (AES-256-GCM, una llave por pieza). La llave maestra es `PIEZAS_SECRET` de Vercel (*sensitive*) o, si no existe, se deriva de `VAPID_PRIVATE_KEY` (HMAC-SHA256 con «piezas-v1»; hoy se usa esta). `api/pieza.js` solo descifra las piezas cuyo día ya llegó (hora de México).
Para volver a empacar: `PIEZAS_SECRET=… node scripts/empacar-piezas.js <carpeta-de-piezas> <animacion.html>` (el póster original no vive en el repo).
Si cambias esa llave (o `VAPID_PRIVATE_KEY`) hay que volver a empacar. Sin la variable, la tarjeta simplemente no carga las piezas.
