// Genera los pósters PNG de la campaña de la Temporada Azul.
// Uso (desde campana-azul/video, donde están las dependencias):
//   node ../posters/generar.js
// Lee los retratos de /fotos y escribe los JPG en campana-azul/posters/.
const path = require("path");
const { chromium } = require("playwright");

const ROOT = path.resolve(__dirname, "..", "..");
const OUT = __dirname;
const FONTS = path.resolve(__dirname, "..", "video", "node_modules", "@fontsource");
const fs = require("fs");
const foto = (id) => "file://" + path.join(ROOT, "fotos", id + ".jpg");
const tieneFoto = (id) => fs.existsSync(path.join(ROOT, "fotos", id + ".jpg"));
// Igual que ph() en index.html: si no hay retrato, silueta con la inicial.
const retrato = (p) => tieneFoto(p.id) ? `<img src="${foto(p.id)}">` :
  `<svg viewBox="0 0 108 135" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
   <rect width="108" height="135" fill="${p.c}"/><rect width="108" height="135" fill="#1E2347" opacity=".28"/>
   <circle cx="54" cy="52" r="21" fill="#fff" opacity=".22"/><path d="M14 135c3-27 20-40 40-40s37 13 40 40z" fill="#fff" opacity=".22"/>
   <text x="54" y="61" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="26" fill="#fff">${p.n[0]}</text></svg>`;

// Hechos del sitio (index.html: ARR, EPS y perfiles).
const CAST = [
  { id: "nando", n: "Nando", c: "#2456C8", f: "2027-01-10", bio: "Cuento historias. Esta app me la instaló Beto, que conste." },
  { id: "beto", n: "Beto", c: "#FF2E93", f: "2027-01-13", bio: "El que te arma la fiesta. Y el outfit." },
  { id: "ana", n: "Ana", c: "#A066C8", f: "2027-01-17", bio: "Tengo novio. Vive en Canadá. Sí existe. (Pregúntale a Kevin.)" },
  { id: "kevin", n: "Kevin", c: "#1FB5A8", f: "2027-01-17", bio: "Novio de Ana. Vivo en Canadá, por eso nadie me ha visto." },
  { id: "rodrigo", n: "Rodrigo", c: "#7A1F3D", f: "2027-01-20", bio: "Si buscas drama, aquí no es. (Sí es.)" },
  { id: "karla", n: "Karla", c: "#F06A4F", f: "2027-01-24", bio: "Pregúntame lo que quieras. Igual no te contesto." },
  { id: "adrian", n: "Adrián", c: "#8FA98F", f: "2027-01-27", bio: "Voy a mi ritmo. Si eso no te espanta, platícame." },
  { id: "pako", n: "Pako", c: "#F2A93B", f: "2027-01-31", bio: "Vivo lejos, pero contesto rápido. Y sí, coqueteo en tres idiomas." },
  { id: "joaquin", n: "Joaquín", c: "#1E4D3B", f: "2027-02-03", bio: "5° de prepa. Fut los sábados. Si me das like, te doy el mío." },
  { id: "pepe", n: "Pepe", c: "#C0272D", f: "2027-02-07", bio: "No soy de muchas palabras. Pero las que digo, van en serio." },
];
const EPS = [
  [1, "2027-02-14", "¿Quién eres tú?"], [2, "2027-02-17", "A quién le importa"], [3, "2027-02-21", "Tú de qué vas"],
  [4, "2027-02-24", "Grita"], [5, "2027-02-28", "Hasta que llegaste tú"], [6, "2027-03-03", "Una confusión"],
  [7, "2027-03-07", "Amor a colores"], [8, "2027-03-10", "Mío"], [9, "2027-03-14", "Escondidos"],
  [10, "2027-03-17", "Se te olvidó"], [11, "2027-03-21", "No me hables del ayer"], [12, "2027-03-24", "Invisible"],
  [13, "2027-03-28", "Como si fuera la primera vez"], [14, "2027-03-31", "Tatuado en mi piel"], [15, "2027-04-04", "Soy Azul"],
];

