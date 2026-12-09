import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Logo, Marca } from "./Video.jsx";

// Teaser de expectativa de Joinder (21 s) y «sting» de marca (4 s).
// Frases: de la app y de la parrilla del bloque 1. Eslogan oficial (parrilla): «Únete. Conecta. Haz match.»
const BG = "#1E2347", INK = "#fff", MUTE = "#B9BEDF", HEART = "#FF4D7A";
const RAINBOW = "linear-gradient(90deg,#FF4D7A,#FF8A1F,#FFC81E,#2BCB6E,#1EA2FF,#8B5CFF)";
const FONT = "Poppins, 'Noto Color Emoji', sans-serif";
export const ESLOGAN = "Únete. Conecta. Haz match.";
const pop = (f, fps, d = 0, damping = 12) => spring({ frame: f - d, fps, config: { damping, stiffness: 140, mass: 0.6 } });
const LIKE = () => <Audio src={staticFile("sonido/joinder-like.wav")} volume={0.75} />;

const Brillo = ({ color = "#8B5CFF", fuerza = 1 }) => {
  const f = useCurrentFrame(); const a = f / 80;
  return (
    <AbsoluteFill style={{ background: "#0B0E22", overflow: "hidden" }}>
      <div style={{ position: "absolute", width: 1300, height: 1300, borderRadius: "50%", left: -300 + Math.sin(a) * 80, top: 200 + Math.cos(a) * 80, background: `radial-gradient(circle, ${color}${Math.round(60 * fuerza).toString(16).padStart(2, "0")}, transparent 65%)` }} />
    </AbsoluteFill>
  );
};

