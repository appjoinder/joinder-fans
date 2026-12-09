import { bundle } from "@remotion/bundler";
import { renderMedia, renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
import { cpSync, mkdirSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
// public/ se arma aquí: fotos del sitio y Poppins de @fontsource.
mkdirSync("public/fonts", { recursive: true });
cpSync("../../fotos", "public/fotos", { recursive: true });
for (const w of [600, 800]) cpSync(`node_modules/@fontsource/poppins/files/poppins-latin-${w}-normal.woff2`, `public/fonts/poppins-latin-${w}-normal.woff2`);
mkdirSync("out/stills", { recursive: true });
// Sonido de marca de Joinder (sintetizado, ver sonido/joinder.py).
mkdirSync("public/sonido", { recursive: true });
execFileSync("python3", ["sonido/joinder.py", "public/sonido"]);
const BROWSER = process.env.REMOTION_BROWSER || undefined; // vacío: Remotion baja su propio Chrome
const [mode, only] = process.argv.slice(2);
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.js"), publicDir: path.resolve("public") });
const { GUIONES } = await import("./src/guiones.js");
for (const g of GUIONES) {
  if (only && !g.id.startsWith(only)) continue;
  const id = "v" + g.id.replace(/[^a-z0-9]/gi, "");
  const composition = await selectComposition({ serveUrl, id, inputProps: { g }, browserExecutable: BROWSER });
  if (mode === "stills") {
    for (const fr of [40, 75 + 60, 75 + 255 + 120, 75 + 3 * 255 + 120])
      await renderStill({ composition, serveUrl, output: path.resolve(`out/stills/${g.id}-${fr}.png`), frame: fr, inputProps: { g }, browserExecutable: BROWSER });
  } else {
    await renderMedia({ composition, serveUrl, codec: "h264", outputLocation: path.resolve(`out/${g.id}.mp4`), inputProps: { g }, browserExecutable: BROWSER, crf: 20, concurrency: 4 });
  }
  console.log("ok", g.id);
}
