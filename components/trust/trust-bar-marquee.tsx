import { cn } from "@/lib/utils";
import { defaultTrustItems, type TrustBarProps } from "./trust-items";

/* Trust ticker: slim brand-yellow strip, endless slow scroll, soft faded
   edges. The second copy is hidden from assistive tech; motion stops on
   hover and for reduced-motion users (who get a scrollable row instead). */
export function TrustBarMarquee({
  items = defaultTrustItems,
  className,
}: TrustBarProps) {
  const list = (hidden?: boolean) => (
    <ul
      aria-hidden={hidden}
      className="flex shrink-0 items-center gap-12 pr-12"
    >
      {items.map((item) => (
        <li
          key={item.id}
          className="flex items-center gap-12 text-sm font-semibold whitespace-nowrap text-secondary sm:text-[0.9375rem]"
        >
          <span className="flex items-center gap-2.5">
            <span aria-hidden className="[&>svg]:size-[1.125rem]">
              {item.icon}
            </span>
            <span className="[&_strong]:font-extrabold">{item.text}</span>
          </span>
          <span aria-hidden className="size-1 rounded-full bg-secondary/40" />
        </li>
      ))}
    </ul>
  );

  return (
    <section
      aria-label="Why customers trust SHOO Movers and Packers"
      className={cn("bg-primary py-3.5 sm:py-4", className)}
    >
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)] motion-reduce:overflow-x-auto motion-reduce:[mask-image:none]">
        <div className="flex w-max animate-[marquee_40s_linear_infinite] hover:[animation-play-state:paused] motion-reduce:animate-none">
          {list()}
          {list(true)}
        </div>
      </div>
    </section>
  );
}
