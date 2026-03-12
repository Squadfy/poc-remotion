import { Composition } from "remotion";
import { Intro } from "./compositions/Intro";
import { LowerThird } from "./compositions/LowerThird";

import {
  MiniCourseIA,
  MINI_COURSE_TOTAL_FRAMES,
} from "./compositions/MiniCourseIA";

export const compositions = () => {
  return (
    <>
      <Composition
        id="MiniCourseIA"
        component={MiniCourseIA}
        durationInFrames={MINI_COURSE_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Intro"
        component={Intro}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="LowerThird"
        component={LowerThird}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          title: "Aula 1 — O que é IA Generativa",
        }}
      />
    </>
  );
};
