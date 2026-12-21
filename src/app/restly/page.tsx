import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/restly.json";
import { buildBreadcrumbSchema, buildImageObjectSchema, buildPageMetadata, buildServiceSchema } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/restly",
  title: "Restly European Furniture | Insignia Living Bangalore",
  description: "Explore Restly luxury European-inspired furniture in Bangalore. Premium bespoke sofas, dining suites, and bedroom pieces designed for sophisticated interiors.",
  ogImage: "/images/restly1.jpg",
  ogType: "website",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Restly European Furniture", path: "/restly" },
        ])}
      />
      <JsonLd
        data={buildServiceSchema({
          name: "Restly European Furniture & Upholstery",
          description: "Explore Restly luxury European-inspired furniture in Bangalore. Premium bespoke sofas, dining suites, and bedroom pieces designed for sophisticated interiors.",
          path: "/restly",
          image: "/images/restly1.jpg",
        })}
      />
      <JsonLd data={buildImageObjectSchema("/images/restly1.jpg", "Restly European Furniture & Upholstery")} />
      <PageRenderer
        html={pageData.html}
        css={pageData.css}
        scripts={pageData.scripts}
      />
    </>
  );
}
