import GuidePageClient from "@/components/GuidePageClient";
import JsonLd from "@/components/JsonLd";
import { GUIDES_CATALOG } from "@/data/guidesCatalog";
import { buildGuideMetadata } from "@/lib/guideMeta";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildImageObjectSchema,
  buildServiceSchema,
} from "@/lib/seo";

const slug = "interior-designers-in-north-bangalore" as const;
const guide = GUIDES_CATALOG[slug];

export const metadata = buildGuideMetadata(slug);

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: guide.navTitle, path: `/${guide.slug}` },
        ])}
      />
      <JsonLd
        data={buildServiceSchema({
          name: guide.navTitle,
          description: guide.metaDescription,
          path: `/${guide.slug}`,
          image: guide.heroImage,
          areaServed: ["Hebbal, Bengaluru", "Jakkur, Bengaluru", "Yelahanka, Bengaluru", "Devanahalli, Bengaluru"],
        })}
      />
      <JsonLd data={buildFaqSchema(guide.faqs)} />
      <JsonLd data={buildImageObjectSchema(guide.heroImage, guide.heroTitle)} />
      <GuidePageClient guide={guide} />
    </>
  );
}
