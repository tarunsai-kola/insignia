import type { Metadata } from "next";
import PageRenderer from "../../components/PageRenderer";
import pageData from "../../data/pages/aristo.json";

export const metadata: Metadata = {
  title: "Aristo Wardrobe Systems | Bangalore | Insignia Living",
  description: "Explore Aristo luxury wardrobe systems in Bangalore by Insignia Living: precision sliding doors, walk-in closets, and architectural room partitions.",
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
