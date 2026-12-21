import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/materials-accessories.json";
import { buildBreadcrumbSchema, buildImageObjectSchema, buildPageMetadata, buildServiceSchema } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/materials-accessories",
  title: "Wardrobe & Kitchen Materials | Insignia Living Bangalore",
  description: "Discover premium finishes, fluted glass, luxury veneers, and precision European hardware for custom wardrobes and kitchens at Insignia Living Bangalore.",
  ogImage: "/images/m2.webp",
  ogType: "website",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Wardrobe & Kitchen Materials", path: "/materials-accessories" },
        ])}
      />
      <JsonLd
        data={buildServiceSchema({
          name: "Luxury Interior Materials & Architectural Hardware",
          description: "Discover premium finishes, fluted glass, luxury veneers, and precision European hardware for custom wardrobes and kitchens at Insignia Living Bangalore.",
          path: "/materials-accessories",
          image: "/images/m2.webp",
        })}
      />
      <JsonLd data={buildImageObjectSchema("/images/m2.webp", "Luxury Interior Materials & Architectural Hardware")} />
      <PageRenderer
        html={pageData.html}
        css={pageData.css}
        scripts={pageData.scripts}
      />
    </>
  );
}
