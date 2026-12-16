// AES-256-GCM con una llave por pieza: HMAC-SHA256(secreto, etiqueta). Formato: base64(iv12 | tag16 | cifrado).
const crypto = require("crypto");
const llave = (secret, etiqueta) => crypto.createHmac("sha256", secret).update(etiqueta).digest();

function enc(secret, etiqueta, buf) {
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv("aes-256-gcm", llave(secret, etiqueta), iv);
  const ct = Buffer.concat([c.update(buf), c.final()]);
  return Buffer.concat([iv, c.getAuthTag(), ct]).toString("base64");
}
function dec(secret, etiqueta, b64) {
  const b = Buffer.from(b64, "base64");
  const d = crypto.createDecipheriv("aes-256-gcm", llave(secret, etiqueta), b.subarray(0, 12));
  d.setAuthTag(b.subarray(12, 28));
  return Buffer.concat([d.update(b.subarray(28)), d.final()]);
}
// Llave maestra: PIEZAS_SECRET si existe; si no, se deriva de VAPID_PRIVATE_KEY (así no hace falta otra variable).
const maestra = () =>
  process.env.PIEZAS_SECRET ||
  (process.env.VAPID_PRIVATE_KEY ? crypto.createHmac("sha256", process.env.VAPID_PRIVATE_KEY).update("piezas-v1").digest("hex") : null);

module.exports = { enc, dec, maestra };
