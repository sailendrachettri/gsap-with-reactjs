import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

gsap.registerPlugin(useGSAP);

const SlideFromLeft = () => {
  const section = useRef(null);

  useGSAP(
    () => {
      gsap.from(".gsap-slide-from-left", {
        x: -380,
        duration: 2,
        ease: "power3.out",
        opacity: 0
      });
    },
    { scope: section },
  );
  return (
    <>
      <div
        ref={section}
        className="min-h-screen w-full overflow-hidden bg-black text-white flex items-center justify-center"
      >
        <div className="text-8xl font-bold gsap-slide-from-left">
          Slide From Left
        </div>
      </div>
    </>
  );
};

export default SlideFromLeft;
