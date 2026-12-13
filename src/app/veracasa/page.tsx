import type { Metadata } from "next";
import PageRenderer from "../../components/PageRenderer";
import pageData from "../../data/pages/veracasa.json";

export const metadata: Metadata = {
  title: "Veracasa | Bespoke Kitchens & Living | Insignia Living",
  description: "Experience Veracasa bespoke Italian-crafted kitchens and architectural living systems, tailored exclusively for Bangalore luxury residences by Insignia Living.",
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
