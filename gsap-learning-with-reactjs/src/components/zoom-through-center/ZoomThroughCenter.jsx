import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import React, { useRef } from "react";
gsap.registerPlugin(ScrollTrigger, useGSAP);

const ZoomThroughCenter = () => {
  const section = useRef(null);

  useGSAP(
    () => {
      const circleTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          scrub: true,
          pin: true,
          markers: true,
        },
      });

      circleTimeline.to(".gsap-circle", {
        top: "50%",
        left: "50%",
        xPercent: -50,
        yPercent: -50,
        duration: 1
      },);
      circleTimeline.to(".gsap-circle", {
        scale: 100,
        duration: 2,
        
      },);
    },
    { scope: section },
  );
  return (
    <div className="overflow-x-hidden">
      <div
        id="page1"
        className="h-screen flex items-center justify-center w-full text-3xl bg-gray-500"
      >
        1
      </div>
      <div
        ref={section}
        id="page2"
        className="h-screen flex items-center justify-center w-full text-3xl bg-gray-600 relative overflow-hidden"
      >
        <div className="gsap-circle h-10 w-10 rounded-full bg-white absolute top-10 translate-x-1/2"></div>
        2
      </div>
      <div
        id="page3"
        className="h-screen flex items-center justify-center w-full text-3xl bg-gray-700"
      >
        3
      </div>
    </div>
  );
};

export default ZoomThroughCenter;
