import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/aristo.json";
import { buildBreadcrumbSchema, buildImageObjectSchema, buildPageMetadata, buildServiceSchema } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/aristo",
  title: "Aristo Wardrobe Systems | Bangalore | Insignia Living",
  description: "Explore Aristo luxury wardrobe systems in Bangalore by Insignia Living: precision sliding doors, walk-in closets, and architectural room partitions.",
  ogImage: "/images/aristo1.webp",
  ogType: "website",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Aristo Wardrobe Systems", path: "/aristo" },
        ])}
      />
      <JsonLd
        data={buildServiceSchema({
          name: "Aristo Aluminium Sliding Wardrobe & Partition Systems",
          description: "Explore Aristo luxury wardrobe systems in Bangalore by Insignia Living: precision sliding doors, walk-in closets, and architectural room partitions.",
          path: "/aristo",
          image: "/images/aristo1.webp",
        })}
      />
      <JsonLd data={buildImageObjectSchema("/images/aristo1.webp", "Aristo Aluminium Sliding Wardrobe & Partition Systems")} />
      <PageRenderer
        html={pageData.html}
        css={pageData.css}
        scripts={pageData.scripts}
      />
    </>
  );
}
