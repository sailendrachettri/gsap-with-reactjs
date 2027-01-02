import "./index.css";
import "./App.css";
import { Routes, Route } from "react-router";

import HorizontalScrollCards from "./components/horizontal-scroll-cards/HorizontalScrollCards";
import SplitOpenCurtian from "./components/split-open-curtian/SplitOpenCurtian";
import Marquee from "./components/marquee/Marquee";
import ZoomDownAndZoomOut from "./components/zoom-down-zoom-out/ZoomDownAndZoomOut";
import FadeInEffect from "./components/all-text-effects/FadeInEffect";
import ScaleupEffect from "./components/all-text-effects/ScaleupEffect";
import Rotate90Degree from "./components/all-text-effects/Rotate90Degree";
import SlideFromLeft from "./components/all-text-effects/SlideFromLeft";
import StaggeredLetters from "./components/all-text-effects/StaggeredLetters";
import HomeMain from "./components/home/HomeMain";
import PublicLayout from "./components/layouts/PublicLayout";

function App() {
  return (
    <Routes>
      <Route  element={<PublicLayout />}>
        <Route path="/" element={<HomeMain />} />
        <Route path="/horizontal-scroll" element={<HorizontalScrollCards />} />
        <Route path="/split-open-curtain" element={<SplitOpenCurtian />} />
        <Route path="/marquee" element={<Marquee />} />
        <Route path="/zoom-down-zoom-out" element={<ZoomDownAndZoomOut />} />
        <Route
          path="/text-animation/fade-in-effect"
          element={<FadeInEffect />}
        />
        <Route
          path="/text-animation/scale-up-effect"
          element={<ScaleupEffect />}
        />
        <Route
          path="/text-animation/rotate-90-degree-effect"
          element={<Rotate90Degree />}
        />
        <Route
          path="/text-animation/slide-from-left-effect"
          element={<SlideFromLeft />}
        />
        <Route
          path="/text-animation/staggered-letters-effect"
          element={<StaggeredLetters />}
        />
      </Route>
    </Routes>
  );
}

export default App;
