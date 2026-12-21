import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/room-partitions.json";
import { buildBreadcrumbSchema, buildImageObjectSchema, buildPageMetadata, buildServiceSchema } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/room-partitions",
  title: "Room Partitions & Sliding Systems | Insignia Living",
  description: "Redefine open-concept living with Aristo room partition systems by Insignia Living. Elegant glass, aluminium, and sliding acoustic dividers for modern interiors.",
  ogImage: "/images/blr-hero.png",
  ogType: "website",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Room Partitions & Sliding Systems", path: "/room-partitions" },
        ])}
      />
      <JsonLd
        data={buildServiceSchema({
          name: "Glass Room Partitions & Sliding Systems",
          description: "Redefine open-concept living with Aristo room partition systems by Insignia Living. Elegant glass, aluminium, and sliding acoustic dividers for modern interiors.",
          path: "/room-partitions",
          image: "/images/blr-hero.png",
        })}
      />
      <JsonLd data={buildImageObjectSchema("/images/blr-hero.png", "Glass Room Partitions & Sliding Systems")} />
      <PageRenderer
        html={pageData.html}
        css={pageData.css}
        scripts={pageData.scripts}
      />
    </>
  );
}
