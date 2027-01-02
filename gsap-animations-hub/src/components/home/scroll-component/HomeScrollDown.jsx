import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

const HomeScrollDown = () => {
  const section = useRef(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".scroll-indicator",
        {
          scaleY: 0,
          transformOrigin: "top",
        },
        {
          scaleY: 1,
          duration: 1,
          ease: "none",
          repeat: -1,
          yoyo: true,
        }
      );
    },
    { scope: section }
  );

  return (
    <div
      ref={section}
      className="flex items-center justify-center flex-col gap-y-2 flex-nowrap"
    >
      <div className="text-faded">Scroll Down</div>

      <div className="h-10 w-1 bg-primary/20 rounded-lg overflow-hidden">
        <div className="scroll-indicator h-full w-full bg-primary rounded-lg" />
      </div>
    </div>
  );
};

export default HomeScrollDown;