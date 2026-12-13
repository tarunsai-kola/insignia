import type { Metadata } from "next";
import PageRenderer from "../../components/PageRenderer";
import pageData from "../../data/pages/wardrobe-collections.json";

export const metadata: Metadata = {
  title: "Wardrobe Collections | Aristo Systems | Insignia Living",
  description: "Explore precision-engineered Aristo wardrobe collections: luxury sliding wardrobes, expansive walk-in closets, and bespoke openable wardrobe configurations.",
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
