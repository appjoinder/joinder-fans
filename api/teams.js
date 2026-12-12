// «¿De qué team eres?» y «Arma tu pareja» de Joinder. Todo anónimo: solo se suman votos.
// Los teams oficiales viven aquí, en el servidor, y solo se mandan a la app cuando ya salió su capítulo
// (así nadie los ve antes curioseando el código de la página).
const IDS = new Set(require("./match.js").IDS || []);
const PROD = process.env.VERCEL_ENV === "production";
const P = PROD ? "joinder:" : "joinder:prueba:";
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

// Aprobados por Armando el 12 dic 2026 (propuesta del chat de la serie). Abren a las 7:20 p. m. de CDMX, cuando ya terminó el capítulo.
const TEAMS = [
  { k: "nando-pepe", t: "Nando × Pepe", q: "¿Con quién quieres que termine?", a: ["nando", "pepe"], o: ["¡Que terminen juntos!", "Mejor no"], at: "2027-02-14T19:20:00-06:00", cap: 1 },
  { k: "beto-adrian", t: "Beto × Adrián", q: "¿Con quién quieres que termine?", a: ["beto", "adrian"], o: ["¡Que terminen juntos!", "Mejor no"], at: "2027-02-17T19:20:00-06:00", cap: 2 },
  { k: "ana-karla", t: "Ana × Karla", q: "¿Con quién quieres que termine?", a: ["ana", "karla"], o: ["¡Que terminen juntas!", "Mejor no"], at: "2027-02-24T19:20:00-06:00", cap: 4 },
  { k: "pepe-joaquin", t: "Nando: ¿Team Pepe o Team Joaquín?", q: "¿Con quién quieres que termine Nando?", a: ["pepe", "joaquin"], o: ["Team Pepe", "Team Joaquín"], at: "2027-02-24T19:20:00-06:00", cap: 4 },
];
const open = (now = Date.now()) => TEAMS.filter((t) => now >= Date.parse(t.at) || (!PROD && process.env.JOINDER_TEAMS_PREVIEW === "1"));

async function redis(cmds) {
  const r = await fetch(URL_ + "/pipeline", {
    method: "POST",
    headers: { Authorization: "Bearer " + TOKEN, "Content-Type": "application/json" },
    body: JSON.stringify(cmds),
  });
  if (!r.ok) throw new Error("redis " + r.status);
  return r.json();
}
const toObj = (a) => { const o = {}; for (let i = 0; i < (a || []).length; i += 2) o[a[i]] = +a[i + 1]; return o; };

module.exports = async (req, res) => {
  const teams = open();
  if (!URL_ || !TOKEN) return res.status(200).json({ off: true, teams: teams.map(({ at, ...t }) => t), votes: {}, ships: [] });
  try {
    const q = req.query || {};
    if (req.method === "POST") {
      if (q.team) {
        const t = teams.find((x) => x.k === String(q.team));
        const side = String(q.side);
        if (!t || !["0", "1"].includes(side)) return res.status(400).json({ error: "team" });
        await redis([["HINCRBY", P + "teams", t.k + ":" + side, 1]]);
        return res.status(204).end();
      }
      const a = String(q.a || ""), b = String(q.b || "");
      if (!IDS.has(a) || !IDS.has(b) || a === b) return res.status(400).json({ error: "ship" });
      await redis([["ZINCRBY", P + "ships", 1, [a, b].sort().join("|")]]);
      return res.status(204).end();
    }
    const [v, top] = await redis([["HGETALL", P + "teams"], ["ZREVRANGE", P + "ships", 0, 4, "WITHSCORES"]]);
    const ships = [];
    for (let i = 0; i < (top.result || []).length; i += 2) ships.push([top.result[i], +top.result[i + 1]]);
    res.setHeader("Cache-Control", "public, s-maxage=30, stale-while-revalidate=60");
    return res.status(200).json({ teams: teams.map(({ at, ...t }) => t), votes: toObj(v.result), ships });
  } catch (e) {
    return res.status(503).json({ off: true, teams: [], votes: {}, ships: [] });
  }
};
