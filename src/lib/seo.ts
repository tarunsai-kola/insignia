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
  { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/services", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/portfolio", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/contact", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/cost-calculator", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/veracasa", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/restly", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/aristo", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/wardrobe-collections", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/kitchen-collections", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/room-partitions", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/materials-accessories", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/luxury-interiors-bangalore", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/3bhk-interior-designers-bangalore", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/turnkey-interior-designers-bangalore", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/luxury-villa-interiors-bangalore", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/modular-kitchens-bangalore", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/wardrobes-bangalore", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/interior-designers-in-whitefield", priority: 0.95, changeFrequency: "weekly" as const },
  { path: "/interior-designers-in-sarjapur-road", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/interior-designers-in-electronic-city", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/interior-designers-in-north-bangalore", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/2bhk-interior-design-cost", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/3bhk-interior-design-cost", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/modular-kitchen-design-and-pricing", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/luxury-villa-interior-design", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/blog", priority: 0.8, changeFrequency: "weekly" as const },
  { path: "/sliding-wardrobe-vs-hinged-wardrobe", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/how-to-design-walk-in-closet", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/glass-wardrobes-pros-cons", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/luxury-kitchen-trends-indian-homes", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/wardrobe-colours-make-bedrooms-look-bigger", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/best-wardrobe-materials-bangalore-weather", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/choose-between-laminate-glass-veneer-wardrobes", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/terms-of-service", priority: 0.3, changeFrequency: "yearly" as const },
];

export function canonicalUrl(path: string): string {
  if (!path || path === "/") return SITE_URL;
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

export function buildRootGraphSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: BRAND_NAME,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/images/blacklogo.png`,
        },
        email: BRAND_EMAIL,
        telephone: BRAND_PHONE_PRIMARY,
        sameAs: BRAND_SAME_AS,
        foundingDate: "2009",
      },
      {
        "@type": "HomeAndConstructionBusiness",
        "@id": `${SITE_URL}/#business`,
        name: BRAND_NAME,
        parentOrganization: { "@id": `${SITE_URL}/#organization` },
        description:
          "Luxury interior design studio in Whitefield, Bangalore specializing in turnkey residential interiors, Italian-inspired modular kitchens, custom wardrobes, and bespoke living systems.",
        url: SITE_URL,
        telephone: BRAND_PHONE_PRIMARY,
        email: BRAND_EMAIL,
        image: `${SITE_URL}/hero/hero-1.webp`,
        logo: `${SITE_URL}/images/blacklogo.png`,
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
        url: SITE_URL,
        name: BRAND_NAME,
        description:
          "Luxury Interiors & Bespoke Living Systems in Whitefield, Bangalore, India",
        inLanguage: "en-IN",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
}

export function buildBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function buildServiceSchema(opts: {
  name: string;
  description: string;
  path: string;
  image?: string;
  areaServed?: string[];
  serviceType?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${canonicalUrl(opts.path)}#service`,
    name: opts.name,
    serviceType: opts.serviceType ?? opts.name,
    description: opts.description,
    url: canonicalUrl(opts.path),
    provider: { "@id": `${SITE_URL}/#business` },
    areaServed: (opts.areaServed ?? ["Whitefield, Bengaluru", "Bengaluru", "Karnataka"]).map(
      (name) => ({ "@type": "Place", name })
    ),
    ...(opts.image
      ? {
          image: {
            "@type": "ImageObject",
            url: opts.image.startsWith("http") ? opts.image : `${SITE_URL}${opts.image}`,
            caption: opts.name,
          },
        }
      : {}),
  };
}

export function buildArticleSchema(opts: {
  headline: string;
  description: string;
  path: string;
  image: string;
}) {
  const fullImg = opts.image.startsWith("http") ? opts.image : `${SITE_URL}${opts.image}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.headline,
    description: opts.description,
    mainEntityOfPage: canonicalUrl(opts.path),
    image: {
      "@type": "ImageObject",
      url: fullImg,
      caption: opts.headline,
    },
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: "en-IN",
  };
}

export function buildFaqSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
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

export function buildImageObjectSchema(url: string, caption: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    url: url.startsWith("http") ? url : `${SITE_URL}${url}`,
    caption,
    representativeOfPage: true,
  };
}
