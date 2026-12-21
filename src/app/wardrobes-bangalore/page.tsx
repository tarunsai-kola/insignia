import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/wardrobes-bangalore.json";
import { buildBreadcrumbSchema, buildImageObjectSchema, buildPageMetadata, buildServiceSchema } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/wardrobes-bangalore",
  title: "Custom Wardrobes in Bangalore | Insignia Living",
  description: "Bespoke walk-in closets, sliding wardrobes, and built-in storage systems in Bangalore by Insignia Living, crafted with precision European engineering.",
  ogImage: "/images/walkin-4.jpeg",
  ogType: "website",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Custom Wardrobes in Bangalore", path: "/wardrobes-bangalore" },
        ])}
      />
      <JsonLd
        data={buildServiceSchema({
          name: "Custom Wardrobes in Bangalore",
          description: "Bespoke walk-in closets, sliding wardrobes, and built-in storage systems in Bangalore by Insignia Living, crafted with precision European engineering.",
          path: "/wardrobes-bangalore",
          image: "/images/walkin-4.jpeg",
        })}
      />
      <JsonLd data={buildImageObjectSchema("/images/walkin-4.jpeg", "Custom Wardrobes in Bangalore")} />
      <PageRenderer
        html={pageData.html}
        css={pageData.css}
        scripts={pageData.scripts}
      />
    </>
  );
}
