import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, continueRender, delayRender } from "remotion";
import { PERFILES } from "./perfiles.js";

// Marca Joinder: azul noche, verde agua y rosa de HOMOS, arcoíris del logo.
const BG = "#1E2347", BG2 = "#272D5A", INK = "#fff", MUTE = "#B9BEDF", TEAL = "#159A8C", PINK = "#D96C85", HEART = "#FF4D7A";
const RAINBOW = "linear-gradient(90deg,#FF4D7A,#FF8A1F,#FFC81E,#2BCB6E,#1EA2FF,#8B5CFF)";
const FONT = "Poppins, 'Noto Color Emoji', sans-serif";
const MES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

// Tiempos (30 fps): gancho 2.5 s · 3 pasos de 8.5 s · pregunta 4.5 s · tarjeta Joinder 4.5 s = 37 s
const H = 75, S = 255, Q = 135, J = 135;
export const DUR = H + 3 * S + Q + J;

const fontHandle = typeof window !== "undefined" ? delayRender("fuentes") : null;
if (typeof window !== "undefined") {
  Promise.all([600, 800].map((w) => new FontFace("Poppins", `url(${staticFile(`fonts/poppins-latin-${w}-normal.woff2`)})`, { weight: String(w) }).load().then((f) => document.fonts.add(f))))
    .then(() => continueRender(fontHandle)).catch(() => continueRender(fontHandle));
}

const pop = (f, fps, delay = 0) => spring({ frame: f - delay, fps, config: { damping: 12, stiffness: 140, mass: 0.6 } });

// Logo de Joinder, el mismo SVG de la app.
const Logo = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 512 512">
    <rect width="512" height="512" rx="114" fill="#1E2347" />
    <defs>
      <linearGradient id="rbR" gradientUnits="userSpaceOnUse" x1="215" y1="100" x2="395" y2="395"><stop offset="0" stopColor="#FF4D7A" /><stop offset=".22" stopColor="#FF8A1F" /><stop offset=".4" stopColor="#FFC81E" /><stop offset=".58" stopColor="#2BCB6E" /><stop offset=".76" stopColor="#1EA2FF" /><stop offset="1" stopColor="#8B5CFF" /></linearGradient>
      <linearGradient id="rbL" gradientUnits="userSpaceOnUse" x1="95" y1="110" x2="215" y2="395"><stop offset="0" stopColor="#FF4D7A" /><stop offset=".25" stopColor="#FF8A1F" /><stop offset=".45" stopColor="#FFC81E" /><stop offset=".7" stopColor="#2BCB6E" /><stop offset="1" stopColor="#1EA2FF" /></linearGradient>
      <clipPath id="cx"><circle cx="256" cy="313.6" r="36" /></clipPath><clipPath id="ct"><circle cx="256" cy="123.5" r="36" /></clipPath>
    </defs>
    <g fill="none" strokeWidth="25" strokeLinejoin="round">
      <path d="M198 386L281.9 281.2A107.5 107.5 0 1 0 114.1 281.2Z" stroke="url(#rbL)" />
      <path d="M314 386L397.9 281.2A107.5 107.5 0 1 0 230.1 281.2Z" stroke="url(#rbR)" />
      <g clipPath="url(#ct)"><path d="M314 386L397.9 281.2A107.5 107.5 0 1 0 230.1 281.2Z" stroke="#1E2347" strokeWidth="40" /><path d="M314 386L397.9 281.2A107.5 107.5 0 1 0 230.1 281.2Z" stroke="url(#rbR)" /></g>
      <g clipPath="url(#cx)"><path d="M198 386L281.9 281.2A107.5 107.5 0 1 0 114.1 281.2Z" stroke="#1E2347" strokeWidth="40" /><path d="M198 386L281.9 281.2A107.5 107.5 0 1 0 114.1 281.2Z" stroke="url(#rbL)" /></g>
    </g>
  </svg>
);

// «Joinder» con el arquito arcoíris sobre la r, como en la app.
const Marca = ({ size }) => (
  <span style={{ fontFamily: FONT, fontWeight: 600, fontSize: size, lineHeight: 1, letterSpacing: "-.02em", color: INK }}>
    Joinde<span style={{ position: "relative", display: "inline-block" }}>r
      <svg viewBox="0 0 60 40" style={{ position: "absolute", left: "-.02em", top: "-.08em", width: ".7em", height: ".47em" }}>
        <defs><linearGradient id="arc" x1="0" x2="1"><stop offset="0" stopColor="#FF4D6D" /><stop offset=".25" stopColor="#FFB020" /><stop offset=".5" stopColor="#3DDC84" /><stop offset=".75" stopColor="#2EA8F1" /><stop offset="1" stopColor="#A64DFF" /></linearGradient></defs>
        <path d="M5 21C18 4 44 2 55 35" fill="none" stroke="url(#arc)" strokeWidth="8.5" strokeLinecap="round" />
      </svg>
    </span>
  </span>
);

