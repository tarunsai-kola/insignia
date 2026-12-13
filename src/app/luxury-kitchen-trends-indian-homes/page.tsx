import type { Metadata } from "next";
import PageRenderer from "../../components/PageRenderer";
import pageData from "../../data/pages/luxury-kitchen-trends-indian-homes.json";

export const metadata: Metadata = {
  title: "Luxury Kitchen Trends for Indian Homes | Insignia Living",
  description: "Explore modular kitchen design trends for Indian homes: dual show and wet kitchens, durable countertop surfaces, smart pantry storage, and premium finishes.",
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
