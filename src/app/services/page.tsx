import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/services.json";
import { buildBreadcrumbSchema, buildImageObjectSchema, buildPageMetadata, buildServiceSchema } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/services",
  title: "Interior Design Services in Bangalore | Insignia Living",
  description: "Comprehensive luxury interior services in Bangalore: bespoke kitchens, fitted wardrobes, architectural partitions, curated furniture, and turnkey living spaces.",
  ogImage: "/servies/Gemini_Generated_Image_yun11vyun11vyun1.webp",
  ogType: "website",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Interior Design Services in Bangalore", path: "/services" },
        ])}
      />
      <JsonLd
        data={buildServiceSchema({
          name: "Interior Design Services in Bangalore",
          description: "Comprehensive luxury interior services in Bangalore: bespoke kitchens, fitted wardrobes, architectural partitions, curated furniture, and turnkey living spaces.",
          path: "/services",
          image: "/servies/Gemini_Generated_Image_yun11vyun11vyun1.webp",
        })}
      />
      <JsonLd data={buildImageObjectSchema("/servies/Gemini_Generated_Image_yun11vyun11vyun1.webp", "Interior Design Services in Bangalore")} />
      <PageRenderer
        html={pageData.html}
        css={pageData.css}
        scripts={pageData.scripts}
      />
    </>
  );
}
