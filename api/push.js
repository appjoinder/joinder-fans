// Avisos push de Joinder (opcionales). Solo guarda la «suscripción» técnica del navegador
// (dirección del servicio de push + dos claves). No guarda nombre, perfil, IP ni nada de quién eres.
//   GET    /api/push?key  → llave pública VAPID
//   POST   /api/push      → { endpoint, keys:{p256dh,auth} }  activa los avisos
//   DELETE /api/push      → { endpoint }                      los desactiva
const crypto = require("crypto");
const { redis, ready } = require("./_redis");
const { dia, TOTAL } = require("./_campana");

const KEY = "joinder:push";
const MAX_SUBS = 100000;
// Solo servicios de push reales (evita que el servidor sea usado para llamar a otras direcciones).
const HOSTS = [
  /(^|\.)fcm\.googleapis\.com$/,
  /(^|\.)push\.services\.mozilla\.com$/,
  /(^|\.)push\.apple\.com$/,
  /(^|\.)notify\.windows\.com$/,
];

const hash = (endpoint) => crypto.createHash("sha256").update(endpoint).digest("hex").slice(0, 40);
const b64url = (s, min, max) => typeof s === "string" && s.length >= min && s.length <= max && /^[A-Za-z0-9_-]+={0,2}$/.test(s);

function valid(sub) {
  if (!sub || typeof sub.endpoint !== "string" || sub.endpoint.length > 1000) return false;
  let u;
  try { u = new URL(sub.endpoint); } catch { return false; }
  if (u.protocol !== "https:" || !HOSTS.some((h) => h.test(u.hostname))) return false;
  const k = sub.keys || {};
  return b64url(k.p256dh, 80, 100) && b64url(k.auth, 20, 30);
}

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  const pub = process.env.VAPID_PUBLIC_KEY;
  if (!ready() || !pub || !process.env.VAPID_PRIVATE_KEY) return res.status(503).json({ off: true });
  try {
    if (req.method === "GET") return res.status(200).json({ key: pub });
    const b = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
    if (req.method === "POST") {
      if (!valid(b)) return res.status(400).json({ error: "suscripcion" });
      if (dia() > TOTAL) return res.status(410).json({ ended: true });
      const len = (await redis([["HLEN", KEY]]))[0].result;
      if (len >= MAX_SUBS) return res.status(503).json({ off: true });
      const sub = JSON.stringify({ endpoint: b.endpoint, keys: { p256dh: b.keys.p256dh, auth: b.keys.auth } });
      await redis([["HSET", KEY, hash(b.endpoint), sub]]);
      return res.status(204).end();
    }
    if (req.method === "DELETE") {
      if (typeof b.endpoint !== "string" || b.endpoint.length > 1000) return res.status(400).json({ error: "endpoint" });
      await redis([["HDEL", KEY, hash(b.endpoint)]]);
      return res.status(204).end();
    }
    res.setHeader("Allow", "GET, POST, DELETE");
    return res.status(405).end();
  } catch (e) {
    return res.status(503).json({ off: true });
  }
};
