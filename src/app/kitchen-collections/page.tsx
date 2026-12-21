import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/kitchen-collections.json";
import { buildBreadcrumbSchema, buildImageObjectSchema, buildPageMetadata, buildServiceSchema } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/kitchen-collections",
  title: "Modular Kitchen Collections | Insignia Living Bangalore",
  description: "Discover luxury modular kitchen collections by Insignia Living and Aristo: Essence, Curated, Luxury, and Modern Classical layouts tailored for Indian homes.",
  ogImage: "/images/expk2.webp",
  ogType: "website",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Modular Kitchen Collections", path: "/kitchen-collections" },
        ])}
      />
      <JsonLd
        data={buildServiceSchema({
          name: "Modular Kitchen Collections in Bangalore",
          description: "Discover luxury modular kitchen collections by Insignia Living and Aristo: Essence, Curated, Luxury, and Modern Classical layouts tailored for Indian homes.",
          path: "/kitchen-collections",
          image: "/images/expk2.webp",
        })}
      />
      <JsonLd data={buildImageObjectSchema("/images/expk2.webp", "Modular Kitchen Collections in Bangalore")} />
      <PageRenderer
        html={pageData.html}
        css={pageData.css}
        scripts={pageData.scripts}
      />
    </>
  );
}
