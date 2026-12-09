// Anuncio vertical de 10 s para el estreno de la Temporada Azul.
// Guion en campana-azul/BRIEF.md, sección 4.
import React from "react";
import "@fontsource/nunito/800.css";
import "@fontsource/nunito/900.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import {
  AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing,
} from "remotion";

const BG = "#1E2347";
const MUTE = "#B9BEDF";
const AZUL = "#5B8CFF";
const RB = "linear-gradient(90deg,#FF4D7A,#FF8A1F,#FFC81E,#2BCB6E,#1EA2FF,#8B5CFF)";

// Los 10 personajes de la campaña de presentación, en orden de llegada (index.html: ARR).
const CAST = [
  { id: "nando", n: "Nando", c: "#2456C8" },
  { id: "beto", n: "Beto", c: "#FF2E93" },
  { id: "ana", n: "Ana", c: "#A066C8", sinFoto: true },
  { id: "kevin", n: "Kevin", c: "#1FB5A8" },
  { id: "rodrigo", n: "Rodrigo", c: "#7A1F3D" },
  { id: "karla", n: "Karla", c: "#F06A4F", sinFoto: true },
  { id: "adrian", n: "Adrián", c: "#8FA98F" },
  { id: "pako", n: "Pako", c: "#F2A93B" },
  { id: "joaquin", n: "Joaquín", c: "#1E4D3B" },
  { id: "pepe", n: "Pepe", c: "#C0272D" },
];

const Arquito: React.FC<{ progress: number }> = ({ progress }) => (
  <svg viewBox="0 0 60 40" style={{ position: "absolute", left: "-.02em", top: "-.2em", width: ".7em", height: ".47em" }}>
    <defs>
      <linearGradient id="g" x1="0" x2="1">
        <stop offset="0" stopColor="#FF4D6D" /><stop offset=".25" stopColor="#FFB020" />
        <stop offset=".5" stopColor="#3DDC84" /><stop offset=".75" stopColor="#2EA8F1" /><stop offset="1" stopColor="#A64DFF" />
      </linearGradient>
    </defs>
    <path d="M5 21C18 4 44 2 55 35" fill="none" stroke="url(#g)" strokeWidth={8.5} strokeLinecap="round"
      pathLength={1} strokeDasharray={1} strokeDashoffset={1 - progress} />
  </svg>
);

export const Logo: React.FC<{ size: number; arc: number }> = ({ size, arc }) => (
  <span style={{ fontFamily: "Poppins", fontWeight: 600, fontSize: size, letterSpacing: "-.02em", lineHeight: 1, color: "#fff" }}>
    Joinde<span style={{ position: "relative", display: "inline-block" }}>r<Arquito progress={arc} /></span>
  </span>
);

