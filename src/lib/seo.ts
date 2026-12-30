import type { Metadata } from "next";

export const SITE_URL = "https://insignialiving.in";
export const BRAND_NAME = "Insignia Living";
export const BRAND_PHONE_PRIMARY = "+91-9900091907";
export const BRAND_PHONE_SECONDARY = "+91-9900091908";
export const BRAND_EMAIL = "Hello@insignialiving.in";
export const BRAND_ADDRESS = {
  streetAddress:
    "Sy.no:207, 2nd floor, above ICICI bank, Palm Meadows, Ramagondanahalli, Whitefield",
  addressLocality: "Whitefield, Bengaluru",
  addressRegion: "Karnataka",
  postalCode: "560066",
  addressCountry: "IN",
};
export const BRAND_GEO = {
  latitude: 12.9569,
  longitude: 77.7454,
};
export const BRAND_SAME_AS = [
  "https://www.instagram.com/insignia_living/",
  "https://www.facebook.com/profile.php?id=61592679494854",
  "https://pinterest.com/insignialiving",
];

export const SITE_ROUTES = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" as const, lastModified: "2026-12-30" },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" as const, lastModified: "2026-12-25" },
  { path: "/services", priority: 0.8, changeFrequency: "monthly" as const, lastModified: "2026-12-30" },
  { path: "/portfolio", priority: 0.9, changeFrequency: "weekly" as const, lastModified: "2026-12-29" },
  { path: "/contact", priority: 0.7, changeFrequency: "monthly" as const, lastModified: "2026-12-30" },
  { path: "/cost-calculator", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-30" },
  { path: "/veracasa", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-30" },
  { path: "/restly", priority: 0.8, changeFrequency: "monthly" as const, lastModified: "2026-12-30" },
  { path: "/aristo", priority: 0.8, changeFrequency: "monthly" as const, lastModified: "2026-12-30" },
  { path: "/wardrobe-collections", priority: 0.8, changeFrequency: "monthly" as const, lastModified: "2026-12-25" },
  { path: "/kitchen-collections", priority: 0.8, changeFrequency: "monthly" as const, lastModified: "2026-12-25" },
  { path: "/room-partitions", priority: 0.8, changeFrequency: "monthly" as const, lastModified: "2026-12-25" },
  { path: "/materials-accessories", priority: 0.8, changeFrequency: "monthly" as const, lastModified: "2026-12-30" },
  { path: "/luxury-interiors-bangalore", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-25" },
  { path: "/3bhk-interior-designers-bangalore", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-30" },
  { path: "/turnkey-interior-designers-bangalore", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-30" },
  { path: "/luxury-villa-interiors-bangalore", priority: 0.85, changeFrequency: "monthly" as const, lastModified: "2026-12-25" },
  { path: "/modular-kitchens-bangalore", priority: 0.85, changeFrequency: "monthly" as const, lastModified: "2026-12-30" },
  { path: "/wardrobes-bangalore", priority: 0.85, changeFrequency: "monthly" as const, lastModified: "2026-12-30" },
  { path: "/interior-designers-in-whitefield", priority: 0.95, changeFrequency: "weekly" as const, lastModified: "2026-12-30" },
  { path: "/interior-designers-in-sarjapur-road", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-30" },
  { path: "/interior-designers-in-electronic-city", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-30" },
  { path: "/interior-designers-in-north-bangalore", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-30" },
  { path: "/interior-designers-in-banashankari", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-30" },
  { path: "/2bhk-interior-design-cost", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-30" },
  { path: "/3bhk-interior-design-cost", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-30" },
  { path: "/modular-kitchen-design-and-pricing", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-30" },
  { path: "/luxury-villa-interior-design", priority: 0.9, changeFrequency: "monthly" as const, lastModified: "2026-12-30" },
  { path: "/blog", priority: 0.8, changeFrequency: "weekly" as const, lastModified: "2026-12-30" },
  { path: "/sliding-wardrobe-vs-hinged-wardrobe", priority: 0.75, changeFrequency: "monthly" as const, lastModified: "2026-12-30" },
  { path: "/how-to-design-walk-in-closet", priority: 0.75, changeFrequency: "monthly" as const, lastModified: "2026-12-30" },
  { path: "/glass-wardrobes-pros-cons", priority: 0.75, changeFrequency: "monthly" as const, lastModified: "2026-12-30" },
  { path: "/luxury-kitchen-trends-indian-homes", priority: 0.75, changeFrequency: "monthly" as const, lastModified: "2026-12-30" },
  { path: "/wardrobe-colours-make-bedrooms-look-bigger", priority: 0.75, changeFrequency: "monthly" as const, lastModified: "2026-12-30" },
  { path: "/best-wardrobe-materials-bangalore-weather", priority: 0.75, changeFrequency: "monthly" as const, lastModified: "2026-12-30" },
  { path: "/choose-between-laminate-glass-veneer-wardrobes", priority: 0.75, changeFrequency: "monthly" as const, lastModified: "2026-12-30" },
  { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" as const, lastModified: "2026-12-25" },
  { path: "/terms-of-service", priority: 0.3, changeFrequency: "yearly" as const, lastModified: "2026-12-25" },
];

export function canonicalUrl(path: string): string {
  if (!path || path === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function buildPageMetadata(opts: {
  path: string;
  title: string;
  description: string;
  ogImage?: string;
  ogType?: "website" | "article";
}): Metadata {
  const url = canonicalUrl(opts.path);
  const image = opts.ogImage
    ? opts.ogImage.startsWith("http")
      ? opts.ogImage
      : `${SITE_URL}${opts.ogImage}`
    : `${SITE_URL}/hero/hero-1.webp`;

  return {
    title: opts.title,
    description: opts.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url,
      siteName: BRAND_NAME,
      locale: "en_IN",
      type: opts.ogType ?? "website",
      images: [{ url: image, alt: opts.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
      images: [image],
    },
  };
}

export function getRouteLastModified(path: string): string | undefined {
  const normalized = !path || path === "/" ? "/" : path.startsWith("/") ? path : `/${path}`;
  return SITE_ROUTES.find((r) => r.path === normalized)?.lastModified;
}

export function buildRootGraphSchema() {
  const contactPoints = [
    {
      "@type": "ContactPoint",
      telephone: BRAND_PHONE_PRIMARY,
      contactType: "customer service",
      email: BRAND_EMAIL,
      areaServed: "IN",
      availableLanguage: ["English"],
    },
    {
      "@type": "ContactPoint",
      telephone: BRAND_PHONE_SECONDARY,
      contactType: "sales",
      email: BRAND_EMAIL,
      areaServed: "IN",
      availableLanguage: ["English"],
    },
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: BRAND_NAME,
        alternateName: "Insignia Living by FDC",
        url: `${SITE_URL}/`,
        logo: {
          "@type": "ImageObject",
          "@id": `${SITE_URL}/#logo`,
          url: `${SITE_URL}/images/blacklogo.png`,
          contentUrl: `${SITE_URL}/images/blacklogo.png`,
          width: 3752,
          height: 1042,
          caption: "Insignia Living Logo",
        },
        email: BRAND_EMAIL,
        telephone: BRAND_PHONE_PRIMARY,
        address: {
          "@type": "PostalAddress",
          ...BRAND_ADDRESS,
        },
        contactPoint: contactPoints,
        sameAs: BRAND_SAME_AS,
        foundingDate: "2009",
      },
      {
        "@type": ["HomeAndConstructionBusiness", "LocalBusiness"],
        "@id": `${SITE_URL}/#business`,
        name: BRAND_NAME,
        alternateName: "Insignia Living Whitefield Experience Studio",
        parentOrganization: { "@id": `${SITE_URL}/#organization` },
        description:
          "Luxury interior design studio in Whitefield, Bangalore specializing in turnkey residential interiors, Italian-inspired modular kitchens, custom wardrobes, and bespoke living systems.",
        url: `${SITE_URL}/`,
        telephone: BRAND_PHONE_PRIMARY,
        email: BRAND_EMAIL,
        contactPoint: contactPoints,
        hasMap: `https://www.google.com/maps/dir/?api=1&destination=${BRAND_GEO.latitude},${BRAND_GEO.longitude}`,
        image: {
          "@type": "ImageObject",
          "@id": `${SITE_URL}/#studio-image`,
          url: `${SITE_URL}/hero/hero-1.webp`,
          contentUrl: `${SITE_URL}/hero/hero-1.webp`,
          width: 1344,
          height: 756,
          caption: "Insignia Living Architectural Kitchen & Showroom Standard in Whitefield, Bengaluru",
        },
        logo: { "@id": `${SITE_URL}/#logo` },
        address: {
          "@type": "PostalAddress",
          ...BRAND_ADDRESS,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: BRAND_GEO.latitude,
          longitude: BRAND_GEO.longitude,
        },
        foundingDate: "2009",
        areaServed: [
          { "@type": "City", name: "Bengaluru" },
          { "@type": "Place", name: "Whitefield, Bengaluru" },
          { "@type": "Place", name: "Sarjapur Road, Bengaluru" },
          { "@type": "Place", name: "Electronic City, Bengaluru" },
          { "@type": "Place", name: "Hebbal, Bengaluru" },
          { "@type": "Place", name: "Yelahanka, Bengaluru" },
          { "@type": "Place", name: "Banashankari, Bengaluru" },
          { "@type": "AdministrativeArea", name: "Karnataka" },
        ],
        priceRange: "₹₹₹₹",
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "10:00",
            closes: "19:00",
          },
        ],
        sameAs: BRAND_SAME_AS,
        knowsAbout: [
          "Luxury Interior Design",
          "Turnkey Residential Interiors",
          "Italian-Inspired Modular Kitchens",
          "Aristo Sliding Wardrobes",
          "Walk-in Closets",
          "Architectural Room Partitions",
          "Villa Interior Architecture",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: BRAND_NAME,
        alternateName: "Insignia Living by FDC",
        description:
          "Luxury Interiors & Bespoke Living Systems in Whitefield, Bangalore, India",
        inLanguage: "en-IN",
        publisher: { "@id": `${SITE_URL}/#organization` },
        about: { "@id": `${SITE_URL}/#business` },
      },
    ],
  };
}

function breadcrumbNode(items: Array<{ name: string; path: string }>, pageUrl: string) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function buildBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  const lastPath = items[items.length - 1]?.path || "/";
  return {
    "@context": "https://schema.org",
    ...breadcrumbNode(items, canonicalUrl(lastPath)),
  };
}

export function buildServiceSchema(opts: {
  name: string;
  description: string;
  path: string;
  image?: string;
  areaServed?: string[];
  serviceType?: string;
  brandId?: string;
}) {
  const pageUrl = canonicalUrl(opts.path);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    name: opts.name,
    serviceType: opts.serviceType ?? opts.name,
    description: opts.description,
    url: pageUrl,
    mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
    provider: { "@id": `${SITE_URL}/#business` },
    ...(opts.brandId ? { brand: { "@id": opts.brandId } } : {}),
    areaServed: (opts.areaServed ?? ["Whitefield, Bengaluru", "Bengaluru", "Karnataka"]).map(
      (name) => ({ "@type": "Place", name })
    ),
    ...(opts.image
      ? {
          image: { "@id": `${pageUrl}#primaryimage` },
        }
      : {}),
  };
}

export function buildArticleSchema(opts: {
  headline: string;
  description: string;
  path: string;
  image: string;
  articleSection?: string;
  datePublished?: string;
}) {
  const pageUrl = canonicalUrl(opts.path);
  const dateModified = getRouteLastModified(opts.path);
  return {
    "@context": "https://schema.org",
    "@type": ["BlogPosting", "Article"],
    "@id": `${pageUrl}#article`,
    url: pageUrl,
    headline: opts.headline,
    description: opts.description,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
    image: { "@id": `${pageUrl}#primaryimage` },
    ...(opts.articleSection ? { articleSection: opts.articleSection } : {}),
    ...(opts.datePublished ? { datePublished: opts.datePublished } : {}),
    ...(dateModified ? { dateModified } : {}),
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: "en-IN",
  };
}

export function buildFaqSchema(
  faqs: Array<{ question: string; answer: string }>,
  path?: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    ...(path ? { "@id": `${canonicalUrl(path)}#faq`, isPartOf: { "@id": `${canonicalUrl(path)}#webpage` } } : {}),
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildImageObjectSchema(url: string, caption: string, path?: string) {
  const fullImg = url.startsWith("http") ? url : `${SITE_URL}${url}`;
  return {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    ...(path ? { "@id": `${canonicalUrl(path)}#primaryimage` } : {}),
    url: fullImg,
    contentUrl: fullImg,
    caption,
    representativeOfPage: true,
    inLanguage: "en-IN",
  };
}

export type WebPageSchemaType =
  | "WebPage"
  | ["AboutPage", "WebPage"]
  | ["ContactPage", "WebPage"]
  | ["CollectionPage", "WebPage"];

export function buildPageGraphSchema(opts: {
  path: string;
  name: string;
  description: string;
  pageType?: WebPageSchemaType;
  breadcrumbs: Array<{ name: string; path: string }>;
  image?: string;
  imageCaption?: string;
  service?: {
    name: string;
    description: string;
    areaServed?: string[];
    serviceType?: string;
  };
  article?: {
    headline: string;
    description: string;
    articleSection?: string;
    datePublished?: string;
  };
  brand?: {
    name: string;
    description: string;
    logo: string;
  };
  faqs?: Array<{ question: string; answer: string }>;
  webPageMainEntityId?: string;
  extraNodes?: Array<Record<string, unknown>>;
}) {
  const pageUrl = canonicalUrl(opts.path);
  const dateModified = getRouteLastModified(opts.path);
  const graph: Array<Record<string, unknown>> = [];

  const brandId = opts.brand ? `${pageUrl}#brand` : undefined;
  const imageNode = opts.image
    ? (() => {
        const { "@context": _ctx, ...rest } = buildImageObjectSchema(
          opts.image,
          opts.imageCaption ?? opts.name,
          opts.path
        );
        return rest;
      })()
    : null;

  const mainEntityId =
    opts.webPageMainEntityId ??
    (opts.article
      ? `${pageUrl}#article`
      : opts.service
      ? `${pageUrl}#service`
      : undefined);

  graph.push({
    "@type": opts.pageType ?? "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: opts.name,
    description: opts.description,
    inLanguage: "en-IN",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#business` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
    ...(imageNode ? { primaryImageOfPage: { "@id": `${pageUrl}#primaryimage` } } : {}),
    ...(mainEntityId ? { mainEntity: { "@id": mainEntityId } } : {}),
    ...(dateModified ? { dateModified } : {}),
  });

  graph.push(breadcrumbNode(opts.breadcrumbs, pageUrl));

  if (imageNode) {
    graph.push(imageNode);
  }

  if (opts.brand) {
    graph.push({
      "@type": "Brand",
      "@id": `${pageUrl}#brand`,
      name: opts.brand.name,
      description: opts.brand.description,
      url: pageUrl,
      logo: opts.brand.logo.startsWith("http")
        ? opts.brand.logo
        : `${SITE_URL}${opts.brand.logo}`,
    });
  }

  if (opts.service) {
    const { "@context": _ctx, ...rest } = buildServiceSchema({
      name: opts.service.name,
      description: opts.service.description,
      path: opts.path,
      image: opts.image,
      areaServed: opts.service.areaServed,
      serviceType: opts.service.serviceType,
      brandId,
    });
    graph.push(rest);
  }

  if (opts.article && opts.image) {
    const { "@context": _ctx, ...rest } = buildArticleSchema({
      headline: opts.article.headline,
      description: opts.article.description,
      path: opts.path,
      image: opts.image,
      articleSection: opts.article.articleSection,
      datePublished: opts.article.datePublished,
    });
    graph.push(rest);
  }

  if (opts.faqs && opts.faqs.length > 0) {
    const { "@context": _ctx, ...rest } = buildFaqSchema(opts.faqs, opts.path);
    graph.push(rest);
  }

  if (opts.extraNodes && opts.extraNodes.length > 0) {
    graph.push(...opts.extraNodes);
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
