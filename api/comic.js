// El cómic de Azul: da la llave de una entrega solo cuando ya llegó su fecha (19:20, hora de CDMX).
// Las páginas están cifradas en fotos/comic/<id>/PP.bin (el repo es público). La llave maestra está solo en Vercel (COMIC_SECRET).
//   GET /api/comic?c=<id> → { k: "<llave en hex>" } o 403 «todavía no». No guarda nada de quien mira.
const crypto = require("crypto");
// Prólogo y especiales: 5–8 ene. Capítulos: martes y viernes, dos días después de cada episodio.
const ABRE = { prologo: "2027-01-05", posada: "2027-01-06", navidad: "2027-01-07", dragon: "2027-01-08" };
["2027-02-16","2027-02-19","2027-02-23","2027-02-26","2027-03-02","2027-03-05","2027-03-09","2027-03-12","2027-03-16","2027-03-19","2027-03-23","2027-03-26","2027-03-30","2027-04-02","2027-04-06"]
  .forEach((d, i) => { ABRE["cap" + String(i + 1).padStart(2, "0")] = d; });
module.exports = (req, res) => {
  const S = process.env.COMIC_SECRET;
  if (!S) return res.status(503).json({ off: true });
  const id = String((req.query || {}).c || "");
  if (!Object.prototype.hasOwnProperty.call(ABRE, id)) return res.status(400).json({ error: "no válido" });
  if (Date.now() < new Date(ABRE[id] + "T19:20:00-06:00").getTime()) return res.status(403).json({ error: "todavía no", abre: ABRE[id] });
  res.setHeader("Cache-Control", "public, max-age=86400");
  return res.status(200).json({ k: crypto.createHmac("sha256", S).update("comic:" + id).digest("hex") });
};
