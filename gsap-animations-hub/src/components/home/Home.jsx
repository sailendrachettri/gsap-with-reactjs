import { gsapOfficialDocUrl } from "../constants";
import { FiExternalLink } from "react-icons/fi";
import { IoIosArrowDropright } from "react-icons/io";
import DesktopNavbar from "../navbars/DesktopNavbar";
import HomeScrollDown from "./scroll-component/HomeScrollDown";

const Home = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-dark text-white flex flex-col items-center justify-center px-5 text-center">
      
        <DesktopNavbar />
      

      {/* Background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-secondary/20 blur-[150px] rounded-full pointer-events-none" />

      {/* Hero content */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="flex flex-col items-center gap-2 font-bold tracking-tight">
          <h1 className="text-4xl sm:text-5xl lg:text-8xl">
            Your Ultimate Hub for
          </h1>

          <h1 className="text-4xl sm:text-5xl lg:text-8xl text-primary">
            GSAP Animations.
          </h1>
        </div>

        <p className="mt-7 max-w-2xl text-sm sm:text-base lg:text-lg leading-relaxed text-faded">
          Bring your interfaces to life with beautifully crafted, ready-to-use
          GSAP animations. Explore interactive text effects, image transitions,
          animated cards, and creative components built for React projects.
        </p>

        {/* CTA Buttons */}
        <div className="mt-16 flex flex-col sm:flex-row items-center gap-4">
          <button
            onClick={() =>
              document.getElementById("effects")?.scrollIntoView({
                behavior: "smooth",
              })
            }
            className="group flex items-center gap-3 rounded-full bg-primary px-7 py-3.5 font-semibold text-white cursor-pointer hover:bg-primary/90"
          >
            Browse Effects
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              <IoIosArrowDropright className="inline ps-1" size={23} />
            </span>
          </button>

          <button
            onClick={() => window.open(gsapOfficialDocUrl, "_blank")}
            className="rounded-full border border-primary/30 px-7 cursor-pointer py-3.5 font-medium text-primary hover:border-primary"
          >
            Visit Official Docs{" "}
            <FiExternalLink className="inline ps-1" size={22} />
          </button>
        </div>
      </div>

      <div className="absolute left-[47%] bottom-10">
        <HomeScrollDown />
      </div>
    </div>
  );
};

export default Home;
