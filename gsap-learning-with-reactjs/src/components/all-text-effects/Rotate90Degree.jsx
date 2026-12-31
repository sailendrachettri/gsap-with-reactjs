import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

gsap.registerPlugin(useGSAP);

const Rotate90Degree = () => {
  const section = useRef(null);

  useGSAP(() => {
    gsap.from('.gsap-rotate-text', {
        rotation: -90,
        transformOrigin: "left bottom",
        opacity: 0,
        duration: 1
    })
  }, { scope: section });

  return (
    <>
      <div ref={section} className="min-h-screen overflow-hidden bg-black text-white flex items-center justify-center w-full">
        <div className="text-8xl font-bold gsap-rotate-text">Rotate 90 Degree</div>
      </div>
    </>
  );
};

export default Rotate90Degree;
