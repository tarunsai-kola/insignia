import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/wardrobe-collections.json";
import { buildBreadcrumbSchema, buildImageObjectSchema, buildPageMetadata, buildServiceSchema } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/wardrobe-collections",
  title: "Wardrobe Collections | Aristo Systems | Insignia Living",
  description: "Explore precision-engineered Aristo wardrobe collections: luxury sliding wardrobes, expansive walk-in closets, and bespoke openable wardrobe configurations.",
  ogImage: "/images/walkin-4.jpeg",
  ogType: "website",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Wardrobe Collections", path: "/wardrobe-collections" },
        ])}
      />
      <JsonLd
        data={buildServiceSchema({
          name: "Aristo Wardrobe Collections in Bangalore",
          description: "Explore precision-engineered Aristo wardrobe collections: luxury sliding wardrobes, expansive walk-in closets, and bespoke openable wardrobe configurations.",
          path: "/wardrobe-collections",
          image: "/images/walkin-4.jpeg",
        })}
      />
      <JsonLd data={buildImageObjectSchema("/images/walkin-4.jpeg", "Aristo Wardrobe Collections in Bangalore")} />
      <PageRenderer
        html={pageData.html}
        css={pageData.css}
        scripts={pageData.scripts}
      />
    </>
  );
}
