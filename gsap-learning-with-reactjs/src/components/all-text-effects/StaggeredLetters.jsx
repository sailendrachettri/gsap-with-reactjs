import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, SplitText);

const StaggeredLetters = () => {
  const section = useRef(null);
  useGSAP(
    () => {
      const stagger = SplitText.create('.gsap-staggered', {type: "chars"});

      gsap.from(stagger.chars, {
        y: 80,
        stagger: 0.05,
        opacity: 0,
      });
    },
    { scope: section },
  );

  return (
    <>
      <div
        ref={section}
        className="min-h-screen w-full flex items-center justify-center bg-black overflow-hidden text-white"
      >
        <div className="text-8xl font-bold gsap-staggered">
          Staggered Letters
        </div>
      </div>
    </>
  );
};

export default StaggeredLetters;
