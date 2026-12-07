/**
 * Site navigation. Header, mobile menu and footer all read from here.
 *
 * Every href must point at a route that exists: these lists render as ordinary
 * focusable links, so a placeholder "#" is indistinguishable from a working
 * link to anyone using the site. The route count in app/sitemap.ts is the check.
 */
export type NavItem = {
  label: string;
  href: string;
  /** Dropdown (desktop) / accordion (mobile) entries. */
  children?: NavItem[];
};

export const footerServices: NavItem[] = [
  { label: "Local Movers", href: "/local-movers-in-dubai" },
  { label: "House Movers", href: "/house-movers-in-dubai" },
  { label: "Villa Movers", href: "/villa-movers-in-dubai" },
  { label: "Apartment Movers", href: "/apartment-movers-in-dubai" },
  { label: "Furniture Movers", href: "/furniture-movers-in-dubai" },
  { label: "Furniture Storage", href: "/furniture-storage-in-dubai" },
  { label: "Office Movers", href: "/office-movers-in-dubai" },
];

export const footerLocations: NavItem[] = [
  { label: "Movers in Dubai", href: "/movers-in-dubai" },
  { label: "Movers in Sharjah", href: "/movers-in-sharjah" },
  { label: "Movers in Ajman", href: "/movers-in-ajman" },
  { label: "Movers in Abu Dhabi", href: "/movers-and-packers-in-abu-dhabi" },
  { label: "Movers in Ras Al Khaimah", href: "/movers-in-ras-al-khaimah" },
  { label: "Movers in Al Ain", href: "/movers-in-al-ain" },
  { label: "Movers in Fujairah", href: "/movers-in-fujairah" },
  { label: "Movers in Umm Al Quwain", href: "/movers-in-umm-al-quwain" },
];

export const footerResources: NavItem[] = [
  { label: "About Us", href: "/about-us" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Blogs", href: "/blog" },
  { label: "FAQs", href: "/faqs" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
];

/** Header navigation. Services and Locations reuse the footer lists. */
export const mainNav: NavItem[] = [
  { label: "About Us", href: "/about-us" },
  { label: "Services", href: "/local-movers-in-dubai", children: footerServices },
  { label: "Locations", href: "/movers-in-dubai", children: footerLocations },
  { label: "Blogs", href: "/blog" },
  { label: "Contact Us", href: "/contact-us" },
];
