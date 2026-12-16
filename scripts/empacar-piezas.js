// Cifra las piezas del póster (y la animación final) para poder guardarlas en un repo público.
// Uso:  PIEZAS_SECRET=<llave> (o VAPID_PRIVATE_KEY=<llave>) node scripts/empacar-piezas.js <carpeta-con-t00.jpg…t53.jpg+orden.json> <animacion.html>
// Resultado: api/_piezas.json (solo texto cifrado). La llave NO se guarda aquí: vive en Vercel (PIEZAS_SECRET).
// Cada pieza tiene su propia llave derivada (HMAC): api/pieza.js solo descifra las piezas cuyo día ya llegó.
const fs = require("fs"), path = require("path"), { enc, maestra } = require("../api/_cripto");

const [dir, finale] = process.argv.slice(2);
const secret = maestra();
if (!dir || !finale || !secret) { console.error("Faltan argumentos o la llave (PIEZAS_SECRET o VAPID_PRIVATE_KEY)"); process.exit(1); }
const meta = JSON.parse(fs.readFileSync(path.join(dir, "orden.json"), "utf8"));
const n = meta.cols * meta.rows;
const tiles = [];
for (let k = 0; k < n; k++) tiles.push(enc(secret, "pieza:" + k, fs.readFileSync(path.join(dir, `t${String(k).padStart(2, "0")}.jpg`))));
const out = { cols: meta.cols, rows: meta.rows, w: meta.w, h: meta.h, order: meta.order, tiles, final: enc(secret, "final", fs.readFileSync(finale)) };
fs.writeFileSync(path.join(__dirname, "..", "api", "_piezas.json"), JSON.stringify(out));
console.log("Empacadas", n, "piezas + animación final →", Math.round(JSON.stringify(out).length / 1024), "KB");
