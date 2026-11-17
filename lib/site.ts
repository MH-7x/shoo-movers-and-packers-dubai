export const siteConfig = {
  name: "SHOO Movers and Packers",
  /** Shown on the call button. */
  phoneDisplay: "054 1889225",
  email: "shoomoversandpackers@gmail.com",
  serviceArea: "Serve Dubai and Overall UAE",
  copyrightYear: 2026,
  /**
   * Public site URL, e.g. https://www.example.com (no trailing slash).
   * Set NEXT_PUBLIC_SITE_URL in .env / your host. Used for metadataBase,
   * canonical URLs and structured data.
   */
  url: process.env.NEXT_PUBLIC_SITE_URL,
  /** Social profile URLs. "#" until the real ones exist. */
  social: {
    facebook: "#",
    instagram: "#",
    twitter: "#",
  },
  phone: "+971 54 188 9225",
  whatsapp: "+971 54 188 9225",
  whatsappMessage: "I Come From Your Website and I Moving Service!",
} as const;

export function toTelHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function toWhatsAppHref(phone: string, message?: string): string {
  const digits = phone.replace(/\D/g, "");
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits}${text}`;
}
