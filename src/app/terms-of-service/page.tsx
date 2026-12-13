import type { Metadata } from "next";
import PageRenderer from "../../components/PageRenderer";
import pageData from "../../data/pages/terms-of-service.json";

export const metadata: Metadata = {
  title: "Terms of Service | Insignia Living Bangalore",
  description: "Review the Terms of Service for Insignia Living. Terms and conditions governing the use of our website, design consultations, and residential services.",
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
