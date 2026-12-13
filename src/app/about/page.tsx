import type { Metadata } from "next";
import PageRenderer from "../../components/PageRenderer";
import pageData from "../../data/pages/about.json";

export const metadata: Metadata = {
  title: "About Us | Luxury Interior Design Studio | Insignia Living",
  description: "Discover the story behind Insignia Living. We design and craft bespoke residential interiors, architectural kitchens, and wardrobes with Italian elegance.",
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
