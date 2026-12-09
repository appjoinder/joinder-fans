import React from "react";
import { Composition } from "remotion";
import { Video, DUR } from "./Video.jsx";
import { GUIONES } from "./guiones.js";
export const Root = () => (
  <>
    {GUIONES.map((g) => (
      <Composition key={g.id} id={"v" + g.id.replace(/[^a-z0-9]/gi, "")} component={Video}
        durationInFrames={DUR} fps={30} width={1080} height={1920} defaultProps={{ g }} />
    ))}
  </>
);
