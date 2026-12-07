import Link from "next/link";
import type { ComponentPropsWithRef, ReactNode } from "react";

import { cn } from "@/lib/utils";
import { siteConfig, toTelHref, toWhatsAppHref } from "@/lib/site";

/**
 * Each variant carries its OWN border colour. Do not move a border-* class into
 * baseStyles: cn() is a plain join with no Tailwind conflict resolution, so two
 * competing border-colour utilities are resolved by stylesheet order, not by
 * class order, and the variant silently loses.
 */
export const buttonVariants = {
  /** Yellow. The default. */
  primary: "border-transparent bg-primary text-secondary hover:bg-primary-hover",
  /** Black with yellow text. */
  secondary: "border-transparent bg-secondary text-primary hover:bg-secondary-hover",
  /** White with a yellow border. */
  outline: "border-primary bg-white text-secondary hover:bg-primary/25",
  /** Light grey ("white / neutral"). */
  neutral: "border-transparent bg-neutral text-secondary hover:bg-neutral-hover",
  /** Charcoal with white text (header call button). */
  dark: "border-transparent bg-dark text-white hover:bg-dark-hover",
  /** WhatsApp green with white text (header WhatsApp button). */
  whatsapp: "border-transparent bg-whatsapp text-white hover:bg-whatsapp-hover",
} as const;

export const buttonSizes = {
  /** 32px tall, used in the header top bar. */
  xs: "h-8 gap-2 px-4 text-[0.9375rem] rounded-button-sm",
  sm: "h-9 gap-1.5 px-3.5 text-sm rounded-button-sm",
  md: "h-[42px] gap-2 px-5 text-[0.9375rem] rounded-button",
  lg: "h-12 gap-2.5 px-6 text-base rounded-button-lg",
} as const;

export type ButtonVariant = keyof typeof buttonVariants;
export type ButtonSize = keyof typeof buttonSizes;

const baseStyles =
  "inline-flex shrink-0 cursor-pointer select-none items-center justify-center " +
  "border-2 text-center font-semibold whitespace-nowrap " +
  "transition-[background-color,transform] duration-150 " +
  "motion-safe:active:scale-[0.98] " +
  "disabled:pointer-events-none disabled:opacity-50";

export function buttonClasses({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
} = {}) {
  return cn(
    baseStyles,
    buttonVariants[variant],
    buttonSizes[size],
    fullWidth && "w-full",
    className,
  );
}

/* -------------------------------------------------------------------------
   Props
   ---------------------------------------------------------------------- */

type StyleProps = {
  /** Visual style. Default: "primary". */
  variant?: ButtonVariant;
  /** Button size. Default: "md". */
  size?: ButtonSize;
  /** Stretch to the full width of the parent. */
  fullWidth?: boolean;
  /** An icon element, e.g. <Phone />. It is hidden from screen readers. */
  icon?: ReactNode;
  /** Which side of the label the icon sits on. Default: "left". */
  iconPosition?: "left" | "right";
  className?: string;
};

/** Either visible text, or an icon with an accessible name. */
type ContentProps =
  | { children: ReactNode }
  | { children?: undefined; icon: ReactNode; "aria-label": string };

type NativeButton = Omit<
  ComponentPropsWithRef<"button">,
  keyof StyleProps | "children" | "aria-label"
>;
type NativeAnchor = Omit<
  ComponentPropsWithRef<"a">,
  keyof StyleProps | "children" | "href" | "aria-label"
>;

type PlainButtonProps = StyleProps &
  NativeButton & {
    action?: undefined;

    type?: "button" | "submit" | "reset";
  } & ContentProps & { "aria-label"?: string };

type LinkButtonProps = StyleProps &
  NativeAnchor & {
    action: "link";
    href: string;

    newTab?: boolean;
  } & ContentProps & { "aria-label"?: string };

type CallButtonProps = StyleProps &
  NativeAnchor & {
    action: "call";
    phone?: string;
  } & ContentProps & { "aria-label"?: string };

/** action="whatsapp": a wa.me link. Uses siteConfig.whatsapp unless `phone` is given. */
type WhatsAppButtonProps = StyleProps &
  NativeAnchor & {
    action: "whatsapp";
    phone?: string;
    /** Pre-filled chat message. */
    message?: string;
  } & ContentProps & { "aria-label"?: string };

export type ButtonProps =
  | PlainButtonProps
  | LinkButtonProps
  | CallButtonProps
  | WhatsAppButtonProps;

const NEW_TAB_HINT = "(opens in a new tab)";

export function Button(props: ButtonProps) {
  const {
    variant,
    size,
    fullWidth,
    icon,
    iconPosition = "left",
    className,
    children,
    ...rest
  } = props;

  const classes = buttonClasses({ variant, size, fullWidth, className });

  const iconNode = icon ? (
    <span
      aria-hidden="true"
      className="inline-flex shrink-0 items-center [&>svg]:size-[1.25em]"
    >
      {icon}
    </span>
  ) : null;

  const renderContent = (extra?: ReactNode) => (
    <>
      {iconPosition === "left" && iconNode}
      {children}
      {iconPosition === "right" && iconNode}
      {extra}
    </>
  );

  /* ---- Plain <button> ---- */
  if (rest.action === undefined) {
    const { action, type = "button", ...native } = rest;
    void action;
    return (
      <button type={type} className={classes} {...native}>
        {renderContent()}
      </button>
    );
  }

  /* ---- Anchor-based actions ---- */
  let href: string;
  let newTab = false;
  let internal = false;
  let native: NativeAnchor;

  if (rest.action === "call") {
    const { action, phone = siteConfig.phone, ...others } = rest;
    void action;
    href = toTelHref(phone);
    native = others;
    // The number is normally the visible label; callers add an aria-label
    // like "Call 054 1889225" so screen readers announce the action.
  } else if (rest.action === "whatsapp") {
    const {
      action,
      phone = siteConfig.whatsapp,
      message = siteConfig.whatsappMessage,
      ...others
    } = rest;
    void action;
    href = toWhatsAppHref(phone, message);
    newTab = true;
    native = others;
  } else {
    const { action, href: linkHref, newTab: forceNewTab, ...others } = rest;
    void action;
    href = linkHref;
    newTab = forceNewTab ?? /^https?:\/\//i.test(linkHref);
    internal = /^[/#]/.test(linkHref) && !newTab;
    native = others;
  }

  const content = renderContent(
    newTab && <span className="sr-only"> {NEW_TAB_HINT}</span>,
  );

  if (internal) {
    return (
      <Link href={href} className={classes} {...native}>
        {content}
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={classes}
      {...(newTab && { target: "_blank", rel: "noopener noreferrer" })}
      {...native}
    >
      {content}
    </a>
  );
}
