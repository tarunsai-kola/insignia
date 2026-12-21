import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/blog.json";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/blog",
  title: "The Design Journal | Insignia Living Blog Bangalore",
  description: "Explore interior design insights, luxury wardrobe tips, modular kitchen trends, and material selection guides from the Insignia Living design studio.",
  ogImage: "/hero/hero-1.webp",
  ogType: "website",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "The Design Journal", path: "/blog" },
        ])}
      />
      <PageRenderer
        html={pageData.html}
        css={pageData.css}
        scripts={pageData.scripts}
      />
    </>
  );
}
