import JsonLd from "@/components/JsonLd";
import PartnerBrandClient from "@/components/PartnerBrandClient";
import { PARTNERS_CATALOG } from "@/data/partnersCatalog";
import {
  SITE_URL,
  buildBreadcrumbSchema,
  buildImageObjectSchema,
  buildPageMetadata,
  buildServiceSchema,
} from "@/lib/seo";

const brand = PARTNERS_CATALOG.aristo;

export const metadata = buildPageMetadata({
  path: "/aristo",
  title: brand.seoTitle,
  description: brand.seoDescription,
  ogImage: brand.heroImage,
  ogType: "website",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Aristo Wardrobe Systems", path: "/aristo" },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Brand",
          name: brand.name,
          description: brand.tagline,
          url: `${SITE_URL}/aristo`,
          logo: `${SITE_URL}${brand.logo}`,
        }}
      />
      <JsonLd
        data={buildServiceSchema({
          name: brand.headline,
          description: brand.seoDescription,
          path: "/aristo",
          image: brand.heroImage,
        })}
      />
      <JsonLd data={buildImageObjectSchema(brand.heroImage, brand.headline)} />
      <PartnerBrandClient brand={brand} />
    </>
  );
}
