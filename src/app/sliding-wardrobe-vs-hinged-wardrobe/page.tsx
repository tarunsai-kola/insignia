import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/sliding-wardrobe-vs-hinged-wardrobe.json";
import { buildArticleSchema, buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/sliding-wardrobe-vs-hinged-wardrobe",
  title: "Sliding vs Hinged Wardrobes Guide | Insignia Living",
  description: "Compare sliding and hinged wardrobes on space efficiency, daily maintenance, durability, and cost. Find the ideal storage solution for your bedroom layout.",
  ogImage: "/images/sliding-hero.webp",
  ogType: "article",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: "Sliding Wardrobe vs Hinged Wardrobe: The Ultimate Choice", path: "/sliding-wardrobe-vs-hinged-wardrobe" },
        ])}
      />
      <JsonLd
        data={buildArticleSchema({
          headline: "Sliding Wardrobe vs Hinged Wardrobe: The Ultimate Choice",
          description: "Compare sliding and hinged wardrobes on space efficiency, daily maintenance, durability, and cost. Find the ideal storage solution for your bedroom layout.",
          path: "/sliding-wardrobe-vs-hinged-wardrobe",
          image: "/images/sliding-hero.webp",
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
