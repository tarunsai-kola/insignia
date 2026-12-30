import GuidePageClient from "@/components/GuidePageClient";
import JsonLd from "@/components/JsonLd";
import { GUIDES_CATALOG } from "@/data/guidesCatalog";
import { buildGuideMetadata } from "@/lib/guideMeta";
import { buildPageGraphSchema } from "@/lib/seo";

const slug = "interior-designers-in-banashankari" as const;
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
              "Banashankari, Bengaluru",
              "Jayanagar, Bengaluru",
              "JP Nagar, Bengaluru",
              "Padmanabhanagar, Bengaluru",
              "Kathriguppe, Bengaluru",
              "Uttarahalli, Bengaluru",
            ],
          },
          faqs: guide.faqs,
        })}
      />
      <GuidePageClient guide={guide} />
    </>
  );
}