const Retrato: React.FC<{ p: (typeof CAST)[number] }> = ({ p }) =>
  p.sinFoto ? (
    // Igual que el marcador del sitio cuando aún no hay retrato.
    <svg viewBox="0 0 108 135" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
      <rect width="108" height="135" fill={p.c} /><rect width="108" height="135" fill={BG} opacity={0.28} />
      <circle cx="54" cy="52" r="21" fill="#fff" opacity={0.22} />
      <path d="M14 135c3-27 20-40 40-40s37 13 40 40z" fill="#fff" opacity={0.22} />
      <text x="54" y="61" textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={26} fill="#fff">{p.n[0]}</text>
    </svg>
  ) : (
    <Img src={staticFile(`fotos/${p.id}.jpg`)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
  );

const Tarjeta: React.FC<{ p: (typeof CAST)[number]; w: number; style?: React.CSSProperties; label?: number }> = ({ p, w, style, label = 1 }) => (
  <div style={{
    position: "absolute", width: w, height: w * 1.25, borderRadius: w * 0.07, border: `${Math.max(6, w * 0.022)}px solid ${p.c}`,
    overflow: "hidden", background: "#272D5A", boxShadow: "inset 0 0 0 3px rgba(255,255,255,.18), 0 30px 60px rgba(0,0,0,.5)", ...style,
  }}>
    <Retrato p={p} />
    <div style={{
      position: "absolute", left: 0, right: 0, bottom: 0, padding: `${w * 0.18}px ${w * 0.06}px ${w * 0.05}px`, opacity: label,
      background: "linear-gradient(transparent, rgba(10,12,32,.88))", fontFamily: "Nunito", fontWeight: 900, fontSize: w * 0.13, color: "#fff",
    }}>{p.n}</div>
  </div>
);

export const Estreno: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 0–45: logo
  const logoIn = spring({ frame: f, fps, config: { damping: 14 } });
  const arc = interpolate(f, [12, 36], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const logoY = interpolate(f, [40, 58], [0, -620], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const logoScale = interpolate(f, [40, 58], [1, 0.62], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // 48–150: swipes, una tarjeta cada 10 cuadros
  const SW0 = 48, STEP = 10;
  // 150–210: mosaico + «¿Quién eres tú?»
  const grid = spring({ frame: f - 150, fps, config: { damping: 16 } });
  // 205–300: cierre
  const cierre = spring({ frame: f - 205, fps, config: { damping: 15 } });
  const fecha = spring({ frame: f - 225, fps, config: { damping: 12 } });
  const latido = 1 + 0.08 * Math.max(0, Math.sin(((f - 160) / fps) * Math.PI * 2.4)) * (f > 160 && f < 215 ? 1 : 0);

  const W = 1080, H = 1920;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(120% 80% at 50% 0%, #323970 0%, ${BG} 45%, #151933 100%)`, fontFamily: "Nunito", fontWeight: 800 }}>
      {/* Logo */}
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", transform: `translateY(${logoY}px) scale(${logoScale * logoIn})` }}>
        <Logo size={190} arc={arc} />
      </AbsoluteFill>

      {/* Swipes */}
      {f >= SW0 && f < 158 && CAST.map((p, i) => {
        const t0 = SW0 + i * STEP;
        const enter = spring({ frame: f - t0, fps, config: { damping: 15, stiffness: 160 } });
        const leave = interpolate(f, [t0 + STEP, t0 + STEP + 9], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.quad) });
        if (f < t0 - 1 || (leave >= 1 && i < CAST.length - 1)) return null;
        const dir = i % 2 ? -1 : 1;
        const x = interpolate(enter, [0, 1], [W * 0.9 * dir, 0]) + (i < CAST.length - 1 ? leave * -W * 1.2 * dir : 0);
        const rot = interpolate(enter, [0, 1], [14 * dir, (i % 3) - 1]) + leave * -18 * dir;
        const w = 640;
        return <Tarjeta key={p.id} p={p} w={w} style={{ left: (W - w) / 2 + x, top: 560, transform: `rotate(${rot}deg)`, zIndex: i }} />;
      })}

      {/* Mosaico */}
      {f >= 150 && CAST.map((p, i) => {
        const col = i % 5, row = Math.floor(i / 5), w = 180, gap = 22;
        const gx = (W - (5 * w + 4 * gap)) / 2 + col * (w + gap), gy = 640 + row * (w * 1.25 + gap);
        const sx = (W - 640) / 2, sy = 560;
        const k = interpolate(grid, [0, 1], [0, 1]);
        const out = interpolate(cierre, [0, 1], [0, 1]);
        const ww = interpolate(k, [0, 1], [640, w]);
        return <Tarjeta key={"g" + p.id} p={p} w={ww} label={k} style={{
          left: interpolate(k, [0, 1], [sx, gx]), top: interpolate(k, [0, 1], [sy, gy]) - out * 130,
          transform: `rotate(${k * [-3, 2, -1.5, 3, -2.5, 1.5, -2, 2.5, -1, 3][i]}deg) scale(${latido})`, opacity: 1 - out * 0.65,
        }} />;
      })}

      {/* ¿Quién eres tú? + corazón de Match */}
      {f >= 158 && (
        <div style={{
          position: "absolute", top: 1240, left: 0, right: 0, textAlign: "center", color: "#fff",
          opacity: interpolate(f, [158, 170, 205, 215], [0, 1, 1, 0], { extrapolateRight: "clamp" }),
          transform: `translateY(${interpolate(grid, [0, 1], [40, 0])}px)`,
        }}>
          <div style={{ fontFamily: "Poppins", fontWeight: 700, fontSize: 140, letterSpacing: "-.03em", lineHeight: 1 }}>¿Quién eres tú?</div>
          <div style={{ fontSize: 120, marginTop: 40, transform: `scale(${latido * 1.1})` }}>💘</div>
        </div>
      )}

      {/* Cierre */}
      {f >= 205 && (
        <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 230, color: "#fff", textAlign: "center" }}>
          <div style={{ opacity: cierre, transform: `translateY(${(1 - cierre) * 60}px)` }}>
            <div style={{ fontFamily: "Poppins", fontWeight: 700, fontSize: 132, letterSpacing: "-.03em", lineHeight: 1 }}>
              Hay match<br />en <span style={{ color: AZUL }}>Azul</span>.
            </div>
          </div>
          <div style={{
            marginTop: 50, background: "#fff", color: BG, borderRadius: 30, padding: "14px 40px 22px",
            fontFamily: "Poppins", fontWeight: 700, fontSize: 104, letterSpacing: "-.03em", lineHeight: 1,
            transform: `scale(${fecha})`,
          }}>14 de febrero</div>
          <div style={{ marginTop: 34, fontSize: 40, color: MUTE, opacity: fecha }}>Domingo de estreno y Día del Amor</div>
          <div style={{ marginTop: 90, display: "flex", alignItems: "center", gap: 20, fontSize: 36, color: MUTE, opacity: interpolate(f, [245, 260], [0, 1], { extrapolateRight: "clamp" }) }}>
            <i style={{ display: "block", width: 80, height: 7, borderRadius: 7, background: RB }} />Al final del arcoíris · Temporada Azul
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
