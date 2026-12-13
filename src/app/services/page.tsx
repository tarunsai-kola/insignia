import type { Metadata } from "next";
import PageRenderer from "../../components/PageRenderer";
import pageData from "../../data/pages/services.json";

export const metadata: Metadata = {
  title: "Interior Design Services in Bangalore | Insignia Living",
  description: "Comprehensive luxury interior services in Bangalore: bespoke kitchens, fitted wardrobes, architectural partitions, curated furniture, and turnkey living spaces.",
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
