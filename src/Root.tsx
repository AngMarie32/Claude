import { Composition } from "remotion";
import { PhoenixVideo } from "./PhoenixVideo";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="PhoenixVideo"
    component={PhoenixVideo}
    durationInFrames={2550}
    fps={30}
    width={1920}
    height={1080}
    defaultProps={{}}
  />
);
