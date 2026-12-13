import type { Metadata } from "next";
import PageRenderer from "../../components/PageRenderer";
import pageData from "../../data/pages/kitchen-collections.json";

export const metadata: Metadata = {
  title: "Modular Kitchen Collections | Insignia Living Bangalore",
  description: "Discover luxury modular kitchen collections by Insignia Living and Aristo: Essence, Curated, Luxury, and Modern Classical layouts tailored for Indian homes.",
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
