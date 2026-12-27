
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const SplitOpenCurtian = () => {
  const section = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: "+=1000",
          pin: true,
          scrub: 1,
        },
      });

      tl.to(".gsap-left", {
        xPercent: -102,
        ease: "none",
      }, 0);

      tl.to(".gsap-right", {
        xPercent: 102,
        ease: "none",
      }, 0);
    },
    { scope: section }
  );

  return (
    <div className="w-full">

 {/* first page */}
      <div className="min-h-screen w-full flex items-center justify-center text-3xl">
        Page 1
      </div>

      {/* Curtain animation section */}
      <div  ref={section} className="relative h-screen w-full overflow-hidden">

        {/* Main content behind curtains */}
        <div className="absolute inset-0 flex items-center justify-center text-3xl">
          Main
        </div>

        {/* Left curtain */}
        <div className="gsap-left absolute top-0 left-0 h-full w-1/2 bg-green-300 flex items-center justify-center text-3xl">
          Left
        </div>

        {/* Right curtain */}
        <div className="gsap-right absolute top-0 right-0 h-full w-1/2 bg-green-400 flex items-center justify-center text-3xl">
          Right
        </div>

      </div>

      {/* Next page */}
      <div className="min-h-screen w-full flex items-center justify-center text-3xl">
        Page 2
      </div>

    </div>
  );
};

export default SplitOpenCurtian;
