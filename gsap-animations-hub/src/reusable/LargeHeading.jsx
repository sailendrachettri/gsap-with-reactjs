import { useMemo } from "react";

const LargeHeading = ({ heading, subHeading, className = "" }) => {
  const words = heading?.trim().split(/\s+/) || [];

  const highlightedIndex = useMemo(() => {
    return words.length ? Math.floor(Math.random() * words.length) : -1;
  }, [heading]);

  return (
    <div className="flex flex-col items-center gap-3 text-center pb-10">
      <h2
        className={`text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl ${className}`}
      >
        {words.map((word, index) => (
          <span
            key={index}
            className={index === highlightedIndex ? "text-primary" : ""}
          >
            {word}{" "}
          </span>
        ))}
      </h2>

      {subHeading && (
        <p className="max-w-2xl text-sm leading-relaxed text-slate-600 italic sm:text-base lg:text-lg">
          {subHeading}
        </p>
      )}
    </div>
  );
};

export default LargeHeading;
