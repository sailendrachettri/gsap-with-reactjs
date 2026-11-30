import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
gsap.registerPlugin(useGSAP, ScrollTrigger);

const FadeUpCards = () => {
  const container = useRef(null);

  useGSAP(
    () => {
      gsap.utils.toArray(".card").forEach((card) => {
        gsap.from(card, {
          opacity: 0,
          y: 200,
          duration: 0.8,
        //   delay: 1,
          stagger: 0.4,
          scrollTrigger: {
            trigger: card,
            start: "top bottom",
            end: "top 55%",
            toggleActions: "play none none reverse",
            scrub: true
          },
        });
      });
    },
    { scope: container },
  );

  return (
    <div
      ref={container}
      className="min-h-screen flex items-center justify-center flex-col py-32"
    >
      <h1 className="text-8xl text-center py-32">Scroll Down</h1>
      <div className="cards flex  flex-col gap-10">
        <div className="card h-40 w-80 rounded-lg bg-red-100"></div>
        <div className="card h-40 w-80 rounded-lg bg-green-100"></div>
        <div className="card h-40 w-80 rounded-lg bg-blue-100"></div>
        <div className="card h-40 w-80 rounded-lg bg-orange-100"></div>
      </div>
    </div>
  );
};

export default FadeUpCards;
