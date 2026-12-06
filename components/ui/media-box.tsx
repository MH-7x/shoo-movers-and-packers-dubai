import { Image as ImageIcon } from "lucide-react";
import Image from "next/image";

import { cn } from "@/lib/utils";

/* Full class names so Tailwind can see them. */
const ratios = {
  "16/9": "aspect-video",
  "3/2": "aspect-3/2",
  "4/3": "aspect-4/3",
  "1/1": "aspect-square",
  "4/5": "aspect-4/5",
} as const;

const lgRatios = {
  "16/9": "lg:aspect-video",
  "3/2": "lg:aspect-3/2",
  "4/3": "lg:aspect-4/3",
  "1/1": "lg:aspect-square",
  "4/5": "lg:aspect-4/5",
} as const;

const tones = {
  /** On white. */
  neutral: "border-secondary/25 bg-neutral text-secondary/60",
  /** On grey or neutral cards. */
  white: "border-secondary/25 bg-white text-secondary/60",
  /** On dark bands. */
  dark: "border-white/25 bg-white/10 text-white/60",
  /** On yellow. */
  yellow: "border-secondary/30 bg-secondary/10 text-secondary/70",
};

type MediaBoxProps = {
  /** Aspect ratio of the box. */
  ratio: keyof typeof ratios;
  /** Different ratio from the `lg` breakpoint up. */
  lgRatio?: keyof typeof lgRatios;
  /** What the final photo should show. Only displayed on the placeholder. */
  label?: string;
  tone?: keyof typeof tones;
  /** Set this to swap the placeholder for the real photo. The box keeps its ratio. */
  image?: { src: string; alt: string };
  /** For the above-the-fold image (the hero): load it first. */
  eager?: boolean;
  sizes?: string;
  className?: string;
};

/** Image slot with a fixed aspect ratio. Renders a placeholder until `image` is given. */
export function MediaBox({
  ratio,
  lgRatio,
  label,
  tone = "neutral",
  image,
  eager = false,
  sizes = "(min-width: 1024px) 560px, 100vw",
  className,
}: MediaBoxProps) {
  return (
    <div
      aria-hidden={image ? undefined : true}
      className={cn(
        "relative w-full overflow-hidden rounded-2xl",
        ratios[ratio],
        lgRatio && lgRatios[lgRatio],
        !image && `border-2 border-dashed ${tones[tone]}`,
        className,
      )}
    >
      {image ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
          sizes={sizes}
          className="object-cover"
        />
      ) : (
        <div className="absolute inset-0 grid place-content-center justify-items-center gap-2 p-4 text-center">
          <ImageIcon className="size-8" />
          <span className="text-sm font-semibold">
            {label} · {ratio.replace("/", ":")}
            {lgRatio && ` (${lgRatio.replace("/", ":")} on desktop)`}
          </span>
        </div>
      )}
    </div>
  );
}
