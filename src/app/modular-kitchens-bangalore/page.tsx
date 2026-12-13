import type { Metadata } from "next";
import PageRenderer from "../../components/PageRenderer";
import pageData from "../../data/pages/modular-kitchens-bangalore.json";

export const metadata: Metadata = {
  title: "Modular Kitchens in Bangalore | Insignia Living",
  description: "Premium modular kitchens in Bangalore by Insignia Living. Custom Italian designs from Veracasa and Aristo with durable finishes and intelligent storage.",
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
