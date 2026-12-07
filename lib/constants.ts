import { siteConfig } from "./site";

export const SITE_URL = (
  siteConfig.url || "https://shoomoversandpackersdubai.com"
).replace(/\/+$/, "");

export const BUSINESS = {
  name: "SHOO Movers and Packers",
  legalName: "SHOO Movers and Packers",

  description:
    "SHOO Movers and Packers is a licensed and insured moving company in Dubai, United Arab Emirates, operating since 2020. The company provides professional local, house, apartment, villa, office and furniture moving, packing and unpacking, and storage solutions across Dubai and all seven UAE emirates, with 24/7 customer support and transparent, all-inclusive quotations.",

  foundingDate: "2020",
  founder: "Muhammad Suliman",

  telephone: "+971541889225",
  phoneDisplay: "+971541889225",
  email: "shoomoversandpackers@gmail.com",

  whatsappHref: "https://wa.me/971541889225",
  phoneHref: "tel:+971541889225",
  emailHref: "mailto:shoomoversandpackers@gmail.com",

  currency: "AED",
  language: "en-AE",

  availableLanguages: ["en", "ar", "ur", "hi", "ps"],

  logo: {
    path: "/logo-sqaure.png",
    width: 700,
    height: 700,
  },

  /**
   * schema.org `sameAs`: profiles that verifiably belong to this business.
   *
   * Empty until the real profile URLs are confirmed. A `sameAs` entry that
   * 404s actively harms entity verification, so a guessed handle is worse than
   * no handle. Add the real URLs here and to siteConfig.social in lib/site.ts.
   */
  socialLinks: [] as readonly string[],
} as const;

export const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;

export const OPENING_HOURS = {
  "@type": "OpeningHoursSpecification",
  dayOfWeek: DAYS,
  opens: "00:00",
  closes: "23:59",
} as const;

export const UAE_AREA = {
  "@type": "Country",
  name: "United Arab Emirates",
} as const;

export const emirateArea = (name: string) => ({
  "@type": "AdministrativeArea" as const,
  name,
  containedInPlace: UAE_AREA,
});

export const DUBAI_AREA = emirateArea("Dubai");

export const ABU_DHABI_AREA = emirateArea("Abu Dhabi");

export const AL_AIN_AREA = {
  "@type": "City",
  name: "Al Ain",
  containedInPlace: ABU_DHABI_AREA,
} as const;

export const SERVICE_AREAS = [
  DUBAI_AREA,
  ABU_DHABI_AREA,
  emirateArea("Sharjah"),
  emirateArea("Ajman"),
  emirateArea("Ras Al Khaimah"),
  emirateArea("Fujairah"),
  emirateArea("Umm Al Quwain"),
  AL_AIN_AREA,
  UAE_AREA,
] as const;

export const SERVICE_OFFERS = [
  ["/local-movers-in-dubai", "Local Movers in Dubai", "Local Moving"],
  ["/house-movers-in-dubai", "House Movers in Dubai", "House Moving"],
  [
    "/furniture-movers-in-dubai",
    "Furniture Movers in Dubai",
    "Furniture Moving",
  ],
  ["/office-movers-in-dubai", "Office Movers in Dubai", "Office Moving"],
  [
    "/apartment-movers-in-dubai",
    "Apartment Movers in Dubai",
    "Apartment Moving",
  ],
  ["/villa-movers-in-dubai", "Villa Movers in Dubai", "Villa Moving"],
  [
    "/furniture-storage-in-dubai",
    "Furniture Storage in Dubai",
    "Furniture Storage",
  ],
] as const;

export const SERVICE_LOCATIONS = [
  {
    path: "/movers-and-packers-in-abu-dhabi",
    name: "Abu Dhabi",
    label: "Movers in Abu Dhabi",
    area: ABU_DHABI_AREA,
  },
  {
    path: "/movers-in-ajman",
    name: "Ajman",
    label: "Movers in Ajman",
    area: emirateArea("Ajman"),
  },
  {
    path: "/movers-in-al-ain",
    name: "Al Ain",
    label: "Movers in Al Ain",
    area: AL_AIN_AREA,
  },
  {
    path: "/movers-in-dubai",
    name: "Dubai",
    label: "Movers in Dubai",
    area: DUBAI_AREA,
  },
  {
    path: "/movers-in-fujairah",
    name: "Fujairah",
    label: "Movers in Fujairah",
    area: emirateArea("Fujairah"),
  },
  {
    path: "/movers-in-ras-al-khaimah",
    name: "Ras Al Khaimah",
    label: "Movers in Ras Al Khaimah",
    area: emirateArea("Ras Al Khaimah"),
  },
  {
    path: "/movers-in-sharjah",
    name: "Sharjah",
    label: "Movers in Sharjah",
    area: emirateArea("Sharjah"),
  },
  {
    path: "/movers-in-umm-al-quwain",
    name: "Umm Al Quwain",
    label: "Movers in Umm Al Quwain",
    area: emirateArea("Umm Al Quwain"),
  },
] as const;
