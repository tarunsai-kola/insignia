import type { Metadata } from "next";
import PageRenderer from "../../components/PageRenderer";
import pageData from "../../data/pages/luxury-interiors-bangalore.json";

export const metadata: Metadata = {
  title: "Luxury Interior Design in Bangalore | Insignia Living",
  description: "Transform your home with Insignia Living, the premier luxury interior design studio in Bangalore. Bespoke living spaces, modular kitchens, and custom wardrobes.",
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
