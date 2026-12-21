import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/index.json";
import { buildBreadcrumbSchema, buildImageObjectSchema, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/",
  title: "Insignia Living | Luxury Interiors & Bespoke Systems Bangalore",
  description: "Crafting spaces that feel timeless. Discover bespoke luxury interiors, Italian modular kitchens, and custom wardrobe systems by Insignia Living in Bangalore.",
  ogImage: "/hero/hero-1.webp",
  ogType: "website",
});

export default function Page() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{ name: "Home", path: "/" }])} />
      <JsonLd data={buildImageObjectSchema("/hero/hero-1.webp", "Insignia Living Architectural Monolithic Kitchen in Whitefield, Bangalore")} />
      <PageRenderer
        html={pageData.html}
        css={pageData.css}
        scripts={pageData.scripts}
      />
    </>
  );
}