const Fondo = ({ color }) => {
  const f = useCurrentFrame();
  const a = (f / 90) % (Math.PI * 2);
  return (
    <AbsoluteFill style={{ background: BG, overflow: "hidden" }}>
      <div style={{ position: "absolute", width: 1100, height: 1100, borderRadius: "50%", left: -380 + Math.sin(a) * 60, top: -300 + Math.cos(a) * 50, background: `radial-gradient(circle, ${color || TEAL}66, transparent 65%)` }} />
      <div style={{ position: "absolute", width: 1000, height: 1000, borderRadius: "50%", right: -420 + Math.cos(a) * 60, bottom: -260 + Math.sin(a) * 60, background: `radial-gradient(circle, ${PINK}55, transparent 65%)` }} />
    </AbsoluteFill>
  );
};

const Progreso = () => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", top: 70, left: 80, right: 80, height: 14, borderRadius: 7, background: "#ffffff22", overflow: "hidden" }}>
      <div style={{ width: `${(f / DUR) * 100}%`, height: "100%", background: RAINBOW }} />
    </div>
  );
};

const Palabras = ({ texto, size, delay = 0, color = INK }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  return (
    <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: size, lineHeight: 1.08, color, textAlign: "center", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: `0 ${size * 0.25}px`, textShadow: "0 6px 24px #0008" }}>
      {texto.split(" ").map((w, i) => {
        const p = pop(f, fps, delay + i * 2.5);
        return <span key={i} style={{ display: "inline-block", opacity: Math.min(1, p * 1.4), transform: `translateY(${(1 - p) * 60}px) scale(${0.7 + 0.3 * p})` }}>{w}</span>;
      })}
    </div>
  );
};

// Tarjeta de perfil de Joinder: foto, nombre, edad, distancia y el corazón que se llena (le das like).
const Perfil = ({ id, w = 500, delay = 0, rot = -3, publica, like = 60 }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const p = PERFILES[id] || { n: id, c: TEAL };
  const e = pop(f, fps, delay), lk = pop(f, fps, delay + like);
  const zoom = interpolate(f, [0, S], [1.04, 1.14]);
  const proximo = p.llega && (!publica || publica < p.llega);
  const [, m, d] = (p.llega || "--").split("-");
  return (
    <div style={{ position: "relative", width: w, height: w * 1.25, borderRadius: 44, overflow: "hidden", border: `9px solid ${p.c}`, boxShadow: `0 30px 80px #000a, inset 0 0 0 3px #fff3`, transform: `translateX(${(1 - e) * 700}px) rotate(${rot * e}deg)`, background: BG2 }}>
      <Img src={staticFile(`fotos/${id}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${zoom})` }} />
      <div style={{ position: "absolute", top: 18, left: 18, display: "flex", alignItems: "center", gap: 8, padding: "6px 14px 6px 8px", borderRadius: 30, background: "#1E2347dd" }}>
        <Logo size={40} /><Marca size={28} />
      </div>
      <div style={{ position: "absolute", top: 16, right: 16, width: 78, height: 78, borderRadius: "50%", background: "#fff", display: "grid", placeItems: "center", fontSize: 44, transform: `scale(${1 + 0.35 * Math.sin(Math.min(1, lk) * Math.PI)})`, boxShadow: "0 6px 20px #0006" }}>
        <span style={{ filter: lk > 0.5 ? "none" : "grayscale(1) opacity(.45)" }}>❤️</span>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: "70px 26px 22px", background: "linear-gradient(transparent, rgba(10,12,32,.9))", fontFamily: FONT, color: INK }}>
        <div style={{ fontWeight: 800, fontSize: 52, lineHeight: 1 }}>{p.n}{p.age ? <span style={{ fontWeight: 600, opacity: 0.85 }}>, {p.age}</span> : null}</div>
        <div style={{ fontWeight: 600, fontSize: 28, color: "#E3E6FA", marginTop: 6 }}>📍 {p.d}</div>
        {proximo ? <div style={{ display: "inline-block", marginTop: 12, padding: "6px 16px", borderRadius: 20, background: RAINBOW, fontWeight: 800, fontSize: 26 }}>Llega a Joinder el {+d} {MES[+m - 1]}</div> : null}
      </div>
    </div>
  );
};

const Gancho = ({ g }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const e = pop(f, fps, 0);
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "0 80px", gap: 50 }}>
      {g.gFoto ? <div style={{ transform: `scale(${e})` }}><Perfil id={g.gFoto} w={380} rot={0} publica={g.publica} like={999} /></div>
        : <div style={{ fontSize: 220, transform: `scale(${e}) rotate(${(1 - e) * -30}deg)` }}>{g.gEmoji}</div>}
      <Palabras texto={g.gancho} size={g.gancho.length > 45 ? 92 : 112} delay={2} />
    </AbsoluteFill>
  );
};

