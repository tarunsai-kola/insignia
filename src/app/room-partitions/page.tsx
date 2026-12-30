import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/room-partitions.json";
import { buildPageGraphSchema, buildPageMetadata } from "@/lib/seo";

const TITLE = "Room Partitions & Sliding Systems | Insignia Living";
const DESCRIPTION =
  "Redefine open-concept living with Aristo room partition systems by Insignia Living. Elegant glass, aluminium, and sliding acoustic dividers for modern interiors.";

export const metadata = buildPageMetadata({
  path: "/room-partitions",
  title: TITLE,
  description: DESCRIPTION,
  ogImage: "/images/blr-hero.webp",
  ogType: "website",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildPageGraphSchema({
          path: "/room-partitions",
          name: TITLE,
          description: DESCRIPTION,
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Room Partitions & Sliding Systems", path: "/room-partitions" },
          ],
          image: "/images/blr-hero.webp",
          imageCaption: "Glass Room Partitions & Sliding Systems",
          service: {
            name: "Glass Room Partitions & Sliding Systems",
            serviceType: "Aluminium-Framed Glass Room Partitions & Acoustic Sliding Dividers",
            description: DESCRIPTION,
          },
        })}
      />
      <PageRenderer
        html={pageData.html}
        css={pageData.css}
        scripts={pageData.scripts}
      />
    </>
  );
}
