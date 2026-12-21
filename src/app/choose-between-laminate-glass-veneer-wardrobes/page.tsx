import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/choose-between-laminate-glass-veneer-wardrobes.json";
import { buildArticleSchema, buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/choose-between-laminate-glass-veneer-wardrobes",
  title: "Laminate vs Glass vs Veneer Wardrobes | Insignia Living",
  description: "Compare laminate, glass, and wood veneer finishes for wardrobes. Detailed comparison of aesthetic appeal, scratch resistance, longevity, and price points.",
  ogImage: "/images/openable-3.jpg",
  ogType: "article",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: "How to Choose Between Laminate, Glass and Veneer Wardrobes", path: "/choose-between-laminate-glass-veneer-wardrobes" },
        ])}
      />
      <JsonLd
        data={buildArticleSchema({
          headline: "How to Choose Between Laminate, Glass and Veneer Wardrobes",
          description: "Compare laminate, glass, and wood veneer finishes for wardrobes. Detailed comparison of aesthetic appeal, scratch resistance, longevity, and price points.",
          path: "/choose-between-laminate-glass-veneer-wardrobes",
          image: "/images/openable-3.jpg",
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