const Paso = ({ p, n, publica }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const a = pop(f, fps, 0), sub = pop(f, fps, 22);
  const salida = interpolate(f, [S - 8, S], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const color = PERFILES[p.foto]?.c || p.color;
  return (
    <AbsoluteFill style={{ opacity: salida }}>
      <Fondo color={color} />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 170 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 28, transform: `scale(${a})` }}>
          <div style={{ width: 140, height: 140, borderRadius: "50%", background: color, border: "6px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 800, fontSize: 90, color: "#fff", boxShadow: "0 12px 40px #0008" }}>{n}</div>
          <div style={{ fontSize: 120 }}>{p.emoji}</div>
        </div>
        <div style={{ marginTop: 34, padding: "0 70px" }}><Palabras texto={p.titulo} size={p.titulo.length > 26 ? 82 : 98} delay={6} /></div>
        <div style={{ marginTop: 40 }}><Perfil id={p.foto} w={500} delay={12} rot={n % 2 ? -3 : 3} publica={publica} /></div>
        <div style={{ marginTop: 36, padding: "18px 40px", maxWidth: 900, borderRadius: 30, background: "#000000aa", fontFamily: FONT, fontWeight: 600, fontSize: 52, lineHeight: 1.2, color: INK, textAlign: "center", opacity: sub, transform: `translateY(${(1 - sub) * 40}px)` }}>{p.sub}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Pregunta = ({ g }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const b = pop(f, fps, 24), s = pop(f, fps, 14);
  const bote = Math.abs(Math.sin(f / 7)) * 18;
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "0 80px", gap: 50 }}>
      <Palabras texto={g.cierre} size={g.cierre.length > 30 ? 96 : 124} />
      <div style={{ fontFamily: FONT, fontWeight: 600, fontSize: 56, color: INK, textAlign: "center", lineHeight: 1.25, opacity: s, transform: `translateY(${(1 - s) * 30}px)`, maxWidth: 900 }}>{g.cierreSub}</div>
      <div style={{ transform: `scale(${b}) translateY(${-bote}px)`, padding: "24px 46px", borderRadius: 60, background: "#ffffff22", border: "3px solid #fff6", fontFamily: FONT, fontWeight: 800, fontSize: 54, color: "#fff" }}>💬 Comenta</div>
    </AbsoluteFill>
  );
};

// Tarjeta final: el logo de Joinder y a qué entrar.
const TarjetaJoinder = ({ g }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const l = pop(f, fps, 0), t = pop(f, fps, 10), c = pop(f, fps, 22);
  const brillo = 0.5 + 0.5 * Math.sin(f / 6);
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "0 80px", gap: 40 }}>
      <div style={{ transform: `scale(${l}) rotate(${(1 - l) * -20}deg)`, filter: `drop-shadow(0 0 ${30 + 30 * brillo}px #FF4D7A88)` }}><Logo size={300} /></div>
      <div style={{ transform: `scale(${l})` }}><Marca size={120} /></div>
      <div style={{ opacity: t, transform: `translateY(${(1 - t) * 30}px)` }}><Palabras texto={g.cta} size={g.cta.length > 26 ? 76 : 88} delay={10} /></div>
      <div style={{ fontFamily: FONT, fontWeight: 600, fontSize: 50, color: MUTE, textAlign: "center", opacity: t }}>{g.ctaSub}</div>
      <div style={{ transform: `scale(${c})`, padding: "26px 54px", borderRadius: 60, background: RAINBOW, fontFamily: FONT, fontWeight: 800, fontSize: 58, color: "#fff", textShadow: "0 3px 10px #0007", boxShadow: "0 18px 50px #0009" }}>🔗 Link en bio</div>
    </AbsoluteFill>
  );
};

export const Video = ({ g }) => {
  const f = useCurrentFrame();
  const fin = f >= H + 3 * S + Q;
  return (
    <AbsoluteFill style={{ background: BG }}>
      <Sequence durationInFrames={H}><Fondo /><Gancho g={g} /></Sequence>
      {g.pasos.map((p, i) => (
        <Sequence key={i} from={H + i * S} durationInFrames={S}><Paso p={p} n={i + 1} publica={g.publica} /></Sequence>
      ))}
      <Sequence from={H + 3 * S} durationInFrames={Q}><Fondo color={PINK} /><Pregunta g={g} /></Sequence>
      <Sequence from={H + 3 * S + Q}><Fondo color="#8B5CFF" /><TarjetaJoinder g={g} /></Sequence>
      <Progreso />
      {!fin && (
        <div style={{ position: "absolute", bottom: 290, width: "100%", display: "flex", justifyContent: "center", alignItems: "center", gap: 14 }}>
          <Logo size={48} /><Marca size={36} />
          <span style={{ fontFamily: FONT, fontWeight: 600, fontSize: 28, color: MUTE, marginLeft: 8 }}>· Al final del arcoíris</span>
        </div>
      )}
    </AbsoluteFill>
  );
};
