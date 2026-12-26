
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const HorizontalScrollCards = () => {
  const section = useRef(null);
  const cardsContainer = useRef(null);

  useGSAP(() => {
    const container = cardsContainer.current;

    const scrollWidth =
      container.scrollWidth - window.innerWidth;

    gsap.to(container, {
      x: -scrollWidth,
      ease: "none",

      scrollTrigger: {
        trigger: section.current,
        start: "top top",
        end: () => `+=${scrollWidth}`,
        pin: true,
        scrub: 1,
        markers: true,
        invalidateOnRefresh: true,
      },
    });
  }, { scope: section });

  return (
    <section
      ref={section}
      className="w-full h-screen overflow-hidden"
    >
      <div
        ref={cardsContainer}
        className="flex h-screen w-max"
      >
        <div className="bg-green-200 h-screen w-screen shrink-0 flex items-center justify-center text-5xl">
          1
        </div>

        <div className="bg-green-300 h-screen w-screen shrink-0 flex items-center justify-center text-5xl">
          2
        </div>

        <div className="bg-green-400 h-screen w-screen shrink-0 flex items-center justify-center text-5xl">
          3
        </div>
      </div>
    </section>
  );
};

export default HorizontalScrollCards;
