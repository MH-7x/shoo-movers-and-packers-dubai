import {
  BUSINESS,
  SITE_URL,
  OPENING_HOURS,
  UAE_AREA,
  DUBAI_AREA,
  SERVICE_AREAS,
  SERVICE_OFFERS,
  SERVICE_LOCATIONS,
} from "./constants";

/* =========================================================
   URL HELPERS & ENTITY IDS
========================================================= */

export const abs = (path: string): string => new URL(path, `${SITE_URL}/`).href;

export const pageUrl = (path: string): string => {
  const url = new URL(path, `${SITE_URL}/`);

  url.hash = "";
  url.search = "";

  url.pathname = url.pathname.replace(/\/+$/, "") || "/";

  return url.href;
};

export const SCHEMA_IDS = {
  organization: `${SITE_URL}/#organization`,
  website: `${SITE_URL}/#website`,
  logo: `${SITE_URL}/#logo`,
  founder: `${SITE_URL}/#founder`,
  catalog: `${SITE_URL}/#offer-catalog`,
  contact: `${SITE_URL}/#customer-service`,
} as const;

const ref = (id: string) => ({
  "@id": id,
});

/**
 * Single builder for every Service node, so the catalog entry in rootSchema()
 * and the page-level node in pageSchema() can never drift apart.
 */
const serviceNode = ({
  url,
  name,
  serviceType,
  areaServed,
  extra = {},
}: {
  url: string;
  name: string;
  serviceType: string;
  areaServed: AreaServed;
  extra?: Record<string, unknown>;
}): SchemaNode => ({
  "@type": "Service",
  "@id": `${url}#service`,

  name,
  serviceType,
  url,

  provider: ref(SCHEMA_IDS.organization),

  areaServed,

  ...extra,
});

/* =========================================================
   TYPES
========================================================= */

export type SchemaNode = Record<string, unknown>;

export type SchemaGraph = {
  "@context": "https://schema.org";
  "@graph": SchemaNode[];
};

export type GeoArea = {
  "@type": "Country" | "AdministrativeArea" | "City" | "Place";
  name: string;
  containedInPlace?: GeoArea;
};

export type AreaServed = string | GeoArea | readonly (string | GeoArea)[];

export type FAQ = readonly [question: string, answer: string];

export type Breadcrumb = readonly [name: string, path: string];

export type ServiceSchemaArgs = {
  name: string;
  serviceType: string;
  description: string;
  areaServed?: AreaServed;
};

export type PageSchemaArgs = {
  path: string;
  title: string;
  description: string;

  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;

  pageType?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";

  crumbs?: readonly Breadcrumb[];

  service?: ServiceSchemaArgs;
  faqs?: readonly FAQ[];

  extra?: readonly SchemaNode[];
  webPageExtra?: Record<string, unknown>;
};

/* =========================================================
   ROOT SCHEMA
========================================================= */

