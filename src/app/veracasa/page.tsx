import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/veracasa.json";
import { buildBreadcrumbSchema, buildImageObjectSchema, buildPageMetadata, buildServiceSchema } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/veracasa",
  title: "Veracasa | Bespoke Kitchens & Living | Insignia Living",
  description: "Experience Veracasa bespoke Italian-crafted kitchens and architectural living systems, tailored exclusively for Bangalore luxury residences by Insignia Living.",
  ogImage: "/images/veracasa-hero-hq.webp",
  ogType: "website",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Veracasa", path: "/veracasa" },
        ])}
      />
      <JsonLd
        data={buildServiceSchema({
          name: "Veracasa Bespoke Kitchens & Living Systems",
          description: "Experience Veracasa bespoke Italian-crafted kitchens and architectural living systems, tailored exclusively for Bangalore luxury residences by Insignia Living.",
          path: "/veracasa",
          image: "/images/veracasa-hero-hq.webp",
        })}
      />
      <JsonLd data={buildImageObjectSchema("/images/veracasa-hero-hq.webp", "Veracasa Bespoke Kitchens & Living Systems")} />
      <PageRenderer
        html={pageData.html}
        css={pageData.css}
        scripts={pageData.scripts}
      />
    </>
  );
}
