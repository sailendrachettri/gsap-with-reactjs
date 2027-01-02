
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const MovingDownwards = () => {
  const section = useRef(null);
  const dot = useRef(null);
  const letter = useRef(null);

  useGSAP(
    () => {
      const dotElement = dot.current;
      const letterElement = letter.current;

      // Calculate distance between dot and letter
      const dotRect = dotElement.getBoundingClientRect();
      const letterRect = letterElement.getBoundingClientRect();

      const distance =
        letterRect.top - dotRect.bottom;

      gsap.to(dotElement, {
        y: distance + (distance/3),
        ease: "none",

        scrollTrigger: {
          trigger: section.current,
          start: "top -90%",
          end: "bottom bottom",
          scrub: true,
          markers: true,
        },
      });
    },
    { scope: section },
  );

  return (
    <div ref={section} className="min-h-screen w-full overflow-x-hidden">

      <div className="min-h-screen flex items-center justify-center bg-green-100">
        1
      </div>

      <div className="relative z-20 min-h-screen flex items-center justify-center bg-green-200">
        2

        <div
          ref={dot}
          className="absolute top-0 right-1/3 text-[30rem] leading-none"
        >
          .
        </div>
      </div>

      <div className="min-h-screen flex items-center justify-center bg-green-300">
        3
      </div>

      <div className="relative z-10 min-h-screen flex items-center justify-center bg-green-400">
        4

        <div
          ref={letter}
          className="absolute z-10 top-1/3 right-1/3 text-[30rem] leading-none"
        >
          l
        </div>
      </div>

      <div className="min-h-screen flex items-center justify-center bg-green-500">
        5
      </div>

    </div>
  );
};

export default MovingDownwards;