const URL_SITIO = "joinder-fans.vercel.app";
const QR = require(path.resolve(__dirname, "..", "video", "node_modules", "qrcode"));
const DIAS = ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"];
const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const fecha = (iso) => { const d = new Date(iso + "T12:00:00"); return `${DIAS[d.getDay()]} ${d.getDate()} de ${MESES[d.getMonth()]}`; };

const ARQ = `<svg viewBox="0 0 60 40" style="position:absolute;left:-.02em;top:-.2em;width:.7em;height:.47em"><defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#FF4D6D"/><stop offset=".25" stop-color="#FFB020"/><stop offset=".5" stop-color="#3DDC84"/><stop offset=".75" stop-color="#2EA8F1"/><stop offset="1" stop-color="#A64DFF"/></linearGradient></defs><path d="M5 21C18 4 44 2 55 35" fill="none" stroke="url(#g)" stroke-width="8.5" stroke-linecap="round"/></svg>`;
const LOGO = (px) => `<span class="wm" style="font-size:${px}px">Joinde<span style="position:relative;display:inline-block">r${ARQ}</span></span>`;
const FIRMA = `<div class="firma"><i class="rb"></i>Al final del arcoíris · Temporada Azul</div>`;

const BASE = (w, h, body, extra = "") => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Nunito;font-weight:800;src:url(file://${FONTS}/nunito/files/nunito-latin-800-normal.woff2)}
@font-face{font-family:Nunito;font-weight:900;src:url(file://${FONTS}/nunito/files/nunito-latin-900-normal.woff2)}
@font-face{font-family:Poppins;font-weight:600;src:url(file://${FONTS}/poppins/files/poppins-latin-600-normal.woff2)}
@font-face{font-family:Poppins;font-weight:700;src:url(file://${FONTS}/poppins/files/poppins-latin-700-normal.woff2)}
*{box-sizing:border-box;margin:0}
body{width:${w}px;height:${h}px;overflow:hidden;color:#fff;font-family:Nunito;font-weight:800;
 background:radial-gradient(120% 80% at 50% 0%,#323970 0%,#1E2347 45%,#151933 100%)}
.wm{font-family:Poppins;font-weight:600;letter-spacing:-.02em;line-height:1}
.rb{display:block;height:8px;width:120px;border-radius:8px;background:linear-gradient(90deg,#FF4D7A,#FF8A1F,#FFC81E,#2BCB6E,#1EA2FF,#8B5CFF)}
.firma{display:flex;align-items:center;gap:18px;font-size:30px;color:#B9BEDF;letter-spacing:.01em}
.firma .rb{width:70px;height:6px}
.card{position:relative;border-radius:28px;border:8px solid var(--c);overflow:hidden;background:#272D5A;
 box-shadow:inset 0 0 0 3px rgba(255,255,255,.18),0 24px 50px rgba(0,0,0,.45)}
.card img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.card .cap{position:absolute;left:0;right:0;bottom:0;padding:50px 18px 14px;background:linear-gradient(transparent,rgba(10,12,32,.88));font-weight:900}
h1,.big{font-family:Poppins;font-weight:700;letter-spacing:-.03em;line-height:.98}
${extra}</style></head><body>${body}</body></html>`;

function mosaico(cols, w, gap) {
  return `<div style="display:grid;grid-template-columns:repeat(${cols},${w}px);gap:${gap}px;justify-content:center">` +
    CAST.map((p, i) => `<div class="card" style="--c:${p.c};width:${w}px;aspect-ratio:4/5;transform:rotate(${[-3, 2, -1.5, 3, -2.5, 1.5, -2, 2.5, -1, 3][i]}deg)">
      ${retrato(p)}<div class="cap" style="font-size:${Math.round(w / 6.2)}px">${p.n}</div></div>`).join("") + `</div>`;
}

const posters = [];

// F0) Fase 0 de expectativa (12–22 dic): notificaciones misteriosas y cómo instalar Joinder.
const ICONO = "file://" + path.join(ROOT, "icon-192.png");
const notif = (t, m, hace, px = 1) => `<div style="display:flex;gap:${22 * px}px;align-items:center;background:rgba(255,255,255,.13);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.14);border-radius:${34 * px}px;padding:${24 * px}px ${28 * px}px;text-align:left">
  <img src="${ICONO}" style="width:${78 * px}px;height:${78 * px}px;border-radius:${18 * px}px;flex:none">
  <div style="flex:1;line-height:1.25"><div style="display:flex;justify-content:space-between;font-size:${26 * px}px;color:#B9BEDF"><span>JOINDER</span><span>${hace}</span></div>
  <div style="font-size:${34 * px}px;font-weight:900;margin-top:4px">${t}</div><div style="font-size:${30 * px}px;color:#E3E6FA">${m}</div></div></div>`;
const NOTIS = [
  ["Alguien te dio like 💙", "Todavía no sabes quién es.", "ahora"],
  ["10 perfiles nuevos cerca de ti", "Se desbloquean desde el 10 de enero 🔒", "hace 2 min"],
  ["Tienes un match pendiente", "¿Quién eres tú?", "hace 5 min"],
];
posters.push(["fase0-notificaciones-historia.jpg", 1080, 1920, BASE(1080, 1920, `
<div style="text-align:center;padding-top:190px"><div style="font-size:40px;color:#B9BEDF">Al final del arcoíris</div>
<div class="big" style="font-size:230px;letter-spacing:-.04em;margin-top:6px">14:02</div></div>
<div style="display:flex;flex-direction:column;gap:28px;padding:150px 50px 0">${NOTIS.map((n) => notif(...n, 1.12)).join("")}</div>
<div style="position:absolute;left:0;right:0;bottom:170px;text-align:center">
  <div class="big" style="font-size:80px">Algo llega a Joinder.</div>
  <div style="display:inline-block;margin-top:34px;background:#fff;color:#1E2347;border-radius:99px;padding:18px 40px;font-size:40px;font-weight:900">Descárgala: ${URL_SITIO}</div>
</div>`)]);
posters.push(["fase0-notificaciones-feed.jpg", 1080, 1350, BASE(1080, 1350, `
<div style="padding:70px 70px 0;display:flex;justify-content:space-between;align-items:center">${LOGO(64)}<span style="font-size:30px;color:#B9BEDF">@joinderapp</span></div>
<div style="display:flex;flex-direction:column;gap:20px;padding:70px 70px 0">${NOTIS.map((n) => notif(...n, 0.92)).join("")}</div>
<div style="padding:70px 70px 0"><div class="big" style="font-size:96px">Algo llega<br>a Joinder.</div>
<div style="font-size:36px;color:#B9BEDF;margin-top:22px">Descárgala gratis: <b style="color:#fff">${URL_SITIO}</b></div></div>
<div style="position:absolute;left:70px;bottom:60px">${FIRMA}</div>`)]);

const PASOS = (px) => `<div style="display:grid;grid-template-columns:1fr 1fr;gap:${24 * px}px;text-align:left">
 ${[["iPhone", "Ábrela en <b>Safari</b>", "Toca <b>Compartir</b> ⬆️", "<b>Agregar a inicio</b>"],
    ["Android", "Ábrela en <b>Chrome</b>", "Toca el menú <b>⋮</b>", "<b>Instalar app</b>"]].map(([so, ...ps]) =>
  `<div style="background:#272D5A;border-radius:${28 * px}px;padding:${28 * px}px">
   <div style="font-family:Poppins;font-weight:700;font-size:${42 * px}px;margin-bottom:${14 * px}px">${so}</div>
   ${ps.map((t, i) => `<div style="display:flex;gap:${14 * px}px;align-items:center;font-size:${30 * px}px;margin-top:${12 * px}px;line-height:1.2">
     <span style="flex:none;width:${44 * px}px;height:${44 * px}px;border-radius:50%;background:#5B8CFF;display:grid;place-items:center;font-weight:900">${i + 1}</span><span>${t}</span></div>`).join("")}
  </div>`).join("")}</div>`;
const qrSvg = (px) => `<div style="background:#fff;border-radius:${30 * px}px;padding:${26 * px}px;width:${300 * px}px;height:${300 * px}px">${qrCache}</div>`;
let qrCache = "";
posters.push(["instala-joinder-historia.jpg", 1080, 1920, () => BASE(1080, 1920, `
<div style="padding:160px 80px 0;text-align:center">${LOGO(92)}</div>
<div class="big" style="font-size:112px;text-align:center;margin-top:70px">Descarga<br>Joinder</div>
<div style="font-size:40px;color:#B9BEDF;text-align:center;margin-top:26px">Gratis. No te pide datos.<br>Lo tuyo se queda en tu celular.</div>
<div style="display:flex;justify-content:center;margin-top:60px">${qrSvg(1.1)}</div>
<div style="text-align:center;font-size:40px;font-weight:900;margin-top:30px">${URL_SITIO}</div>
<div style="padding:60px 60px 0">${PASOS(1)}</div>
<div style="position:absolute;left:0;right:0;bottom:110px;display:flex;justify-content:center">${FIRMA}</div>`)]);
posters.push(["instala-joinder-feed.jpg", 1080, 1350, () => BASE(1080, 1350, `
<div style="padding:70px 70px 0;display:flex;justify-content:space-between;align-items:center">${LOGO(64)}<span style="font-size:30px;color:#B9BEDF">@joinderapp</span></div>
<div style="display:flex;gap:50px;align-items:center;padding:60px 70px 0">
 <div style="flex:1"><div class="big" style="font-size:100px">Descarga<br>Joinder</div>
 <div style="font-size:34px;color:#B9BEDF;margin-top:20px;line-height:1.3">Gratis. No te pide datos.<br><b style="color:#fff">${URL_SITIO}</b></div></div>
 ${qrSvg(0.95)}</div>
<div style="padding:60px 70px 0">${PASOS(0.92)}</div>
<div style="margin:30px 70px 0;background:linear-gradient(135deg,#1F4D3A,#272D5A);border-radius:26px;padding:24px 28px;font-size:30px;line-height:1.35">
 <b style="font-weight:900">Adentro te espera:</b> el quiz «¿Quién es tu match?», café gratis con Jano en la Sede y tu flor en la Villa Arcoíris.</div>
<div style="position:absolute;left:70px;bottom:60px">${FIRMA}</div>`)]);

// 0) Teaser sin caras (antes de las llegadas): 10 perfiles con candado y su fecha
const corta = (iso) => { const d = new Date(iso + "T12:00:00"); return `${d.getDate()} ${MESES[d.getMonth()].slice(0, 3)}`; };
const candado = (p, w) => `<div class="card" style="--c:#3A4280;width:${w}px;aspect-ratio:4/5;background:#272D5A">
  <div style="position:absolute;inset:0 0 28% 0;display:grid;place-items:center;font-size:${w * 0.3}px">🔒</div>
  <div style="position:absolute;left:0;right:0;bottom:${w * 0.09}px;text-align:center;font-weight:900;font-size:${Math.round(w / 6)}px;white-space:nowrap">${corta(p.f)}</div></div>`;
const muro = (cols, w, gap) => `<div style="display:grid;grid-template-columns:repeat(${cols},${w}px);gap:${gap}px;justify-content:center">${CAST.map((p) => candado(p, w)).join("")}</div>`;
posters.push(["teaser-feed.jpg", 1080, 1350, BASE(1080, 1350, `
<div style="padding:70px 70px 0;display:flex;justify-content:space-between;align-items:center">${LOGO(64)}<span style="font-size:30px;color:#B9BEDF">@joinderapp</span></div>
<div class="big" style="font-size:112px;padding:56px 70px 0">¿Quién<br>eres tú?</div>
<div style="font-size:38px;color:#B9BEDF;padding:22px 70px 0;line-height:1.3">10 perfiles nuevos llegan a Joinder,<br>uno por uno, desde el 10 de enero.</div>
<div style="margin-top:50px">${muro(5, 172, 22)}</div>
<div style="position:absolute;left:70px;right:70px;bottom:60px;display:flex;justify-content:space-between;align-items:center">${FIRMA}<span style="font-size:30px;color:#fff">Estreno · 14 feb</span></div>`)]);
posters.push(["teaser-historia.jpg", 1080, 1920, BASE(1080, 1920, `
<div style="padding:170px 80px 0;text-align:center">${LOGO(92)}</div>
<div class="big" style="font-size:132px;text-align:center;margin-top:90px">¿Quién<br>eres tú?</div>
<div style="font-size:46px;color:#B9BEDF;text-align:center;margin-top:40px;line-height:1.3">10 perfiles nuevos llegan<br>a Joinder desde el 10 de enero</div>
<div style="margin-top:90px">${muro(5, 180, 22)}</div>
<div style="text-align:center;margin-top:100px"><div class="big" style="font-size:84px">Estreno · 14 de febrero</div>
<div style="font-size:40px;color:#B9BEDF;margin-top:20px">Síguelos en @joinderapp</div></div>
<div style="position:absolute;left:0;right:0;bottom:140px;display:flex;justify-content:center">${FIRMA}</div>`)]);

// 1) Póster principal 1080×1350
posters.push(["estreno-feed.jpg", 1080, 1350, BASE(1080, 1350, `
<div style="padding:70px 70px 0;display:flex;justify-content:space-between;align-items:center">${LOGO(64)}<span style="font-size:30px;color:#B9BEDF">Cap. 1 · ¿Quién eres tú?</span></div>
<div style="margin-top:70px">${mosaico(5, 172, 22)}</div>
<div style="padding:90px 70px 0">
  <div class="big" style="font-size:124px">Hay match<br>en <span style="color:#5B8CFF">Azul</span>.</div>
  <div style="display:flex;align-items:center;gap:26px;margin-top:30px">
    <div class="big" style="font-size:62px;background:#fff;color:#1E2347;border-radius:22px;padding:10px 26px 14px">14 de febrero</div>
    <div style="font-size:30px;color:#B9BEDF;line-height:1.25">Domingo de estreno<br>y Día del Amor 💘</div>
  </div>
</div>
<div style="position:absolute;left:70px;bottom:60px">${FIRMA}</div>`)]);

// 2) Historia 1080×1920
posters.push(["estreno-historia.jpg", 1080, 1920, BASE(1080, 1920, `
<div style="padding:170px 80px 0;text-align:center">${LOGO(92)}</div>
<div class="big" style="font-size:132px;text-align:center;margin-top:90px">¿Quién<br>eres tú?</div>
<div style="margin-top:100px">${mosaico(5, 180, 22)}</div>
<div style="text-align:center;margin-top:110px">
  <div style="font-size:48px;color:#B9BEDF">Hay match en <span style="color:#5B8CFF">Azul</span></div>
  <div class="big" style="font-size:104px;margin-top:14px">14 de febrero</div>
  <div style="font-size:34px;color:#B9BEDF;margin-top:18px">Domingo de estreno y Día del Amor 💘</div>
</div>
<div style="position:absolute;left:0;right:0;bottom:140px;display:flex;justify-content:center">${FIRMA}</div>`)]);

// 3) Tarjetas de llegada 1080×1350
for (const p of CAST) {
  posters.push([`llega-${p.id}.jpg`, 1080, 1350, BASE(1080, 1350, `
<div style="padding:64px 70px 0;display:flex;justify-content:space-between;align-items:center">${LOGO(58)}
  <span style="font-size:28px;background:${p.c};color:#fff;border-radius:40px;padding:10px 24px;text-shadow:0 1px 3px rgba(0,0,0,.4)">Nuevo perfil</span></div>
<div style="display:flex;gap:50px;padding:56px 70px 0;align-items:flex-end">
  <div class="card" style="--c:${p.c};width:520px;aspect-ratio:4/5;flex:none">${retrato(p)}</div>
  <div style="padding-bottom:10px">
    <div style="font-size:34px;color:#B9BEDF;line-height:1.2">acaba de<br>unirse a Joinder</div>
    <div class="big" style="font-size:${p.n.length > 6 ? 88 : 118}px;margin-top:18px;color:#fff">${p.n}</div>
    <i class="rb" style="margin-top:28px;background:${p.c};width:110px"></i>
  </div>
</div>
<div style="padding:52px 70px 0;font-size:46px;line-height:1.25;font-weight:900">«${p.bio}»</div>
<div style="margin:44px 70px 0;display:flex;align-items:center;gap:20px;background:#272D5A;border-radius:22px;padding:20px 26px;font-size:32px">
  <span style="width:18px;height:18px;border-radius:50%;background:${p.c};box-shadow:0 0 0 4px rgba(255,255,255,.2);flex:none"></span>
  <span>Llega a Joinder el <b style="font-weight:900">${fecha(p.f)}</b></span></div>
<div style="position:absolute;left:70px;right:70px;bottom:60px;display:flex;justify-content:space-between;align-items:center">
  ${FIRMA}<span style="font-size:30px;color:#fff">Estreno · 14 feb</span></div>`)]);
}

// 4) Calendario de capítulos 1080×1350
posters.push(["calendario-capitulos.jpg", 1080, 1350, BASE(1080, 1350, `
<div style="padding:64px 70px 0;display:flex;justify-content:space-between;align-items:center">${LOGO(58)}<span style="font-size:28px;color:#B9BEDF">domingos y miércoles</span></div>
<div class="big" style="font-size:84px;padding:40px 70px 0">15 capítulos de Azul</div>
<div style="display:grid;grid-template-columns:1fr 1fr;column-gap:40px;row-gap:16px;padding:48px 70px 0">
${EPS.map(([n, f, t]) => `<div style="display:flex;gap:18px;align-items:center;background:${n === 1 ? "#fff" : "#272D5A"};color:${n === 1 ? "#1E2347" : "#fff"};border-radius:18px;padding:17px 18px;${n === 15 ? "grid-column:1/3;justify-content:center" : ""}">
  <b style="font-family:Poppins;font-weight:700;font-size:34px;width:52px;text-align:center;color:${n === 1 ? "#2456C8" : "#5B8CFF"}">${n}</b>
  <span style="line-height:1.15"><span style="display:block;font-size:20px;opacity:.75">${fecha(f)}</span><span style="font-size:26px;font-weight:900">${t}</span></span></div>`).join("")}
</div>
<div style="position:absolute;left:70px;bottom:60px">${FIRMA}</div>`)]);

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ deviceScaleFactor: 1 });
  qrCache = (await QR.toString("https://" + URL_SITIO, { type: "svg", margin: 0, color: { dark: "#1E2347", light: "#ffffff" } }))
    .replace("<svg ", '<svg style="width:100%;height:100%;display:block" ');
  const solo = process.argv[2];
  for (const [file, w, h, h0] of posters) {
    if (solo && !file.startsWith(solo)) continue;
    const html = typeof h0 === "function" ? h0() : h0;
    await page.setViewportSize({ width: w, height: h });
    const tmp = path.join(require("os").tmpdir(), "joinder-poster.html");
    require("fs").writeFileSync(tmp, html);
    await page.goto("file://" + tmp, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(OUT, file), type: "jpeg", quality: 92 });
    console.log("✓", file);
  }
  await browser.close();
})();
