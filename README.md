# Joinder · página de fans

Página de fans de Joinder, la app de la serie «Al final del arcoíris» (Fase 1).
No guarda datos personales. Los avisos push de AFA son opcionales y solo guardan una suscripción técnica anónima del navegador, que se borra al terminar la campaña (ver `api/push.js`). Es un sitio estático: Vercel publica `index.html` tal cual.

## Avisos push diarios (campaña «Una sorpresa de AFA»)
Variables de entorno en Vercel: `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY` (se generan con `npx web-push generate-vapid-keys`),
`VAPID_SUBJECT` (`mailto:…`) y `CRON_SECRET` (cualquier texto largo; Vercel lo manda solo al cron).
El cron de `vercel.json` llama a `/api/push-send` a diario (16:00 UTC = 10:00 CDMX). Fechas y textos: `api/_campana.js`.
