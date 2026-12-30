import "./index.css";
import "./App.css";
import { Routes, Route } from "react-router";

import HorizontalScrollCards from "./components/horizontal-scroll-cards/HorizontalScrollCards";
import SplitOpenCurtian from "./components/split-open-curtian/SplitOpenCurtian";
import Marquee from "./components/marquee/Marquee";
import ZoomDownAndZoomOut from "./components/zoom-down-zoom-out/ZoomDownAndZoomOut";
import FadeInEffect from "./components/all-text-effects/FadeInEffect";
import Home from "./components/home/Home";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/horizontal-scroll" element={<HorizontalScrollCards />} />
      <Route path="/split-open-curtain" element={<SplitOpenCurtian />} />
      <Route path="/marquee" element={<Marquee />} />
      <Route path="/zoom-down-zoom-out" element={<ZoomDownAndZoomOut />} />
      <Route path="/fade-in-effect" element={<FadeInEffect />} />
    </Routes>
  );
}

export default App;
