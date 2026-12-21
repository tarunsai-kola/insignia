import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/how-to-design-walk-in-closet.json";
import { buildArticleSchema, buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/how-to-design-walk-in-closet",
  title: "How to Design a Luxury Walk-in Closet | Insignia Living",
  description: "Plan your dream walk-in closet with our comprehensive layout guide covering optimal dimensions, task lighting, accessory organizers, and luxury finishes.",
  ogImage: "/images/walkin-hero.webp",
  ogType: "article",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: "How to Design a Walk-in Closet: A Complete Layout Guide", path: "/how-to-design-walk-in-closet" },
        ])}
      />
      <JsonLd
        data={buildArticleSchema({
          headline: "How to Design a Walk-in Closet: A Complete Layout Guide",
          description: "Plan your dream walk-in closet with our comprehensive layout guide covering optimal dimensions, task lighting, accessory organizers, and luxury finishes.",
          path: "/how-to-design-walk-in-closet",
          image: "/images/walkin-hero.webp",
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
