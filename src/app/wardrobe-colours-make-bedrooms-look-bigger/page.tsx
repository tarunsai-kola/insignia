import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/wardrobe-colours-make-bedrooms-look-bigger.json";
import { buildArticleSchema, buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/wardrobe-colours-make-bedrooms-look-bigger",
  title: "Wardrobe Colours to Expand Small Bedrooms | Insignia Living",
  description: "Discover how thoughtful wardrobe colour palettes and reflective surfaces visually enlarge compact bedrooms. Expert styling advice from Insignia Living.",
  ogImage: "/images/aristo2.webp",
  ogType: "article",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: "Wardrobe Colours That Make Bedrooms Look Bigger", path: "/wardrobe-colours-make-bedrooms-look-bigger" },
        ])}
      />
      <JsonLd
        data={buildArticleSchema({
          headline: "Wardrobe Colours That Make Bedrooms Look Bigger",
          description: "Discover how thoughtful wardrobe colour palettes and reflective surfaces visually enlarge compact bedrooms. Expert styling advice from Insignia Living.",
          path: "/wardrobe-colours-make-bedrooms-look-bigger",
          image: "/images/aristo2.webp",
        })}
      />
      <PageRenderer
        html={pageData.html}
        css={pageData.css}
        scripts={pageData.scripts}
      />
    </>
  );
}
