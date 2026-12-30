import GuidePageClient from "@/components/GuidePageClient";
import JsonLd from "@/components/JsonLd";
import { GUIDES_CATALOG } from "@/data/guidesCatalog";
import { buildGuideMetadata } from "@/lib/guideMeta";
import { buildPageGraphSchema } from "@/lib/seo";

const slug = "interior-designers-in-whitefield" as const;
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
            serviceType: "Home Interiors, Modular Kitchens & Custom Wardrobes in Whitefield",
            description: guide.metaDescription,
            areaServed: [
              "Whitefield, Bengaluru",
              "Ramagondanahalli, Bengaluru",
              "Varthur, Bengaluru",
              "ITPL, Bengaluru",
              "Brookefield, Bengaluru",
              "Kadugodi, Bengaluru",
              "Hope Farm, Bengaluru",
            ],
          },
          faqs: guide.faqs,
        })}
      />
      <GuidePageClient guide={guide} />
    </>
  );
}
