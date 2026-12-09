import React from "react";
import { Composition } from "remotion";
import { Estreno } from "./Estreno";

export const Root: React.FC = () => (
  <Composition id="Estreno" component={Estreno} durationInFrames={300} fps={30} width={1080} height={1920} />
);
