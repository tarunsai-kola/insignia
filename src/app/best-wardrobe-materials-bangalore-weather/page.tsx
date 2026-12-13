import type { Metadata } from "next";
import PageRenderer from "../../components/PageRenderer";
import pageData from "../../data/pages/best-wardrobe-materials-bangalore-weather.json";

export const metadata: Metadata = {
  title: "Best Wardrobe Materials for Bangalore | Insignia Living",
  description: "Learn which wardrobe carcass materials withstand Bangalore seasonal humidity. Compare BWR plywood, commercial plywood, MDF, and particle board durability.",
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
