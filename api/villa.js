// Villa Arcoíris: jardín de la comunidad. Solo cuenta flores, no guarda nada de quién planta.
const FLORES = new Set(["girasol", "tulipan", "rosa", "margarita", "cempasuchil", "jacinto", "blanca", "pacto"]);
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const KEY = process.env.VERCEL_ENV === "production" ? "joinder:villa" : "joinder:prueba:villa";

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
  if (!URL_ || !TOKEN) return res.status(503).json({ off: true });
  try {
    if (req.method === "POST") {
      const f = String((req.query && req.query.f) || "");
      if (!FLORES.has(f)) return res.status(400).json({ error: "f" });
      await redis([["HINCRBY", KEY, f, 1]]);
      return res.status(204).end();
    }
    const [h] = await redis([["HGETALL", KEY]]);
    const o = {};
    const a = h.result || [];
    for (let i = 0; i < a.length; i += 2) o[a[i]] = +a[i + 1];
    res.setHeader("Cache-Control", "public, s-maxage=20, stale-while-revalidate=60");
    return res.status(200).json(o);
  } catch (e) {
    return res.status(503).json({ off: true });
  }
};
