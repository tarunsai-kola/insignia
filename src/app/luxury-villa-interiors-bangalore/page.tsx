import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/luxury-villa-interiors-bangalore.json";
import { buildBreadcrumbSchema, buildImageObjectSchema, buildPageMetadata, buildServiceSchema } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/luxury-villa-interiors-bangalore",
  title: "Luxury Villa Interiors in Bangalore | Insignia Living",
  description: "Bespoke luxury villa interior design in Bangalore by Insignia Living. Architectural planning, custom Italian kitchens, walk-in closets, and estate styling.",
  ogImage: "/hero/hero-3.webp",
  ogType: "website",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Luxury Villa Interiors in Bangalore", path: "/luxury-villa-interiors-bangalore" },
        ])}
      />
      <JsonLd
        data={buildServiceSchema({
          name: "Luxury Villa Interiors in Bangalore",
          description: "Bespoke luxury villa interior design in Bangalore by Insignia Living. Architectural planning, custom Italian kitchens, walk-in closets, and estate styling.",
          path: "/luxury-villa-interiors-bangalore",
          image: "/hero/hero-3.webp",
        })}
      />
      <JsonLd data={buildImageObjectSchema("/hero/hero-3.webp", "Luxury Villa Interiors in Bangalore")} />
      <PageRenderer
        html={pageData.html}
        css={pageData.css}
        scripts={pageData.scripts}
      />
    </>
  );
}
