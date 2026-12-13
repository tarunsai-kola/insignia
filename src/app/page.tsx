import type { Metadata } from "next";
import PageRenderer from "../components/PageRenderer";
import pageData from "../data/pages/index.json";

export const metadata: Metadata = {
  title: "Insignia Living | Luxury Interiors & Bespoke Systems Bangalore",
  description: "Crafting spaces that feel timeless. Discover bespoke luxury interiors, Italian modular kitchens, and custom wardrobe systems by Insignia Living in Bangalore.",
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
