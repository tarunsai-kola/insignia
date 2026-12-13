import type { Metadata } from "next";
import PageRenderer from "../../components/PageRenderer";
import pageData from "../../data/pages/choose-between-laminate-glass-veneer-wardrobes.json";

export const metadata: Metadata = {
  title: "Laminate vs Glass vs Veneer Wardrobes | Insignia Living",
  description: "Compare laminate, glass, and wood veneer finishes for wardrobes. Detailed comparison of aesthetic appeal, scratch resistance, longevity, and price points.",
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
