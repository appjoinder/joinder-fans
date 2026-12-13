// Envío diario de los avisos (lo llama el cron de Vercel, ver vercel.json).
// Se protege con CRON_SECRET: Vercel manda «Authorization: Bearer <CRON_SECRET>» solo.
const webpush = require("web-push");
const { redis, ready } = require("./_redis");
const { dia, mensaje, TOTAL, mxDate } = require("./_campana");

const KEY = "joinder:push";
const BATCH = 100;

module.exports = async (req, res) => {
  const secret = process.env.CRON_SECRET;
  if (!secret) return res.status(503).json({ off: "CRON_SECRET" });
  if (req.headers.authorization !== "Bearer " + secret) return res.status(401).end();
  if (!ready() || !process.env.VAPID_PUBLIC_KEY || !process.env.VAPID_PRIVATE_KEY) return res.status(503).json({ off: true });

  try {
    const n = dia();
    if (n === 0) return res.status(200).json({ skipped: "antes de la campaña" });
    if (n > TOTAL) {
      // Terminó: se borran todas las suscripciones (minimizar datos).
      await redis([["DEL", KEY], ["DEL", "joinder:push:last"]]);
      return res.status(200).json({ cleaned: true });
    }
    // Una sola vez por día, aunque el cron se repita.
    const today = mxDate();
    const claim = (await redis([["SET", "joinder:push:last", today, "NX", "EX", 60 * 60 * 36]]))[0].result;
    if (claim !== "OK") return res.status(200).json({ skipped: "ya enviado hoy" });

    webpush.setVapidDetails(process.env.VAPID_SUBJECT || "mailto:contacto@example.com", process.env.VAPID_PUBLIC_KEY, process.env.VAPID_PRIVATE_KEY);
    const all = (await redis([["HGETALL", KEY]]))[0].result || [];
    const subs = [];
    for (let i = 0; i < all.length; i += 2) {
      try { subs.push([all[i], JSON.parse(all[i + 1])]); } catch { /* suscripción dañada: se ignora */ }
    }
    const payload = JSON.stringify(mensaje(n));
    let sent = 0, gone = [];
    for (let i = 0; i < subs.length; i += BATCH) {
      await Promise.all(subs.slice(i, i + BATCH).map(async ([id, sub]) => {
        try {
          await webpush.sendNotification(sub, payload, { TTL: 60 * 60 * 20, urgency: "normal" });
          sent++;
        } catch (e) {
          if (e && (e.statusCode === 404 || e.statusCode === 410)) gone.push(id);
        }
      }));
    }
    if (gone.length) await redis([["HDEL", KEY, ...gone]]);
    return res.status(200).json({ day: n, sent, removed: gone.length });
  } catch (e) {
    return res.status(500).json({ error: "send" });
  }
};
