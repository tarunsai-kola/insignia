import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/luxury-villa-interiors-bangalore.json";
import { buildBreadcrumbSchema, buildImageObjectSchema, buildPageMetadata, buildServiceSchema } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/luxury-villa-interiors-bangalore",
  title: "Luxury Villa Interior Designers Bangalore | Insignia Living",
  description:
    "Luxury villa interior designers in Bangalore for Palm Meadows, Sarjapur Road, and Hebbal estates. Architectural planning, Veracasa kitchens, Aristo walk-in closets, and turnkey execution.",
  ogImage: "/hero/hero-3.webp",
  ogType: "website",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Luxury Villa Interior Designers Bangalore", path: "/luxury-villa-interiors-bangalore" },
        ])}
      />
      <JsonLd
        data={buildServiceSchema({
          name: "Luxury Villa Interior Designers Bangalore",
          description:
            "Luxury villa interior designers in Bangalore for Palm Meadows, Sarjapur Road, and Hebbal estates. Architectural planning, Veracasa kitchens, Aristo walk-in closets, and turnkey execution.",
          path: "/luxury-villa-interiors-bangalore",
          image: "/hero/hero-3.webp",
        })}
      />
      <JsonLd data={buildImageObjectSchema("/hero/hero-3.webp", "Luxury Villa Interior Designers Bangalore")} />
      <PageRenderer
        html={pageData.html}
        css={pageData.css}
        scripts={pageData.scripts}
      />
    </>
  );
}
