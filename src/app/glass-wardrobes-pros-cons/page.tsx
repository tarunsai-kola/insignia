import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/glass-wardrobes-pros-cons.json";
import { buildArticleSchema, buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/glass-wardrobes-pros-cons",
  title: "Glass Wardrobes: Pros and Cons | Insignia Living Guide",
  description: "Considering glass wardrobe doors? Weigh the aesthetic benefits of transparent and tinted glass against maintenance considerations before choosing your design.",
  ogImage: "/images/external/4c90dd43_photo-1600585154526-990dced4db0d.webp",
  ogType: "article",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: "Glass Wardrobes: Pros and Cons of the Transparent Trend", path: "/glass-wardrobes-pros-cons" },
        ])}
      />
      <JsonLd
        data={buildArticleSchema({
          headline: "Glass Wardrobes: Pros and Cons of the Transparent Trend",
          description: "Considering glass wardrobe doors? Weigh the aesthetic benefits of transparent and tinted glass against maintenance considerations before choosing your design.",
          path: "/glass-wardrobes-pros-cons",
          image: "/images/external/4c90dd43_photo-1600585154526-990dced4db0d.webp",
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
