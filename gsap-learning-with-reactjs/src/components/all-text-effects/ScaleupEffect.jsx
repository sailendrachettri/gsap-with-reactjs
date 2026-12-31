import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

gsap.registerPlugin( useGSAP);

const ScaleupEffect = () => {
  const section = useRef(null);

  useGSAP(
    () => {
      gsap.from(".gsap-scale-up", {
        scale: 0.2,
        duration: 1.5,
        ease: "power2.out"
      });
    },
    { scope: section },
  );

  return (
    <>
      <div
        ref={section}
        className="min-h-screen w-full overflow-hidden text-white bg-black flex items-center justify-center"
      >
        <div className="text-8xl font-bold gsap-scale-up">Scale Up Effect</div>
      </div>
    </>
  );
};

export default ScaleupEffect;
