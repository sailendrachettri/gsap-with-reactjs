import { IoSearchOutline } from "react-icons/io5";

const DesktopNavbar = () => {
  return (
    <nav className="absolute top-8 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-6xl rounded-full border border-primary/50 bg-dark/85 backdrop-blur-xl px-5 py-3 shadow-xl">
      <div className="flex items-center justify-between gap-6">
        {/* Brand */}
        <div className="font-bold tracking-tight whitespace-nowrap text-lg lg:text-3xl">
          <span className="text-primary">GSAP</span>
          <span className="text-white">4React</span>
        </div>

        {/* Search */}
        <div className="hidden md:flex flex-1 max-w-xs items-center gap-3 rounded-full border border-primary/15 bg-secondary/20 px-4 py-2.5 transition-all duration-300 focus-within:border-primary/60 focus-within:bg-secondary/30">
          <IoSearchOutline className="text-primary text-lg shrink-0" />

          <input
            type="text"
            placeholder="Search animations"
            className="w-full bg-transparent text-sm text-white placeholder:text-primary outline-none"
          />
        </div>

        {/* Navigation Links */}
        <div className="hidden sm:flex items-center gap-1">
          <a
            href="#text-animations"
            className="rounded-full px-4 py-2.5 text-sm font-medium text-primary whitespace-nowrap transition-all duration-300 bg-primary/10"
          >
            Text Animations
          </a>

          <a
            href="#card-effects"
            className="rounded-full px-4 py-2.5 text-sm font-medium text-primary whitespace-nowrap transition-all duration-300 hover:bg-primary/10 hover:text-primary"
          >
            Scroll Effects
          </a>
          
          <a
            href="#card-effects"
            className="rounded-full px-4 py-2.5 text-sm font-medium text-primary whitespace-nowrap transition-all duration-300 hover:bg-primary/10 hover:text-primary"
          >
            Slides & Cards
          </a>
        </div>
      </div>
    </nav>
  );
};

export default DesktopNavbar;
