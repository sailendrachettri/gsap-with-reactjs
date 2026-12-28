
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

gsap.registerPlugin(useGSAP);

const Marquee = () => {
  const section = useRef(null);

  useGSAP(
    () => {
      const set = section.current.querySelector(".mq-set");

      gsap.to(".mq-track", {
        x: -set.offsetWidth,
        duration: 8,
        ease: "none",
        repeat: -1,
      });
    },
    { scope: section }
  );

  return (
    <div ref={section} className="overflow-hidden bg-white py-6">
      <div className="mq-track flex w-max">
        <div className="mq-set shrink-0 whitespace-nowrap text-4xl text-slate-800">
          GSAP · ScrollTrigger ·
        </div>

        <div className="mq-set shrink-0 whitespace-nowrap text-4xl text-slate-800">
          GSAP · ScrollTrigger ·
        </div>
        <div className="mq-set shrink-0 whitespace-nowrap text-4xl text-slate-800">
          GSAP · ScrollTrigger ·
        </div>
        <div className="mq-set shrink-0 whitespace-nowrap text-4xl text-slate-800">
          GSAP · ScrollTrigger ·
        </div>
        <div className="mq-set shrink-0 whitespace-nowrap text-4xl text-slate-800">
          GSAP · ScrollTrigger ·
        </div>
        <div className="mq-set shrink-0 whitespace-nowrap text-4xl text-slate-800">
          GSAP · ScrollTrigger ·
        </div>
      </div>
    </div>
  );
};

export default Marquee;
