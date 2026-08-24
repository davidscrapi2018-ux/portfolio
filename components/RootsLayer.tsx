const NEAR: React.CSSProperties = {
  fill: "none",
  stroke: "var(--color-accent)",
  strokeLinecap: "round",
  strokeWidth: 3,
  filter:
    "drop-shadow(0 0 2px var(--color-accent)) drop-shadow(0 0 5px var(--color-accent-glow))",
  animationName: "pulseNear",
  animationTimingFunction: "ease-in-out",
  animationIterationCount: "infinite",
};

const FAR: React.CSSProperties = {
  fill: "none",
  stroke: "var(--color-accent)",
  strokeLinecap: "round",
  strokeWidth: 1.2,
  filter:
    "drop-shadow(0 0 1px var(--color-accent)) drop-shadow(0 0 3px var(--color-accent-glow))",
  animationName: "pulseFar",
  animationTimingFunction: "ease-in-out",
  animationIterationCount: "infinite",
};

// Each of the 8 segments gets its own duration + delay so no two roots
// ever pulse in sync (validated against the approved mockup).
const TIMING = [
  { animationDuration: "3.1s", animationDelay: "0.0s" },
  { animationDuration: "3.6s", animationDelay: "0.4s" },
  { animationDuration: "2.8s", animationDelay: "0.8s" },
  { animationDuration: "4.0s", animationDelay: "1.2s" },
  { animationDuration: "3.3s", animationDelay: "1.6s" },
  { animationDuration: "2.6s", animationDelay: "2.0s" },
  { animationDuration: "3.8s", animationDelay: "2.4s" },
  { animationDuration: "3.0s", animationDelay: "2.8s" },
];

const SEGMENTS = [
  { style: NEAR, d: "M500,440 C 525,415 505,395 535,375 C 555,360 540,340 565,325" },
  { style: FAR, d: "M565,325 C 590,310 605,295 630,285 C 660,272 700,268 768,270" },
  { style: NEAR, d: "M500,440 C 475,415 495,395 465,375 C 445,360 460,340 435,325" },
  { style: FAR, d: "M435,325 C 410,310 395,295 370,285 C 340,272 300,268 232,270" },
  { style: NEAR, d: "M500,440 C 525,465 505,485 535,505 C 555,520 540,540 565,555" },
  { style: FAR, d: "M565,555 C 590,570 605,585 630,596 C 660,610 700,615 768,632" },
  { style: NEAR, d: "M500,440 C 475,465 495,485 465,505 C 445,520 460,540 435,555" },
  { style: FAR, d: "M435,555 C 410,570 395,585 370,596 C 340,610 300,615 232,632" },
];

export function RootsLayer() {
  return (
    <svg
      className="roots-layer"
      viewBox="0 0 1000 700"
      preserveAspectRatio="none"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      {SEGMENTS.map((segment, i) => (
        <path
          key={i}
          d={segment.d}
          style={{ ...segment.style, ...TIMING[i] }}
        />
      ))}
    </svg>
  );
}
