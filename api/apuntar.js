// Lista de espera de Joinder (Fase 2).
// Guarda SOLO el correo. Nada de nombre, ubicación ni IP.
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
// Mientras sea prueba, los correos van a otra lista que se puede borrar.
const KEY = process.env.VERCEL_ENV === "production" ? "joinder:lista" : "joinder:prueba:lista";
const MAIL = /^[^\s@<>()",;:]{1,64}@[A-Za-z0-9-]{1,63}(\.[A-Za-z0-9-]{1,63})+$/;

async function redis(cmds) {
  const r = await fetch(URL_ + "/pipeline", {
    method: "POST",
    headers: { Authorization: "Bearer " + TOKEN, "Content-Type": "application/json" },
    body: JSON.stringify(cmds),
  });
  if (!r.ok) throw new Error("redis " + r.status);
  return r.json();
}

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (!URL_ || !TOKEN) return res.status(503).json({ error: "off" });
  try {
    if (req.method === "POST") {
      const b = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
      if (b.web) return res.status(200).json({ ok: true }); // trampa para robots
      const email = String(b.email || "").trim().toLowerCase();
      if (email.length > 254 || !MAIL.test(email)) return res.status(400).json({ error: "email" });
      if (b.adult !== true || b.accept !== true) return res.status(400).json({ error: "consent" });
      const [, n] = await redis([["SADD", KEY, email], ["SCARD", KEY]]);
      return res.status(200).json({ ok: true, n: n.result });
    }
    const [n] = await redis([["SCARD", KEY]]);
    return res.status(200).json({ n: n.result });
  } catch (e) {
    return res.status(503).json({ error: "off" });
  }
};
