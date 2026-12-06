import Image from "next/image";

import { cn } from "@/lib/utils";

/* Full class names so Tailwind can see them. */
const ratios = {
  "16/9": "aspect-video",
  "3/2": "aspect-3/2",
  "4/3": "aspect-4/3",
  "1/1": "aspect-square",
  "3/4": "aspect-3/4",
  "4/5": "aspect-4/5",
} as const;

const tones = {
  /** On white. */
  neutral: "border-secondary/25 bg-neutral text-secondary/70",
  /** On neutral or grey sections. */
  white: "border-secondary/25 bg-white text-secondary/70",
  /** On dark bands. */
  dark: "border-white/25 bg-white/10 text-white/70",
  /** On yellow. */
  yellow: "border-secondary/30 bg-secondary/10 text-secondary/75",
};

export type ImagePlaceholderProps = {
  /** Aspect ratio of the box. The same ratio is kept when the real image replaces it. */
  ratio: keyof typeof ratios;
  /** Short slot name shown next to the ratio, e.g. "Hero image". */
  slot?: string;
  /** Intended alt text. Kept in `data-alt` and used as the alt when `image` is set. */
  alt: string;
  tone?: keyof typeof tones;
  /** Set this to swap the placeholder for the real picture. The box keeps its ratio. */
  image?: { src: string };
  /** Above the fold (hero) image: load it first. Only used with `image`. */
  eager?: boolean;
  sizes?: string;
  className?: string;
};

/**
 * Image slot with a fixed aspect ratio. Renders a plain placeholder (ratio and slot name
 * only) until `image` is given. Same idea as `MediaBox`, but without the icon and the long
 * caption, and with `data-alt` so the final alt text travels with the slot.
 */
export function ImagePlaceholder({
  ratio,
  slot,
  alt,
  tone = "neutral",
  image,
  eager = false,
  sizes = "(min-width: 1024px) 560px, 100vw",
  className,
}: ImagePlaceholderProps) {
  const box = cn(
    "relative w-full overflow-hidden rounded-2xl",
    ratios[ratio],
    className,
  );

  if (image) {
    return (
      <div className={box}>
        <Image
          src={image.src}
          alt={alt}
          fill
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
          sizes={sizes}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      data-image-placeholder=""
      data-alt={alt}
      data-ratio={ratio.replace("/", ":")}
      className={cn(box, "border", tones[tone])}
    >
      <div className="absolute inset-0 grid place-content-center gap-1 p-4 text-center">
        {slot && <span className="text-sm font-semibold">{slot}</span>}
        <span className="text-base font-bold">{ratio.replace("/", ":")}</span>
      </div>
    </div>
  );
}
