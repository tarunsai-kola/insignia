import JsonLd from "@/components/JsonLd";
import PartnerBrandClient from "@/components/PartnerBrandClient";
import { PARTNERS_CATALOG } from "@/data/partnersCatalog";
import { buildPageGraphSchema, buildPageMetadata } from "@/lib/seo";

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
        data={buildPageGraphSchema({
          path: "/aristo",
          name: brand.seoTitle,
          description: brand.seoDescription,
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: brand.name, path: "/aristo" },
          ],
          image: brand.heroImage,
          imageCaption: brand.headline,
          brand: {
            name: brand.name,
            description: brand.tagline,
            logo: brand.logo,
          },
          service: {
            name: brand.headline,
            serviceType: "Aristo Aluminium Sliding Wardrobes, Walk-In Closets & Room Partitions",
            description: brand.seoDescription,
          },
        })}
      />
      <PartnerBrandClient brand={brand} />
    </>
  );
}
