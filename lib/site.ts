export const siteConfig = {
  name: "SHOO Movers and Packers",
  /**
   * The ONE display format for the number, used everywhere a human reads it
   * (header, mobile menu, hero CTA, quote band). Must stay byte-identical to
   * BUSINESS.phoneDisplay in lib/constants.ts: inconsistent NAP formatting
   * costs local search visibility.
   */
  phoneDisplay: "+971541889225",
  email: "shoomoversandpackers@gmail.com",
  serviceArea: "Serve Dubai and Overall UAE",
  copyrightYear: 2026,
  gtmId: "GTM-5CWSDQG2",
  /**
   * Public site URL, e.g. https://www.example.com (no trailing slash).
   * Set SITE_URL in .env / your host. Used for metadataBase,
   * canonical URLs and structured data.
   */
  url: process.env.SITE_URL,
  /**
   * Social profile URLs. Leave a profile as "#" and SocialLinks omits its icon
   * rather than shipping a dead link; put the real URL here and it reappears.
   * Keep these in step with BUSINESS.socialLinks in lib/constants.ts, which
   * feeds schema.org `sameAs`.
   */
  social: {
    facebook: "https://www.facebook.com/shoomoversandpackers",
    instagram: "https://www.instagram.com/shoo_movers_and_packers/",
    twitter: "https://twitter.com/shoo_movers",
  },
  phone: "+971541889225",
  whatsapp: "+971541889225",
  whatsappMessage:
    "Hi SHOO Movers, I found you on your website and I would like a quote for my move.",
} as const;

export function toTelHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function toWhatsAppHref(phone: string, message?: string): string {
  const digits = phone.replace(/\D/g, "");
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits}${text}`;
}
