import type { Metadata } from "next";
import PageRenderer from "../../components/PageRenderer";
import pageData from "../../data/pages/contact.json";

export const metadata: Metadata = {
  title: "Contact Our Interior Design Studio | Insignia Living",
  description: "Schedule a private consultation at the Insignia Living Bangalore design studio. Connect with our architects and interior designers for your bespoke home project.",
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
