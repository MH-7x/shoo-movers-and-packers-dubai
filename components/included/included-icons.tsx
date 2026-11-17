import type { ReactNode } from "react";

export const Svg = ({ children }: { children: ReactNode }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="size-full"
  >
    {children}
  </svg>
);

export const Y = "fill-primary";
export const W = "fill-white";

/** Two-tone line icons (brand yellow + white fills), same order as includedSteps. */
export const stepIcons = [
  // Packing: taped box
  <Svg key="pack">
    <rect x="6" y="12" width="36" height="8" rx="2" className={W} />
    <path d="M9 20h30v18a2 2 0 0 1-2 2H11a2 2 0 0 1-2-2z" className={Y} />
    <path d="M20 27h8" />
  </Svg>,
  // Dismantling and protection: wardrobe
  <Svg key="dismantle">
    <rect x="9" y="6" width="30" height="32" rx="2" className={Y} />
    <path d="M24 6v32M14 38v4M34 38v4M20 22v4M28 22v4" />
  </Svg>,
  // Loading and transportation: truck
  <Svg key="truck">
    <rect x="3" y="12" width="26" height="22" rx="2" className={Y} />
    <path d="M29 18h8l7 8v8H29z" className={W} />
    <circle cx="14" cy="35" r="4.5" className={W} />
    <circle cx="36" cy="35" r="4.5" className={W} />
  </Svg>,
  // Unloading and reassembly: sofa
  <Svg key="sofa">
    <rect x="9" y="12" width="30" height="16" rx="4" className={Y} />
    <path
      d="M4 24a3 3 0 0 1 6 0v6h28v-6a3 3 0 0 1 6 0v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"
      className={W}
    />
    <path d="M10 36v4M38 36v4" />
  </Svg>,
  // Unpacking: open box
  <Svg key="unpack">
    <path d="M8 24h32v14a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2z" className={Y} />
    <path d="M8 24 4 16h14l2 8zM40 24l4-8H30l-2 8z" className={W} />
    <path d="M24 4v6M15 6l2 5M33 6l-2 5" />
  </Svg>,
];
