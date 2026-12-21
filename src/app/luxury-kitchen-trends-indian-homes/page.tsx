import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/luxury-kitchen-trends-indian-homes.json";
import { buildArticleSchema, buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/luxury-kitchen-trends-indian-homes",
  title: "Luxury Kitchen Trends for Indian Homes | Insignia Living",
  description: "Explore modular kitchen design trends for Indian homes: dual show and wet kitchens, durable countertop surfaces, smart pantry storage, and premium finishes.",
  ogImage: "/images/luxury-1.jpg",
  ogType: "article",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: "Luxury Kitchen Trends for Indian Homes", path: "/luxury-kitchen-trends-indian-homes" },
        ])}
      />
      <JsonLd
        data={buildArticleSchema({
          headline: "Luxury Kitchen Trends for Indian Homes",
          description: "Explore modular kitchen design trends for Indian homes: dual show and wet kitchens, durable countertop surfaces, smart pantry storage, and premium finishes.",
          path: "/luxury-kitchen-trends-indian-homes",
          image: "/images/luxury-1.jpg",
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
