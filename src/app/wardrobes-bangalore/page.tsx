import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/wardrobes-bangalore.json";
import { buildBreadcrumbSchema, buildImageObjectSchema, buildPageMetadata, buildServiceSchema } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/wardrobes-bangalore",
  title: "Walk-in Wardrobe Designers Bangalore | Insignia Living",
  description:
    "Walk-in wardrobe designers in Bangalore by Insignia Living. Custom Aristo aluminium sliding wardrobes, tinted-glass dressing suites, LED rails, and modular bedroom storage.",
  ogImage: "/images/walkin-4.jpeg",
  ogType: "website",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Walk-in Wardrobe Designers Bangalore", path: "/wardrobes-bangalore" },
        ])}
      />
      <JsonLd
        data={buildServiceSchema({
          name: "Walk-in Wardrobe Designers Bangalore",
          description:
            "Walk-in wardrobe designers in Bangalore by Insignia Living. Custom Aristo aluminium sliding wardrobes, tinted-glass dressing suites, LED rails, and modular bedroom storage.",
          path: "/wardrobes-bangalore",
          image: "/images/walkin-4.jpeg",
        })}
      />
      <JsonLd data={buildImageObjectSchema("/images/walkin-4.jpeg", "Walk-in Wardrobe Designers Bangalore")} />
      <PageRenderer
        html={pageData.html}
        css={pageData.css}
        scripts={pageData.scripts}
      />
    </>
  );
}
