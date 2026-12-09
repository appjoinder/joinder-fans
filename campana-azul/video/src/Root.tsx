import React from "react";
import { Composition } from "remotion";
import { Estreno } from "./Estreno";
import { Expectativa } from "./Expectativa";

export const Root: React.FC = () => (
  <>
    {/* Fase 0 (12–22 dic): teaser de notificaciones, 8 s */}
    <Composition id="Expectativa" component={Expectativa} durationInFrames={240} fps={30} width={1080} height={1920} />
    {/* Estreno (desde el 7 feb): anuncio de 10 s */}
    <Composition id="Estreno" component={Estreno} durationInFrames={300} fps={30} width={1080} height={1920} />
  </>
);
