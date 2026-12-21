import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/best-wardrobe-materials-bangalore-weather.json";
import { buildArticleSchema, buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/best-wardrobe-materials-bangalore-weather",
  title: "Best Wardrobe Materials for Bangalore | Insignia Living",
  description: "Learn which wardrobe carcass materials withstand Bangalore seasonal humidity. Compare BWR plywood, commercial plywood, MDF, and particle board durability.",
  ogImage: "/images/sliding-7.jpg",
  ogType: "article",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: "Best Wardrobe Materials for Bangalore Weather", path: "/best-wardrobe-materials-bangalore-weather" },
        ])}
      />
      <JsonLd
        data={buildArticleSchema({
          headline: "Best Wardrobe Materials for Bangalore Weather",
          description: "Learn which wardrobe carcass materials withstand Bangalore seasonal humidity. Compare BWR plywood, commercial plywood, MDF, and particle board durability.",
          path: "/best-wardrobe-materials-bangalore-weather",
          image: "/images/sliding-7.jpg",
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
