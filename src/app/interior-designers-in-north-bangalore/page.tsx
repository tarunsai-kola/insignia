import GuidePageClient from "@/components/GuidePageClient";
import JsonLd from "@/components/JsonLd";
import { GUIDES_CATALOG } from "@/data/guidesCatalog";
import { buildGuideMetadata } from "@/lib/guideMeta";
import { buildPageGraphSchema } from "@/lib/seo";

const slug = "interior-designers-in-north-bangalore" as const;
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
            serviceType: "Residential Interior Design, Modular Kitchens & Custom Wardrobes",
            description: guide.metaDescription,
            areaServed: [
              "Hebbal, Bengaluru",
              "Jakkur, Bengaluru",
              "Yelahanka, Bengaluru",
              "Sahakar Nagar, Bengaluru",
              "Hennur, Bengaluru",
              "Thanisandra, Bengaluru",
              "Devanahalli, Bengaluru",
            ],
          },
          faqs: guide.faqs,
        })}
      />
      <GuidePageClient guide={guide} />
    </>
  );
}
