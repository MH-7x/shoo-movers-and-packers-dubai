import { Svg, W, Y, stepIcons } from "@/components/included/included-icons";

/** Two-tone icons for the six process steps, in order. */
export const processIcons = [
  // 1. Tell us about your move: checklist
  <Svg key="tell">
    <rect x="10" y="8" width="28" height="34" rx="3" className={Y} />
    <rect x="17" y="4" width="14" height="8" rx="2" className={W} />
    <path d="M17 22h14M17 29h14M17 36h8" />
  </Svg>,
  // 2. Survey and fixed quote: house with magnifier
  <Svg key="survey">
    <path d="M6 22 24 7l18 15v18a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z" className={Y} />
    <circle cx="22" cy="26" r="7" className={W} />
    <path d="m27 31 7 7" />
  </Svg>,
  stepIcons[0], // 3. Packing and loading: box
  stepIcons[2], // 4. Safe transportation: truck
  stepIcons[3], // 5. Unloading and reassembly: sofa
  stepIcons[4], // 6. Unpacking and final setup: open box
];
