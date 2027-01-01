// El cómic de Azul: da la llave de un capítulo solo cuando ya llegó su fecha (19:20, hora de CDMX).
// Las páginas están cifradas en fotos/comic/capNN/PP.bin (el repo es público). La llave maestra está solo en Vercel (COMIC_SECRET).
//   GET /api/comic?c=NN → { k: "<llave en hex>" } o 403 «todavía no». No guarda nada de quien mira.
const crypto = require("crypto");
// Fechas de apertura: martes y viernes, dos días después de cada episodio.
const ABRE = ["2027-02-16","2027-02-19","2027-02-23","2027-02-26","2027-03-02","2027-03-05","2027-03-09","2027-03-12","2027-03-16","2027-03-19","2027-03-23","2027-03-26","2027-03-30","2027-04-02","2027-04-06"];
module.exports = (req, res) => {
  const S = process.env.COMIC_SECRET;
  if (!S) return res.status(503).json({ off: true });
  const n = parseInt(String((req.query || {}).c), 10);
  if (!(n >= 1 && n <= ABRE.length)) return res.status(400).json({ error: "capítulo no válido" });
  if (Date.now() < new Date(ABRE[n - 1] + "T19:20:00-06:00").getTime()) return res.status(403).json({ error: "todavía no", abre: ABRE[n - 1] });
  const cap = "cap" + String(n).padStart(2, "0");
  res.setHeader("Cache-Control", "public, max-age=86400");
  return res.status(200).json({ k: crypto.createHmac("sha256", S).update("comic:" + cap).digest("hex") });
};
