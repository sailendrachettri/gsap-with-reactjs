import { projectName } from "../constants";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-white/10 bg-dark px-5 py-8 sm:px-10 lg:px-20">
      <div className="mx-auto max-w-7xl flex flex-col items-center justify-between gap-5 sm:flex-row">

        {/* Copyright */}
        <p className="text-sm text-faded text-center">
          © {year} <span className="text-white font-semibold px-1 italic">{projectName}</span>{" "}
          All rights reserved.
        </p>

        {/* Made With */}
        <p className="flex items-center gap-2 text-sm text-faded">
          Crafted with
          <span className="text-ternary animate-pulse text-xl">♥</span>
          by
          <a
            href="https://github.com/sailendrachettri"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary font-semibold transition-colors hover:text-white"
          >
            Sailendra
          </a>
        </p>

      </div>
    </footer>
  );
};

export default Footer;