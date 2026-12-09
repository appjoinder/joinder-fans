import { Config } from "@remotion/cli/config";
// Las fotos se copian de /fotos a public/fotos antes de renderizar (npm run fotos).
Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(92);
