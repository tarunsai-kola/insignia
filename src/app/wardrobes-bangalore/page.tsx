import type { Metadata } from "next";
import PageRenderer from "../../components/PageRenderer";
import pageData from "../../data/pages/wardrobes-bangalore.json";

export const metadata: Metadata = {
  title: "Custom Wardrobes in Bangalore | Insignia Living",
  description: "Bespoke walk-in closets, sliding wardrobes, and built-in storage systems in Bangalore by Insignia Living, crafted with precision European engineering.",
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
