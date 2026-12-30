import GuidePageClient from "@/components/GuidePageClient";
import JsonLd from "@/components/JsonLd";
import { GUIDES_CATALOG } from "@/data/guidesCatalog";
import { buildGuideMetadata } from "@/lib/guideMeta";
import { buildPageGraphSchema } from "@/lib/seo";

const slug = "3bhk-interior-design-cost" as const;
const guide = GUIDES_CATALOG[slug];

export const metadata = buildGuideMetadata(slug);

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildPageGraphSchema({
          path: `/${guide.slug}`,
          name: guide.metaTitle,
          description: guide.metaDescription,
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: guide.navTitle, path: `/${guide.slug}` },
          ],
          image: guide.heroImage,
          imageCaption: guide.heroTitle,
          service: {
            name: guide.heroTitle,
            serviceType: "3BHK Residential Interior Design, Modular Kitchens & Wardrobes",
            description: guide.metaDescription,
            areaServed: [
              "Bengaluru, Karnataka",
              "Whitefield, Bengaluru",
              "Sarjapur Road, Bengaluru",
              "Electronic City, Bengaluru",
              "Hebbal, Bengaluru",
              "Banashankari, Bengaluru",
            ],
          },
          faqs: guide.faqs,
        })}
      />
      <GuidePageClient guide={guide} />
    </>
  );
}
