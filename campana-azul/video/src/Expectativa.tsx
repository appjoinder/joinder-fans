// Teaser de 8 s para la Fase 0 (12–22 dic): el celular se llena de notificaciones de Joinder
// y cierra con dónde descargarla. Sin caras, para no adelantar llegadas.
import React from "react";
import "@fontsource/nunito/800.css";
import "@fontsource/nunito/900.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { Logo } from "./Estreno";

const BG = "#1E2347";
const MUTE = "#B9BEDF";
const RB = "linear-gradient(90deg,#FF4D7A,#FF8A1F,#FFC81E,#2BCB6E,#1EA2FF,#8B5CFF)";
const URL_SITIO = "joinder-fans.vercel.app";

// Mismos textos que los pósters de la Fase 0 (posters/generar.js: NOTIS), más dos.
const NOTIS: [string, string][] = [
  ["Alguien te dio like 💙", "Todavía no sabes quién es."],
  ["10 perfiles nuevos cerca de ti", "Se desbloquean desde el 10 de enero 🔒"],
  ["Tienes un match pendiente", "¿Quién eres tú?"],
  ["Jano te guardó un café ☕", "Está en la Sede. Pasa por él."],
  ["Alguien más te dio like 💙", "Ya van dos."],
];

const Notif: React.FC<{ t: string; m: string }> = ({ t, m }) => (
  <div style={{
    display: "flex", gap: 26, alignItems: "center", background: "rgba(255,255,255,.14)", border: "1px solid rgba(255,255,255,.16)",
    borderRadius: 40, padding: "28px 32px", color: "#fff", boxShadow: "0 20px 40px rgba(0,0,0,.25)",
  }}>
    <Img src={staticFile("icon-192.png")} style={{ width: 90, height: 90, borderRadius: 22, flex: "none" }} />
    <div style={{ flex: 1, lineHeight: 1.25 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: MUTE }}><span>JOINDER</span><span>ahora</span></div>
      <div style={{ fontSize: 40, fontWeight: 900, marginTop: 4 }}>{t}</div>
      <div style={{ fontSize: 34, color: "#E3E6FA" }}>{m}</div>
    </div>
  </div>
);

export const Expectativa: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const T0 = 20, STEP = 22; // una notificación cada ~0.7 s
  const FIN = 150; // 5 s: corte al cierre

  const reloj = spring({ frame: f, fps, config: { damping: 16 } });
  const oscuro = interpolate(f, [FIN - 8, FIN + 6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cierre = spring({ frame: f - FIN, fps, config: { damping: 14 } });
  const boton = spring({ frame: f - FIN - 18, fps, config: { damping: 11 } });

  return (
    <AbsoluteFill style={{ background: `radial-gradient(120% 80% at 50% 0%, #323970 0%, ${BG} 45%, #151933 100%)`, fontFamily: "Nunito", fontWeight: 800, color: "#fff" }}>
      {/* Pantalla bloqueada */}
      <AbsoluteFill style={{ opacity: 1 - oscuro, transform: `scale(${1 - oscuro * 0.06})` }}>
        <div style={{ textAlign: "center", paddingTop: 200, opacity: reloj, transform: `translateY(${(1 - reloj) * -40}px)` }}>
          <div style={{ fontSize: 42, color: MUTE }}>Al final del arcoíris</div>
          <div style={{ fontFamily: "Poppins", fontWeight: 700, fontSize: 250, letterSpacing: "-.04em", lineHeight: 1.05 }}>14:02</div>
        </div>
        <div style={{ position: "absolute", top: 640, left: 50, right: 50, display: "flex", flexDirection: "column-reverse", gap: 26 }}>
          {NOTIS.map(([t, m], i) => {
            const k = spring({ frame: f - (T0 + i * STEP), fps, config: { damping: 14, stiffness: 170 } });
            if (f < T0 + i * STEP) return null;
            // vibración al llegar cada notificación
            const vib = Math.sin((f - (T0 + i * STEP)) * 2.6) * 7 * Math.max(0, 1 - (f - (T0 + i * STEP)) / 10);
            return (
              <div key={i} style={{ opacity: k, transform: `translateY(${(1 - k) * -90}px) translateX(${vib}px) scale(${0.92 + 0.08 * k})` }}>
                <Notif t={t} m={m} />
              </div>
            );
          })}
        </div>
      </AbsoluteFill>

      {/* Cierre */}
      {f >= FIN - 4 && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", textAlign: "center" }}>
          <div style={{ transform: `scale(${0.8 + 0.2 * cierre})`, opacity: cierre }}><Logo size={150} arc={interpolate(f, [FIN + 4, FIN + 26], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) })} /></div>
          <div style={{ fontFamily: "Poppins", fontWeight: 700, fontSize: 120, letterSpacing: "-.03em", lineHeight: 1, marginTop: 70, opacity: cierre }}>
            Algo llega<br />a Joinder.
          </div>
          <div style={{ marginTop: 70, background: "#fff", color: BG, borderRadius: 99, padding: "22px 46px", fontSize: 46, fontWeight: 900, transform: `scale(${boton})` }}>
            Descárgala gratis
          </div>
          <div style={{ marginTop: 28, fontSize: 50, fontWeight: 900, opacity: boton }}>{URL_SITIO}</div>
          <div style={{ position: "absolute", bottom: 170, display: "flex", alignItems: "center", gap: 20, fontSize: 36, color: MUTE, opacity: interpolate(f, [FIN + 40, FIN + 55], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
            <i style={{ display: "block", width: 80, height: 7, borderRadius: 7, background: RB }} />Al final del arcoíris · Temporada Azul
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