export function rootSchema(): SchemaGraph {
  return {
    "@context": "https://schema.org",

    "@graph": [
      /* COMPANY */

      {
        "@type": "MovingCompany",
        "@id": SCHEMA_IDS.organization,

        name: BUSINESS.name,
        legalName: BUSINESS.legalName,

        url: pageUrl("/"),
        description: BUSINESS.description,

        foundingDate: BUSINESS.foundingDate,

        founder: ref(SCHEMA_IDS.founder),

        logo: ref(SCHEMA_IDS.logo),
        image: ref(SCHEMA_IDS.logo),

        telephone: BUSINESS.telephone,
        email: BUSINESS.email,

        openingHoursSpecification: [OPENING_HOURS],

        currenciesAccepted: BUSINESS.currency,

        areaServed: SERVICE_AREAS,

        contactPoint: [ref(SCHEMA_IDS.contact)],

        hasOfferCatalog: ref(SCHEMA_IDS.catalog),

        ...(BUSINESS.socialLinks.length > 0
          ? { sameAs: BUSINESS.socialLinks }
          : {}),
      },

      /* COMPANY LOGO */

      {
        "@type": "ImageObject",
        "@id": SCHEMA_IDS.logo,

        url: abs(BUSINESS.logo.path),
        contentUrl: abs(BUSINESS.logo.path),

        caption: BUSINESS.name,

        width: BUSINESS.logo.width,
        height: BUSINESS.logo.height,
      },

      /* FOUNDER */

      {
        "@type": "Person",
        "@id": SCHEMA_IDS.founder,

        name: BUSINESS.founder,
        jobTitle: "Founder and Owner",

        worksFor: ref(SCHEMA_IDS.organization),
      },

      /* CUSTOMER SUPPORT */

      {
        "@type": "ContactPoint",
        "@id": SCHEMA_IDS.contact,

        telephone: BUSINESS.telephone,
        email: BUSINESS.email,

        contactType: "customer service",

        areaServed: UAE_AREA,

        availableLanguage: BUSINESS.availableLanguages,

        hoursAvailable: OPENING_HOURS,
      },

      /* SERVICE CATALOG */

      {
        "@type": "OfferCatalog",
        "@id": SCHEMA_IDS.catalog,

        name: "Moving, Packing and Storage Services",

        itemListElement: SERVICE_OFFERS.map(([path, name, serviceType]) => ({
          "@type": "Offer",
          "@id": `${pageUrl(path)}#offer`,

          url: pageUrl(path),

          offeredBy: ref(SCHEMA_IDS.organization),

          itemOffered: serviceNode({
            url: pageUrl(path),
            name,
            serviceType,
            areaServed: DUBAI_AREA,
          }),
        })),
      },

      /* WEBSITE */

      {
        "@type": "WebSite",
        "@id": SCHEMA_IDS.website,

        url: pageUrl("/"),

        name: BUSINESS.name,

        publisher: ref(SCHEMA_IDS.organization),

        inLanguage: BUSINESS.language,
      },
    ],
  };
}

/* =========================================================
   PAGE SCHEMA
========================================================= */

