import type { Metadata } from "next";
import PageRenderer from "../../components/PageRenderer";
import pageData from "../../data/pages/how-to-design-walk-in-closet.json";

export const metadata: Metadata = {
  title: "How to Design a Luxury Walk-in Closet | Insignia Living",
  description: "Plan your dream walk-in closet with our comprehensive layout guide covering optimal dimensions, task lighting, accessory organizers, and luxury finishes.",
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
