import type { Metadata } from "next";
import PageRenderer from "../../components/PageRenderer";
import pageData from "../../data/pages/portfolio.json";

export const metadata: Metadata = {
  title: "Luxury Interiors Portfolio | Insignia Living Bangalore",
  description: "Explore our portfolio of completed luxury residences, modular kitchens, walk-in closets, and bespoke living spaces crafted across Bangalore by Insignia Living.",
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
