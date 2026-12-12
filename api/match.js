// Contador anónimo de matches de Joinder.
// No guarda nada de quien da match: solo suma +1 al personaje.
const IDS = new Set(["nando","joaquin","pepe","rodrigo","adrian","beto","pako","dorian","kevin","danny","emiliano","santiago","mateo","poeta","timido","rafa","tono","memo","luis","ivan","lola","ana","karla","mane","sebastian","elias","jano","leo","santi","max","neto","ray","fede","lalo","laj","hotie","wendy","anselmo","eusebio","rodo"]);

const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

function weekKey(d = new Date()) {
  const t = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  const day = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - day);
  const y = t.getUTCFullYear();
  const w = Math.ceil(((t - Date.UTC(y, 0, 1)) / 864e5 + 1) / 7);
  return "joinder:w:" + y + "-" + w;
}

async function redis(cmds) {
  const r = await fetch(URL_ + "/pipeline", {
    method: "POST",
    headers: { Authorization: "Bearer " + TOKEN, "Content-Type": "application/json" },
    body: JSON.stringify(cmds),
  });
  if (!r.ok) throw new Error("redis " + r.status);
  return r.json();
}

const toObj = (a) => {
  const o = {};
  for (let i = 0; i < (a || []).length; i += 2) o[a[i]] = +a[i + 1];
  return o;
};

module.exports = async (req, res) => {
  if (!URL_ || !TOKEN) return res.status(503).json({ off: true });
  try {
    const wk = weekKey();
    if (req.method === "POST") {
      const id = String((req.query && req.query.id) || "");
      if (!IDS.has(id)) return res.status(400).json({ error: "id" });
      await redis([
        ["HINCRBY", "joinder:all", id, 1],
        ["HINCRBY", wk, id, 1],
        ["EXPIRE", wk, 60 * 60 * 24 * 21],
      ]);
      return res.status(204).end();
    }
    const [all, week] = await redis([["HGETALL", "joinder:all"], ["HGETALL", wk]]);
    res.setHeader("Cache-Control", "public, s-maxage=30, stale-while-revalidate=60");
    return res.status(200).json({ all: toObj(all.result), week: toObj(week.result) });
  } catch (e) {
    return res.status(503).json({ off: true });
  }
};
module.exports.IDS = [...IDS];
