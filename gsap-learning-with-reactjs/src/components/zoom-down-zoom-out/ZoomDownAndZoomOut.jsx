import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { percentOf } from "../../utility/percentOf";
import { getCoverScale } from "../../utility/getCoverScale";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ZoomDownAndZoomOut = () => {
  const section = useRef(null);
  const dotPageRef = useRef(null);

  useGSAP(
    () => {
      const dotPageHeight = dotPageRef.current.offsetHeight;
      const circle = section.current.querySelector(".gsap-circle");

      const coverScale = getCoverScale(circle);

      const zoomEffectTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: dotPageRef.current,
          start: "top top",
          scrub: 2,
          markers: true,
          pin: true,
        },
      });

      zoomEffectTimeline.to(".gsap-circle", {
        y: percentOf(dotPageHeight, 42),
      });

      zoomEffectTimeline.to(".gsap-circle", {
        scale: coverScale,
      });
    },
    { scope: section },
  );

  return (
    <>
      <div ref={section} className="h-full w-full">
        <div className="min-h-screen w-full flex items-center justify-center text-3xl bg-blue-300">
          1
        </div>
        <div
          ref={dotPageRef}
          className="relative min-h-screen w-full flex items-center justify-center text-3xl bg-blue-400 overflow-hidden"
        >
          <div className="gsap-circle absolute top-10 -translate-x-1/2 h-10 w-10 rounded-full bg-red-500"></div>
          2
        </div>
        <div className="min-h-screen w-full flex items-center justify-center text-3xl bg-blue-500">
          3
        </div>
      </div>
    </>
  );
};

export default ZoomDownAndZoomOut;
