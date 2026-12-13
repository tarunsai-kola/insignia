import type { Metadata } from "next";
import PageRenderer from "../../components/PageRenderer";
import pageData from "../../data/pages/privacy-policy.json";

export const metadata: Metadata = {
  title: "Privacy Policy | Insignia Living Bangalore",
  description: "Read the Insignia Living Privacy Policy. Understand how we collect, safeguard, and process personal information when you interact with our website and studio.",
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
