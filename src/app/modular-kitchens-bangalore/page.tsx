import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/modular-kitchens-bangalore.json";
import { buildBreadcrumbSchema, buildImageObjectSchema, buildPageMetadata, buildServiceSchema } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/modular-kitchens-bangalore",
  title: "Modular Kitchens in Bangalore | Insignia Living",
  description: "Premium modular kitchens in Bangalore by Insignia Living. Custom Italian designs from Veracasa and Aristo with durable finishes and intelligent storage.",
  ogImage: "/hero/hero-1.webp",
  ogType: "website",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Modular Kitchens in Bangalore", path: "/modular-kitchens-bangalore" },
        ])}
      />
      <JsonLd
        data={buildServiceSchema({
          name: "Modular Kitchens in Bangalore",
          description: "Premium modular kitchens in Bangalore by Insignia Living. Custom Italian designs from Veracasa and Aristo with durable finishes and intelligent storage.",
          path: "/modular-kitchens-bangalore",
          image: "/hero/hero-1.webp",
        })}
      />
      <JsonLd data={buildImageObjectSchema("/hero/hero-1.webp", "Modular Kitchens in Bangalore")} />
      <PageRenderer
        html={pageData.html}
        css={pageData.css}
        scripts={pageData.scripts}
      />
    </>
  );
}
