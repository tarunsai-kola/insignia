import type { Metadata } from "next";
import PageRenderer from "../../components/PageRenderer";
import pageData from "../../data/pages/wardrobe-colours-make-bedrooms-look-bigger.json";

export const metadata: Metadata = {
  title: "Wardrobe Colours to Expand Small Bedrooms | Insignia Living",
  description: "Discover how thoughtful wardrobe colour palettes and reflective surfaces visually enlarge compact bedrooms. Expert styling advice from Insignia Living.",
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
