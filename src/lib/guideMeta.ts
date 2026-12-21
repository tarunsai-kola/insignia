import type { Metadata } from "next";
import { GUIDES_CATALOG, type GuideSlug } from "@/data/guidesCatalog";
import { buildPageMetadata } from "@/lib/seo";

export function buildGuideMetadata(slug: GuideSlug): Metadata {
  const guide = GUIDES_CATALOG[slug];
  return buildPageMetadata({
    path: `/${guide.slug}`,
    title: guide.metaTitle,
    description: guide.metaDescription,
    ogImage: guide.heroImage,
    ogType: "website",
  });
}
