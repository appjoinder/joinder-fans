// Kit de marca de Joinder: teaser (21 s), sting (4 s), logo PNG y sonidos.
// Uso: node marca.mjs [teaser|sting|logo|stills]   (sin argumento: todo)
import { bundle } from "@remotion/bundler";
import { renderMedia, renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
import { cpSync, mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
const BROWSER = process.env.REMOTION_BROWSER || "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell";
mkdirSync("public/fonts", { recursive: true }); mkdirSync("public/sonido", { recursive: true }); mkdirSync("out/marca", { recursive: true });
cpSync("../../fotos", "public/fotos", { recursive: true });
for (const w of [600, 800]) cpSync(`node_modules/@fontsource/poppins/files/poppins-latin-${w}-normal.woff2`, `public/fonts/poppins-latin-${w}-normal.woff2`);
execFileSync("python3", ["sonido/joinder.py", "public/sonido"]);
const solo = process.argv[2];
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.js"), publicDir: path.resolve("public") });
const comp = (id) => selectComposition({ serveUrl, id, browserExecutable: BROWSER });
const o = (f) => path.resolve("out/marca", f);
if (solo === "stills") {
  const c = await comp("teaser");
  for (const fr of [30, 150, 290, 420, 560]) await renderStill({ composition: c, serveUrl, output: o(`teaser-${fr}.png`), frame: fr, browserExecutable: BROWSER });
} else {
  if (!solo || solo === "teaser") await renderMedia({ composition: await comp("teaser"), serveUrl, codec: "h264", outputLocation: o("joinder-teaser.mp4"), browserExecutable: BROWSER, crf: 18 });
  if (!solo || solo === "sting") await renderMedia({ composition: await comp("sting"), serveUrl, codec: "h264", outputLocation: o("joinder-sting.mp4"), browserExecutable: BROWSER, crf: 18 });
  if (!solo || solo === "logo") await renderStill({ composition: await comp("logo"), serveUrl, output: o("joinder-logo.png"), frame: 0, imageFormat: "png", browserExecutable: BROWSER });
  cpSync("public/sonido", "out/marca", { recursive: true });
}
console.log("ok");
