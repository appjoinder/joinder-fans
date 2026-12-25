// Campaña «Una sorpresa de AFA»: un aviso push al día, del 14 dic 2026 al 5 feb 2027 (54 días).
// Los textos no revelan nada de la sorpresa: solo invitan a abrir la app.
// Hora de México: UTC-6 todo el año (México ya no usa horario de verano).
const START = "2026-12-14";
const END = "2027-02-05";
const MS_DAY = 864e5;

const toDay = (iso) => Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10));
const TOTAL = (toDay(END) - toDay(START)) / MS_DAY + 1;

function mxDate(now = new Date()) {
  return new Date(now.getTime() - 6 * 36e5).toISOString().slice(0, 10);
}

// 1..TOTAL dentro de la campaña, 0 antes de empezar, TOTAL+1 cuando ya terminó.
function dia(now = new Date()) {
  const n = (toDay(mxDate(now)) - toDay(START)) / MS_DAY + 1;
  return n < 1 ? 0 : n > TOTAL ? TOTAL + 1 : n;
}

const CUERPOS = [
  "Hay una pieza nueva de la sorpresa. Métete a descubrirla.",
  "AFA te guarda una pieza más. ¿La abres?",
  "Una pieza más de la sorpresa te espera en Joinder.",
  "Ya se destapó otra pieza. Ven a verla.",
];

// 1 ene 2027: la app «detecta» la señal nueva del arco de la cuenta de Nando.
const SENAL = (toDay("2027-01-01") - toDay(START)) / MS_DAY + 1;

function mensaje(n) {
  if (n === SENAL) {
    return { title: "Joinder 📡", body: "Detectamos una señal nueva… y no es la de siempre. ¿Sentiste eso?", url: "./?senal" };
  }
  if (n === TOTAL) {
    return { title: "Hoy se completa la sorpresa de AFA 💙", body: "Entra a Joinder y descúbrela completa." };
  }
  return {
    title: "AFA te guarda una sorpresa 💙",
    body: `Día ${n} de ${TOTAL}: ${CUERPOS[n % CUERPOS.length]}`,
    url: "./?sorpresa",
  };
}

module.exports = { START, END, TOTAL, dia, mensaje, mxDate };
