import "./index.css"
import './App.css'
import BasicPart1 from "./components/part1/BasicPart1"
import ZoomThroughCenter from "./components/zoom-through-center/ZoomThroughCenter"
import FadeUp from "./components/fade-up/FadeUp"
import ScaleOnView from "./components/scale-on-view/ScaleOnView"
import LoadingUpDown from "./components/loading-up-down/LoadingUpDown"
import FadeUpCards from "./components/fade-up-cards/FadeUpCards"
import HorizontalScrollCards from "./components/horizontal-scroll-cards/HorizontalScrollCards"
import SplitOpenCurtian from "./components/split-open-curtian/SplitOpenCurtian"
import Marquee from "./components/marquee/Marquee"
import MovingDownwards from "./components/moving-downards/MovingDownwards"
import ZoomDownAndZoomOut from "./components/zoom-down-zoom-out/ZoomDownAndZoomOut"

function App() {

  return (
    <div className="bg-[#1E1E1E] text-white min-h-screen">
     {/* <BasicPart1 /> */}
     {/* <FadeUp /> */}
     {/* <ScaleOnView /> */}
     {/* <LoadingUpDown /> */}
     {/* <FadeUpCards /> */}
     {/* <ZoomThroughCenter /> */}
     {/* <HorizontalScrollCards /> */}
     {/* <SplitOpenCurtian /> */}
     {/* <Marquee /> */}
     {/* <MovingDownwards /> */}
     <ZoomDownAndZoomOut />
    </div>
  )
}

export default App
