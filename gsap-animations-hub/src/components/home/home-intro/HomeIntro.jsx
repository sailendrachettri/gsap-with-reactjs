import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { projectName } from "../../constants";
import { gsap } from "gsap";
import { useRef } from "react";
import { SplitText } from "gsap/SplitText";
gsap.registerPlugin(ScrollTrigger, useGSAP, SplitText);

const HomeIntro = () => {
  const section = useRef(null);

  useGSAP(
    () => {
      const textSplit = SplitText.create(".gsap-text", { type: "words" });
      gsap.to(
        textSplit.words,
        {
          color: "#FFFFFF",
          stagger: 0.1,
          scrollTrigger: {
            trigger: section.current,
            start: "top 90%",
            scrub: true,
          },
        },
      );
    },
    { scope: section },
  );

  return (
    <div
      ref={section}
      className="flex items-center justify-center text-justify min-h-80 pb-32"
    >
      <div className="relative text-2xl lg:text-5xl xl:text-6xl px-3 md:w-[80%] leading-16 font-semibold tracking-wide text-[#64748b66]">
        <span className="gsap-text">
          Everything you need to bring your React projects to life with motion.
          Explore a growing collection of ready-to-use GSAP components, creative
          animation effects, and practical resources to build smooth, engaging,
          and interactive web experiences with ease.
        </span>
        <div className="text-sm absolute right-0 bottom-0 text-slate-600 italic">
          <span>~</span> <span>{projectName}</span>
        </div>
      </div>
    </div>
  );
};

export default HomeIntro;