// 1) Latido: un corazón en la oscuridad.
const Latido = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const b = 1 + 0.12 * Math.max(0, Math.sin(f / 4)) * (f < 50 ? 1 : 0);
  const e = pop(f, fps, 2);
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <Brillo color="#FF4D7A" fuerza={0.6} />
      <div style={{ fontSize: 260, transform: `scale(${e * b})`, filter: "drop-shadow(0 0 60px #FF4D7A)" }}>❤️</div>
      <div style={{ position: "absolute", bottom: 640, fontFamily: FONT, fontWeight: 600, fontSize: 52, color: MUTE, opacity: interpolate(f, [18, 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>Alguien te dio like.</div>
      <Sequence from={4}><LIKE /></Sequence>
    </AbsoluteFill>
  );
};

// 2) Notificaciones: frases reales de los chats de Joinder, una tras otra.
const NOTIS = [
  ["💘", "Te dio like", "Alguien cerca de ti te dio like"],
  ["🌙", "3:07 a. m.", "¿Estás despierto?"],
  ["📰", "La J", "Hicimos match y eso ya es noticia."],
  ["🤫", "Nuevo match", "Lo que se dice en este chat, se queda en este chat."],
];
const Notis = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", gap: 34, padding: "0 70px" }}>
      <Brillo color="#1EA2FF" fuerza={0.7} />
      {NOTIS.map(([e, t, m], i) => {
        const d = i * 26, p = pop(f, fps, d, 14);
        return (
          <div key={i} style={{ width: "100%", display: "flex", gap: 26, alignItems: "center", padding: "28px 34px", borderRadius: 40, background: "#ffffffee", boxShadow: "0 20px 60px #0008", fontFamily: FONT, transform: `translateY(${(1 - p) * -140}px) scale(${0.85 + 0.15 * p})`, opacity: Math.min(1, p * 1.3) }}>
            <div style={{ width: 96, height: 96, borderRadius: 26, flex: "none", overflow: "hidden" }}><Logo size={96} /></div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontWeight: 800, fontSize: 40, color: BG }}>{e} {t} <span style={{ fontWeight: 600, fontSize: 30, color: "#7A80A8" }}>· ahora</span></div>
              <div style={{ fontWeight: 600, fontSize: 40, color: "#323970", lineHeight: 1.2 }}>{m}</div>
            </div>
            <Sequence from={d + 2}><LIKE /></Sequence>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// 3) Perfiles misteriosos: fotos borrosas, como los «Personaje misterioso» de la app.
const MISTERIO = ["nando", "beto", "rodrigo", "joaquin"];
const Misterio = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const t = pop(f, fps, 40);
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", gap: 60 }}>
      <Brillo color="#8B5CFF" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 400px)", gap: 34 }}>
        {MISTERIO.map((id, i) => {
          const p = pop(f, fps, i * 8);
          const blur = interpolate(f, [0, 110], [34, 22], { extrapolateRight: "clamp" });
          return (
            <div key={id} style={{ position: "relative", width: 400, height: 500, borderRadius: 34, overflow: "hidden", border: "6px solid #3A4280", transform: `scale(${p}) rotate(${(i % 2 ? 2 : -2) * p}deg)`, background: "#272D5A" }}>
              <Img src={staticFile(`fotos/${id}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", filter: `blur(${blur}px) brightness(.55)`, transform: "scale(1.2)" }} />
              <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", fontFamily: FONT, fontWeight: 800, fontSize: 170, color: "#ffffffd0" }}>?</div>
            </div>
          );
        })}
      </div>
      <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 76, color: INK, textAlign: "center", lineHeight: 1.1, padding: "0 70px", opacity: t, transform: `translateY(${(1 - t) * 40}px)` }}>Ya te están buscando.</div>
    </AbsoluteFill>
  );
};

// 4) El logo se arma con el sonido de marca, y el eslogan.
export const LogoSonoro = ({ conEslogan = true, extra }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const l = pop(f, fps, 0, 10), w = pop(f, fps, 16), s = pop(f, fps, 34), x = pop(f, fps, 56);
  const brillo = 0.5 + 0.5 * Math.sin(f / 6);
  // Barrido arcoíris: 6 franjas, una por nota del arpegio (65 ms ≈ 2 cuadros c/u).
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", gap: 46 }}>
      <Brillo color="#FF4D7A" fuerza={0.5 + 0.4 * l} />
      <div style={{ position: "absolute", top: 0, bottom: 0, left: 0, width: `${interpolate(f, [0, 14], [0, 100], { extrapolateRight: "clamp" })}%`, background: RAINBOW, opacity: interpolate(f, [8, 22], [0.35, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }} />
      <div style={{ transform: `scale(${l}) rotate(${(1 - l) * -25}deg)`, filter: `drop-shadow(0 0 ${40 + 40 * brillo}px #FF4D7A99)` }}><Logo size={360} /></div>
      <div style={{ transform: `scale(${w})` }}><Marca size={150} /></div>
      {conEslogan && <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 84, lineHeight: 1.1, color: INK, textAlign: "center", padding: "0 60px", textWrap: "balance", opacity: s, transform: `translateY(${(1 - s) * 40}px)` }}>{ESLOGAN}</div>}
      {extra && <div style={{ opacity: x, transform: `scale(${0.8 + 0.2 * x})` }}>{extra}</div>}
      <Audio src={staticFile("sonido/joinder-logo.wav")} />
    </AbsoluteFill>
  );
};

const Fecha = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
    <div style={{ padding: "18px 44px", borderRadius: 50, background: RAINBOW, fontFamily: FONT, fontWeight: 800, fontSize: 58, color: "#fff", textShadow: "0 3px 10px #0007" }}>10 · enero · 2027</div>
    <div style={{ fontFamily: FONT, fontWeight: 600, fontSize: 44, color: MUTE }}>Al final del arcoíris · Es ficción, solo +18</div>
  </div>
);

export const TEASER_DUR = 60 + 130 + 130 + 310;
export const Teaser = () => (
  <AbsoluteFill style={{ background: "#0B0E22" }}>
    <Sequence durationInFrames={60}><Latido /></Sequence>
    <Sequence from={60} durationInFrames={130}><Notis /></Sequence>
    <Sequence from={190} durationInFrames={130}><Misterio /></Sequence>
    <Sequence from={320}><LogoSonoro extra={<Fecha />} /></Sequence>
  </AbsoluteFill>
);

export const STING_DUR = 120;
export const Sting = () => <AbsoluteFill style={{ background: "#0B0E22" }}><LogoSonoro /></AbsoluteFill>;
