import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/luxury-interiors-bangalore.json";
import { buildBreadcrumbSchema, buildImageObjectSchema, buildPageMetadata, buildServiceSchema } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/luxury-interiors-bangalore",
  title: "Luxury Interior Design in Bangalore | Insignia Living",
  description: "Transform your home with Insignia Living, the premier luxury interior design studio in Bangalore. Bespoke living spaces, modular kitchens, and custom wardrobes.",
  ogImage: "/images/blr-hero.png",
  ogType: "website",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Luxury Interior Design in Bangalore", path: "/luxury-interiors-bangalore" },
        ])}
      />
      <JsonLd
        data={buildServiceSchema({
          name: "Luxury Interior Design in Bangalore",
          description: "Transform your home with Insignia Living, the premier luxury interior design studio in Bangalore. Bespoke living spaces, modular kitchens, and custom wardrobes.",
          path: "/luxury-interiors-bangalore",
          image: "/images/blr-hero.png",
        })}
      />
      <JsonLd data={buildImageObjectSchema("/images/blr-hero.png", "Luxury Interior Design in Bangalore")} />
      <PageRenderer
        html={pageData.html}
        css={pageData.css}
        scripts={pageData.scripts}
      />
    </>
  );
}
