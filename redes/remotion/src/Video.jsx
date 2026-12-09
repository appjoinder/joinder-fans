import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, continueRender, delayRender } from "remotion";

// Marca: azul noche de Joinder, verde agua y rosa de HOMOS, arcoíris.
const BG = "#1E2347", BG2 = "#272D5A", INK = "#fff", MUTE = "#B9BEDF", TEAL = "#159A8C", PINK = "#D96C85";
const RAINBOW = "linear-gradient(90deg,#E8433F,#F2A93B,#F5D547,#3CB371,#2E86DE,#8E5BD6)";
const FONT = "Poppins, 'Noto Color Emoji', sans-serif";

// Tiempos (30 fps): gancho 2.5 s · 3 pasos de 8.5 s · cierre 9 s = 37 s
const H = 75, S = 255, C = 270;
export const DUR = H + 3 * S + C;

const fontHandle = typeof window !== "undefined" ? delayRender("fuentes") : null;
if (typeof window !== "undefined") {
  Promise.all([600, 800].map((w) => new FontFace("Poppins", `url(${staticFile(`fonts/poppins-latin-${w}-normal.woff2`)})`, { weight: String(w) }).load().then((f) => document.fonts.add(f))))
    .then(() => continueRender(fontHandle)).catch(() => continueRender(fontHandle));
}

const pop = (f, fps, delay = 0) => spring({ frame: f - delay, fps, config: { damping: 12, stiffness: 140, mass: 0.6 } });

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

// Barra arcoíris arriba que avanza con el video: el ojo sabe cuánto falta.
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

const Foto = ({ id, color, w = 560, delay = 0, rot = -3 }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const p = pop(f, fps, delay);
  const zoom = interpolate(f, [0, S], [1.05, 1.18]);
  return (
    <div style={{ width: w, height: w * 1.25, borderRadius: 48, overflow: "hidden", border: `10px solid ${color}`, boxShadow: `0 30px 80px #000a, 0 0 0 4px #fff3`, transform: `translateX(${(1 - p) * 700}px) rotate(${rot * p}deg)`, background: BG2 }}>
      <Img src={staticFile(`fotos/${id}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${zoom})` }} />
    </div>
  );
};

const Gancho = ({ g }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const e = pop(f, fps, 0);
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "0 80px", gap: 50 }}>
      {g.gFoto ? <div style={{ transform: `scale(${e})` }}><Foto id={g.gFoto} color={TEAL} w={380} rot={0} /></div>
        : <div style={{ fontSize: 220, transform: `scale(${e}) rotate(${(1 - e) * -30}deg)` }}>{g.gEmoji}</div>}
      <Palabras texto={g.gancho} size={g.gancho.length > 45 ? 92 : 112} delay={2} />
    </AbsoluteFill>
  );
};

const Paso = ({ p, n }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const a = pop(f, fps, 0), sub = pop(f, fps, 22);
  const salida = interpolate(f, [S - 8, S], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ opacity: salida }}>
      <Fondo color={p.color} />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 190 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 28, transform: `scale(${a})` }}>
          <div style={{ width: 150, height: 150, borderRadius: "50%", background: p.color, border: "6px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 800, fontSize: 96, color: "#fff", boxShadow: "0 12px 40px #0008" }}>{n}</div>
          <div style={{ fontSize: 130 }}>{p.emoji}</div>
        </div>
        <div style={{ marginTop: 40, padding: "0 70px" }}><Palabras texto={p.titulo} size={p.titulo.length > 26 ? 84 : 100} delay={6} /></div>
        <div style={{ marginTop: 50 }}><Foto id={p.foto} color={p.color} w={470} delay={12} rot={n % 2 ? -3 : 3} /></div>
        <div style={{ marginTop: 44, padding: "18px 40px", maxWidth: 900, borderRadius: 30, background: "#000000aa", fontFamily: FONT, fontWeight: 600, fontSize: 54, lineHeight: 1.2, color: INK, textAlign: "center", opacity: sub, transform: `translateY(${(1 - sub) * 40}px)` }}>{p.sub}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Cierre = ({ g }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const b = pop(f, fps, 30), s = pop(f, fps, 18);
  const bote = Math.abs(Math.sin(f / 7)) * 18;
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "0 80px", gap: 56 }}>
      <Palabras texto={g.cierre} size={g.cierre.length > 30 ? 96 : 124} />
      <div style={{ fontFamily: FONT, fontWeight: 600, fontSize: 58, color: INK, textAlign: "center", lineHeight: 1.25, opacity: s, transform: `translateY(${(1 - s) * 30}px)`, maxWidth: 900 }}>{g.cierreSub}</div>
      <div style={{ transform: `scale(${b}) translateY(${-bote}px)`, display: "flex", alignItems: "center", gap: 22, padding: "26px 48px", borderRadius: 60, background: RAINBOW, fontFamily: FONT, fontWeight: 800, fontSize: 56, color: "#fff", textShadow: "0 3px 10px #0007", boxShadow: "0 18px 50px #0009" }}>💬 Comenta</div>
    </AbsoluteFill>
  );
};

export const Video = ({ g }) => (
  <AbsoluteFill style={{ background: BG }}>
    <Sequence durationInFrames={H}><Fondo /><Gancho g={g} /></Sequence>
    {g.pasos.map((p, i) => (
      <Sequence key={i} from={H + i * S} durationInFrames={S}><Paso p={p} n={i + 1} /></Sequence>
    ))}
    <Sequence from={H + 3 * S}><Fondo color={PINK} /><Cierre g={g} /></Sequence>
    <Progreso />
    <div style={{ position: "absolute", bottom: 300, width: "100%", textAlign: "center", fontFamily: FONT, fontWeight: 600, fontSize: 34, letterSpacing: 4, color: MUTE, textTransform: "uppercase" }}>Al final del arcoíris</div>
  </AbsoluteFill>
);
