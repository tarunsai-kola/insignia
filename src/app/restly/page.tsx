import type { Metadata } from "next";
import PageRenderer from "../../components/PageRenderer";
import pageData from "../../data/pages/restly.json";

export const metadata: Metadata = {
  title: "Restly European Furniture | Insignia Living Bangalore",
  description: "Explore Restly luxury European-inspired furniture in Bangalore. Premium bespoke sofas, dining suites, and bedroom pieces designed for sophisticated interiors.",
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
