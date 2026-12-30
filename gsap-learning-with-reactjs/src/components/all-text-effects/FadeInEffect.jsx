import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const FadeInEffect = () => {
  const section = useRef(null);
  const fadeUpSectionRef = useRef(null);
  useGSAP(() => {
    gsap.from('.gsap-fade-up', {
        y: 80,
        duration: 2.5,
        opacity: 0,
        ease: 'power3.out',

        scrollTrigger: {
            trigger: fadeUpSectionRef.current,
            start: "top 20%",
            markers: true,
            toggleActions: "play none none reverse"
        }
    });

  }, { scope: section });

  return (
    <>
      <section ref={section} className="bg-black font-bold font-sans text-4xl text-white">
        <div className="min-h-screen w-full flex items-center justify-center">
          Scroll Down to Page three
        </div>
        <div className="min-h-screen w-full flex items-center justify-center">
          Keep Going - Slow & steady
        </div>
        <div
          ref={fadeUpSectionRef}
          className="min-h-screen w-full flex items-center justify-center"
        >
          <div className="gsap-fade-up text-8xl">Here I Am .. Woahhh Haaa</div>
        </div>
        <div className="min-h-screen w-full flex items-center justify-center">
          Byee...
        </div>
        <div className="min-h-screen w-full flex items-center justify-center">
          Still here huh? Go learn GSAP asap :)
        </div>
      </section>
    </>
  );
};

export default FadeInEffect;
