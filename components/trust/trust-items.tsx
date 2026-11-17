import type { ReactNode } from "react";
import {
  BadgeCheck,
  Headset,
  ReceiptText,
  ShieldCheck,
  Star,
  Truck,
} from "lucide-react";

export type TrustItem = {
  id: string;
  icon: ReactNode;
  /** Free-form markup: use <strong>, <em>, <b>, etc. */
  text: ReactNode;
};

/* Single source of truth for the trust bar.
   Edit the `text` markup freely; pass a different `items` array to override
   it per page. */
export const defaultTrustItems: TrustItem[] = [
  {
    id: "moves",
    icon: <Truck />,
    text: (
      <>
        <strong>1,500+</strong> Successful Moves Completed
      </>
    ),
  },
  {
    id: "rating",
    icon: <Star className="fill-current" />,
    text: (
      <>
        <strong>4.9★</strong> Rated / 500+ Reviews
      </>
    ),
  },
  {
    id: "licensed",
    icon: <BadgeCheck />,
    text: (
      <>
        <strong>Fully</strong> Licensed Company
      </>
    ),
  },
  {
    id: "insured",
    icon: <ShieldCheck />,
    text: (
      <>
        <strong>Cargo & Transit</strong> Insured
      </>
    ),
  },
  {
    id: "quotes",
    icon: <ReceiptText />,
    text: (
      <>
        <strong>Fixed</strong> Moving Quotes
      </>
    ),
  },
  {
    id: "support",
    icon: <Headset />,
    text: (
      <>
        <strong>24/7</strong> Customer Support
      </>
    ),
  },
];

export type TrustBarProps = {
  items?: TrustItem[];
  className?: string;
};
