import type { Metadata } from "next";
import PageRenderer from "../../components/PageRenderer";
import pageData from "../../data/pages/materials-accessories.json";

export const metadata: Metadata = {
  title: "Wardrobe & Kitchen Materials | Insignia Living Bangalore",
  description: "Discover premium finishes, fluted glass, luxury veneers, and precision European hardware for custom wardrobes and kitchens at Insignia Living Bangalore.",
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
