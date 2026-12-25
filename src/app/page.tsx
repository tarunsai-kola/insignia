import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/index.json";
import {
  buildBreadcrumbSchema,
  buildImageObjectSchema,
  buildPageMetadata,
  buildServiceSchema,
} from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/",
  title: "Luxury Interior Designers in Bangalore | Insignia Living",
  description:
    "Exceptional homes, thoughtfully designed and beautifully crafted. Bespoke luxury interiors, Italian-inspired kitchens, architectural wardrobes, and turnkey execution in Whitefield, Bangalore.",
  ogImage: "/hero/hero-1.webp",
  ogType: "website",
});

export default function Page() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{ name: "Home", path: "/" }])} />
      <JsonLd
        data={buildServiceSchema({
          name: "Luxury Interior Designers in Bangalore",
          description:
            "Bespoke luxury residential interiors, Italian-inspired modular kitchens, architectural wardrobes, and turnkey execution in Whitefield and across Bangalore.",
          path: "/",
          image: "/hero/hero-1.webp",
        })}
      />
      <JsonLd
        data={buildImageObjectSchema(
          "/hero/hero-1.webp",
          "Insignia Living Architectural Monolithic Kitchen in Whitefield, Bangalore"
        )}
      />
      <PageRenderer
        html={pageData.html}
        css={pageData.css}
        scripts={pageData.scripts}
      />
    </>
  );
}
