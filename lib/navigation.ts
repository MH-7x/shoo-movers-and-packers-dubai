/**
 * Site navigation. Every href is "#" for now — swap in real routes when the
 * pages exist. Header, mobile menu and footer all read from here.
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
  { label: "Movers in Dubai", href: "#" },
  { label: "Movers in Sharjah", href: "/movers-in-sharjah" },
  { label: "Movers in Ajman", href: "/movers-in-ajman" },
  { label: "Movers in Abu Dhabi", href: "/movers-and-packers-in-abu-dhabi" },
  { label: "Movers in Ras Al Khaimah", href: "/movers-in-ras-al-khaimah" },
  { label: "Movers in Al Ain", href: "/movers-in-al-ain" },
  { label: "Movers in Fujairah", href: "/movers-in-fujairah" },
  { label: "Movers in Umm Al Quwain", href: "#" },
];

export const footerResources: NavItem[] = [
  { label: "About Us", href: "/about-us" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Blogs", href: "#" },
  { label: "FAQs", href: "#" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "#" },
];

/** Header navigation. Services and Locations reuse the footer lists. */
export const mainNav: NavItem[] = [
  { label: "About Us", href: "/about-us" },
  { label: "Services", href: "#", children: footerServices },
  { label: "Locations", href: "#", children: footerLocations },
  { label: "Blogs", href: "#" },
  { label: "Contact Us", href: "/contact-us" },
];
