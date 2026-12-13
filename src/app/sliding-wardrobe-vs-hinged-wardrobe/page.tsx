import type { Metadata } from "next";
import PageRenderer from "../../components/PageRenderer";
import pageData from "../../data/pages/sliding-wardrobe-vs-hinged-wardrobe.json";

export const metadata: Metadata = {
  title: "Sliding vs Hinged Wardrobes Guide | Insignia Living",
  description: "Compare sliding and hinged wardrobes on space efficiency, daily maintenance, durability, and cost. Find the ideal storage solution for your bedroom layout.",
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
