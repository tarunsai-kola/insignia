import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/modular-kitchens-bangalore.json";
import { buildBreadcrumbSchema, buildImageObjectSchema, buildPageMetadata, buildServiceSchema } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/modular-kitchens-bangalore",
  title: "Italian-Inspired Modular Kitchens Bangalore | Insignia Living",
  description:
    "Italian-inspired modular kitchens in Bangalore by Insignia Living. Custom Veracasa island, parallel, and L-shaped layouts built with BWP ply, quartz counters, and European hardware.",
  ogImage: "/hero/hero-1.webp",
  ogType: "website",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Italian-Inspired Modular Kitchens Bangalore", path: "/modular-kitchens-bangalore" },
        ])}
      />
      <JsonLd
        data={buildServiceSchema({
          name: "Italian-Inspired Modular Kitchens Bangalore",
          description:
            "Italian-inspired modular kitchens in Bangalore by Insignia Living. Custom Veracasa island, parallel, and L-shaped layouts built with BWP ply, quartz counters, and European hardware.",
          path: "/modular-kitchens-bangalore",
          image: "/hero/hero-1.webp",
        })}
      />
      <JsonLd data={buildImageObjectSchema("/hero/hero-1.webp", "Italian-Inspired Modular Kitchens Bangalore")} />
      <PageRenderer
        html={pageData.html}
        css={pageData.css}
        scripts={pageData.scripts}
      />
    </>
  );
}
