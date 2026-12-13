import type { Metadata } from "next";
import PageRenderer from "../../components/PageRenderer";
import pageData from "../../data/pages/glass-wardrobes-pros-cons.json";

export const metadata: Metadata = {
  title: "Glass Wardrobes: Pros and Cons | Insignia Living Guide",
  description: "Considering glass wardrobe doors? Weigh the aesthetic benefits of transparent and tinted glass against maintenance considerations before choosing your design.",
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
