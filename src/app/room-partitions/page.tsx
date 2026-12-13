import type { Metadata } from "next";
import PageRenderer from "../../components/PageRenderer";
import pageData from "../../data/pages/room-partitions.json";

export const metadata: Metadata = {
  title: "Room Partitions & Sliding Systems | Insignia Living",
  description: "Redefine open-concept living with Aristo room partition systems by Insignia Living. Elegant glass, aluminium, and sliding acoustic dividers for modern interiors.",
};

export default function Page() {
  return (
    <PageRenderer
      html={pageData.html}
      css={pageData.css}
      scripts={pageData.scripts}
    />
  );
}
