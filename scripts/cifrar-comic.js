// Cifra las páginas de los capítulos del cómic (el repo es público).
// Uso: COMIC_SECRET=... node scripts/cifrar-comic.js <carpeta-con-capNN/PP.jpg>
// Cada capítulo usa su propia llave: HMAC-SHA256(COMIC_SECRET, "comic:<carpeta>").
// Formato de cada .bin: iv(12) | cifrado+tag(16), AES-256-GCM (lo lee WebCrypto en el navegador).
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const S = process.env.COMIC_SECRET, src = process.argv[2];
if (!S || !src) { console.error("falta COMIC_SECRET o carpeta"); process.exit(1); }
for (const cap of fs.readdirSync(src).filter(d => /^(cap\d\d|prologo|posada|navidad|dragon)$/.test(d)).sort()) {
  const k = crypto.createHmac("sha256", S).update("comic:" + cap).digest();
  const out = path.join(__dirname, "..", "fotos", "comic", cap);
  fs.mkdirSync(out, { recursive: true });
  for (const f of fs.readdirSync(path.join(src, cap)).filter(f => f.endsWith(".jpg")).sort()) {
    const iv = crypto.randomBytes(12), c = crypto.createCipheriv("aes-256-gcm", k, iv);
    const ct = Buffer.concat([c.update(fs.readFileSync(path.join(src, cap, f))), c.final(), c.getAuthTag()]);
    fs.writeFileSync(path.join(out, f.replace(".jpg", ".bin")), Buffer.concat([iv, ct]));
  }
  console.log(cap);
}
