// «Una sorpresa de AFA»: el póster se destapa una pieza por día (la pieza n el día n; ver _campana.js).
// Las piezas están CIFRADAS en api/_piezas.json (el repo es público); la llave maestra está solo en Vercel (PIEZAS_SECRET, o derivada de VAPID_PRIVATE_KEY).
//   GET /api/pieza?estado → { dia, total, reveladas:[idx…], hoy, completo, cols, rows, w, h }
//   GET /api/pieza?t=<idx> → la imagen de esa pieza (solo si su día ya llegó)
//   GET /api/pieza?final   → la animación completa (solo cuando el póster ya está completo)
// No guarda nada de quien mira.
const { dec, maestra } = require("./_cripto");
const { dia, TOTAL } = require("./_campana");
let P = null;
try { P = require("./_piezas.json"); } catch (e) { /* aún no se empacan las piezas */ }

module.exports = (req, res) => {
  const secret = maestra();
  if (!secret || !P) return res.status(503).json({ off: true });
  const q = req.query || {};
  const n = Math.min(dia(), TOTAL);              // piezas ya reveladas hoy
  const reveladas = P.order.slice(0, Math.max(0, n));
  try {
    if ("estado" in q) {
      res.setHeader("Cache-Control", "public, s-maxage=60, stale-while-revalidate=120");
      return res.status(200).json({ dia: dia(), total: TOTAL, reveladas, hoy: n >= 1 ? P.order[n - 1] : null, completo: n >= TOTAL, cols: P.cols, rows: P.rows, w: P.w, h: P.h });
    }
    if ("final" in q) {
      if (n < TOTAL) return res.status(403).json({ error: "todavía no" });
      res.setHeader("Cache-Control", "public, max-age=3600");
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      return res.status(200).send(dec(secret, "final", P.final));
    }
    const t = /^\d{1,2}$/.test(String(q.t)) ? parseInt(q.t, 10) : -1;
    if (t < 0 || t >= P.tiles.length || !reveladas.includes(t)) return res.status(403).json({ error: "todavía no" });
    res.setHeader("Cache-Control", "public, max-age=31536000, immutable"); // una pieza revelada ya no cambia
    res.setHeader("Content-Type", "image/jpeg");
    return res.status(200).send(dec(secret, "pieza:" + t, P.tiles[t]));
  } catch (e) {
    return res.status(503).json({ off: true });
  }
};
