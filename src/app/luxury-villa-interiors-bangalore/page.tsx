import type { Metadata } from "next";
import PageRenderer from "../../components/PageRenderer";
import pageData from "../../data/pages/luxury-villa-interiors-bangalore.json";

export const metadata: Metadata = {
  title: "Luxury Villa Interiors in Bangalore | Insignia Living",
  description: "Bespoke luxury villa interior design in Bangalore by Insignia Living. Architectural planning, custom Italian kitchens, walk-in closets, and estate styling.",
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