export function pageSchema({
  path,
  title,
  description,

  image,
  imageAlt,
  imageWidth,
  imageHeight,

  pageType = "WebPage",

  crumbs = [],
  service,
  faqs = [],

  extra = [],
  webPageExtra = {},
}: PageSchemaArgs): SchemaGraph {
  const url = pageUrl(path);

  const isHome = url === pageUrl("/");

  const ids = {
    webpage: `${url}#webpage`,
    breadcrumb: `${url}#breadcrumb`,
    service: `${url}#service`,
    faq: `${url}#faq`,
    image: `${url}#primaryimage`,
  };

  /* BREADCRUMB TRAIL */

  const trail: Breadcrumb[] = [
    ["Home", "/"],
    ...crumbs.filter(([, crumbPath]) => pageUrl(crumbPath) !== pageUrl("/")),
  ];

  // Ensure the current page is the final breadcrumb.
  if (!isHome && pageUrl(trail[trail.length - 1][1]) !== url) {
    trail.push([title, path]);
  }

  const hasBreadcrumb = !isHome && trail.length >= 2;

  /* FAQ QUESTIONS */

  const validFaqs = faqs.filter(
    ([question, answer]) => question.trim() && answer.trim(),
  );

  const hasFaqs = validFaqs.length > 0;

  const questions = validFaqs.map(([question, answer], index) => ({
    "@type": "Question",
    "@id": `${url}#question-${index + 1}`,

    name: question,

    acceptedAnswer: {
      "@type": "Answer",
      text: answer,
    },
  }));

  /* MAIN WEBPAGE ENTITY */

  const webpage: SchemaNode = {
    ...webPageExtra,

    "@type": pageType,

    "@id": ids.webpage,

    url,
    name: title,
    description,

    isPartOf: ref(SCHEMA_IDS.website),

    about: service ? ref(ids.service) : ref(SCHEMA_IDS.organization),

    publisher: ref(SCHEMA_IDS.organization),

    inLanguage: BUSINESS.language,

    ...(hasBreadcrumb
      ? {
          breadcrumb: ref(ids.breadcrumb),
        }
      : {}),

    ...(image
      ? {
          primaryImageOfPage: ref(ids.image),
        }
      : {}),

    ...(service
      ? {
          mainEntity: ref(ids.service),
        }
      : {}),
  };

  const graph: SchemaNode[] = [webpage];

  /* PRIMARY PAGE IMAGE */

  if (image) {
    graph.push({
      "@type": "ImageObject",
      "@id": ids.image,

      url: abs(image),
      contentUrl: abs(image),

      ...(imageAlt ? { caption: imageAlt } : {}),

      ...(imageWidth ? { width: imageWidth } : {}),

      ...(imageHeight ? { height: imageHeight } : {}),
    });
  }

  /* BREADCRUMB SCHEMA */

  if (hasBreadcrumb) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": ids.breadcrumb,

      itemListElement: trail.map(([name, crumbPath], index) => ({
        "@type": "ListItem",

        position: index + 1,

        name,
        item: pageUrl(crumbPath),
      })),
    });
  }

  /* SERVICE SCHEMA */

  if (service) {
    graph.push(
      serviceNode({
        url,
        name: service.name,
        serviceType: service.serviceType,
        areaServed: service.areaServed ?? DUBAI_AREA,
        extra: {
          description: service.description,
          mainEntityOfPage: ref(ids.webpage),
          hoursAvailable: OPENING_HOURS,
          ...(image ? { image: ref(ids.image) } : {}),
        },
      }),
    );
  }

  /* FAQ SCHEMA (separate node, mirrors the visible FAQ section) */

  if (hasFaqs) {
    graph.push({
      "@type": "FAQPage",
      "@id": ids.faq,

      isPartOf: ref(ids.webpage),

      mainEntity: questions,
    });
  }

  /* ADDITIONAL SCHEMA ENTITIES */

  graph.push(...extra);

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

/* =========================================================
   SERVICE PAGE HELPER
========================================================= */

export type ServicePageArgs = Omit<
  PageSchemaArgs,
  "path" | "service" | "pageType"
> & {
  path: (typeof SERVICE_OFFERS)[number][0];
  serviceDescription?: string;
  areaServed?: AreaServed;
};

export function servicePageSchema({
  path,
  serviceDescription,
  areaServed = DUBAI_AREA,
  ...args
}: ServicePageArgs): SchemaGraph {
  const entry = SERVICE_OFFERS.find(([servicePath]) => servicePath === path);

  if (!entry) {
    throw new Error(`Unknown service path: ${path}`);
  }

  const [, name, serviceType] = entry;

  return pageSchema({
    ...args,

    path,

    pageType: "WebPage",

    crumbs: args.crumbs ?? [[name, path]],

    service: {
      name,
      serviceType,

      description: serviceDescription ?? args.description,

      areaServed,
    },
  });
}

/* =========================================================
   LOCATION PAGE HELPER
========================================================= */

export type LocationPageArgs = Omit<
  PageSchemaArgs,
  "path" | "service" | "pageType"
> & {
  path: (typeof SERVICE_LOCATIONS)[number]["path"];
  serviceDescription?: string;
};

export function locationPageSchema({
  path,
  serviceDescription,
  ...args
}: LocationPageArgs): SchemaGraph {
  const location = SERVICE_LOCATIONS.find((item) => item.path === path);

  if (!location) {
    throw new Error(`Unknown location path: ${path}`);
  }

  const name = location.label;

  return pageSchema({
    ...args,

    path,

    pageType: "WebPage",

    crumbs: args.crumbs ?? [[name, path]],

    service: {
      name,

      serviceType: "Moving and Packing Services",

      description: serviceDescription ?? args.description,

      areaServed: location.area,
    },
  });
}
