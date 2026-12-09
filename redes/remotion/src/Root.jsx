import React from "react";
import { Composition } from "remotion";
import { Video, DUR, Logo } from "./Video.jsx";
import { GUIONES } from "./guiones.js";
import { Teaser, TEASER_DUR, Sting, STING_DUR } from "./Teaser.jsx";
export const Root = () => (
  <>
    {GUIONES.map((g) => (
      <Composition key={g.id} id={"v" + g.id.replace(/[^a-z0-9]/gi, "")} component={Video}
        durationInFrames={DUR} fps={30} width={1080} height={1920} defaultProps={{ g }} />
    ))}
    <Composition id="teaser" component={Teaser} durationInFrames={TEASER_DUR} fps={30} width={1080} height={1920} />
    <Composition id="sting" component={Sting} durationInFrames={STING_DUR} fps={30} width={1080} height={1920} />
    <Composition id="logo" component={() => <Logo size={1024} />} durationInFrames={1} fps={30} width={1024} height={1024} />
  </>
);
