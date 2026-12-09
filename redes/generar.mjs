// Arma redes/calendario.json a partir de los datos de la campaña que ya viven en index.html
// (ARR, EPS, NOTAS, SONGS, SONG_OF y P). Así el calendario de redes nunca se desfasa de la app.
// Uso: node redes/generar.mjs
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import vm from "node:vm";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..");
const html = readFileSync(join(RAIZ, "index.html"), "utf8");

// Toma el literal `const NOMBRE=[...]` o `{...}` respetando corchetes y comillas.
function grab(nombre) {
  const i = html.indexOf(`const ${nombre}=`);
  if (i < 0) throw new Error(`No encontré ${nombre} en index.html`);
  let k = html.indexOf("=", i) + 1;
  const open = html[k], close = open === "[" ? "]" : "}";
  let depth = 0, str = null;
  for (let j = k; j < html.length; j++) {
    const ch = html[j];
    if (str) { if (ch === "\\") j++; else if (ch === str) str = null; continue; }
    if (ch === '"' || ch === "'" || ch === "`") { str = ch; continue; }
    if (ch === open) depth++;
    else if (ch === close && --depth === 0) return vm.runInNewContext("(" + html.slice(k, j + 1) + ")");
  }
  throw new Error(`${nombre} sin cerrar`);
}

const P = grab("P"), ARR = grab("ARR"), EPS = grab("EPS"), NOTAS = grab("NOTAS");
const SONGS = grab("SONGS"), SONG_OF = grab("SONG_OF");
const by = Object.fromEntries(P.map((p) => [p.id, p]));

const HORA = "19:00:00-06:00"; // 7 pm, hora del centro de México
const ESTRENO = "domingo 14 de febrero";
const TAGS = "#AlFinalDelArcoiris #Azul #Joinder #AFA";
const foto = (id) => (existsSync(join(RAIZ, "fotos", id + ".jpg")) ? [{ tipo: "imagen", ruta: `fotos/${id}.jpg` }] : []);
const posts = [];
const add = (p) => posts.push({ cuentas: ["instagram"], ...p, publicar: `${p.fecha}T${HORA}` });

// Estreno de canciones de AFA
for (const [titulo, desc, url, fecha] of SONGS) {
  if (!fecha) continue;
  add({
    id: `cancion-${fecha}`, fecha, tipo: "cancion",
    texto: `🎧 «${titulo}» ya salió. ${desc}\n\nEs parte del soundtrack de Azul: la música de «Al final del arcoíris» es de AFA. Escúchala en Spotify y YouTube (link en bio).\n\n${TAGS}`,
    media: [], media_pendiente: `Portada o video de «${titulo}»`,
  });
}

// Cada personaje llega a Joinder el día de su video de presentación
for (const [id, fecha] of Object.entries(ARR)) {
  const p = by[id];
  if (!p) continue;
  const song = SONGS[SONG_OF[id]]?.[0];
  add({
    id: `llega-${id}`, fecha, tipo: "presentacion", personaje: id,
    cuentas: ["instagram", "youtube"],
    titulo_youtube: `${p.n} llegó a Joinder · Al final del arcoíris`,
    texto: `💘 ${p.n} ya está en Joinder.\n\n«${p.bio}»\nBusca: ${p.busco.charAt(0).toLowerCase() + p.busco.slice(1)}.\n\n¿Le das like? Entra a Joinder (link en bio) y descubre si es tu match.${song ? `\n🎧 Su canción: «${song}», de AFA.` : ""}\n\nAzul se estrena el ${ESTRENO}.\n${TAGS}`,
    media: foto(id),
    media_pendiente: `Video de presentación de ${p.n} (vertical 9:16) para Reel y YouTube Short`,
  });
}

// La nota semanal de La J en HOMOS
for (const [fecha, titulo, cuerpo] of NOTAS) {
  const gancho = cuerpo.split(/(?<=[.!?])\s/)[0];
  add({
    id: `nota-${fecha}`, fecha, tipo: "nota", personaje: "laj",
    texto: `📰 HOMOS · La nota de La J\n«${titulo}»\n\n${gancho} …\n\nLa nota completa está en Joinder (link en bio).\n${TAGS} #HOMOS`,
    media: foto("laj"),
  });
}

// Día de cada capítulo: recordatorio, sin revelar el código
for (const [, num, fecha, titulo, emoji, premio] of EPS) {
  add({
    id: `cap-${num}`, fecha, tipo: "capitulo",
    texto: `${emoji} Hoy: Capítulo ${num} de Azul, «${titulo}».\n\nAl final del capítulo hay un código escondido. Escríbelo en Joinder y desbloquea: ${premio}.\n\n${TAGS}`,
    media: [], media_pendiente: `Clip o portada del Capítulo ${num}`,
  });
}

// Víspera del estreno
const ep1 = EPS.find((e) => e[1] === 1);
if (ep1) {
  const d = new Date(ep1[2] + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() - 1);
  const fecha = d.toISOString().slice(0, 10);
  add({
    id: `vispera-estreno`, fecha, tipo: "cuenta-regresiva",
    texto: `⏳ Mañana se estrena Azul.\n\nYa conociste a todos en Joinder. Mañana los ves en la serie. ¿Ya sabes quién es tu match? Haz el quiz en Joinder (link en bio).\n\n${TAGS}`,
    media: foto("nando"),
  });
}

// Si dos piezas caen el mismo día, la segunda sale dos horas después para no amontonar la cuenta.
posts.sort((a, b) => a.fecha.localeCompare(b.fecha) || a.id.localeCompare(b.id));
const porDia = {};
for (const p of posts) {
  const n = (porDia[p.fecha] = (porDia[p.fecha] || 0) + 1) - 1;
  if (n) p.publicar = `${p.fecha}T${String(19 + 2 * n).padStart(2, "0")}:00:00-06:00`;
}

const salida = join(RAIZ, "redes", "calendario.json");
writeFileSync(salida, JSON.stringify({ generado_desde: "index.html", zona: "America/Mexico_City", posts }, null, 2) + "\n");
console.log(`${posts.length} publicaciones → redes/calendario.json`);
