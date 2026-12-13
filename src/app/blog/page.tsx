import type { Metadata } from "next";
import PageRenderer from "../../components/PageRenderer";
import pageData from "../../data/pages/blog.json";

export const metadata: Metadata = {
  title: "The Design Journal | Insignia Living Blog Bangalore",
  description: "Explore interior design insights, luxury wardrobe tips, modular kitchen trends, and material selection guides from the Insignia Living design studio.",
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
