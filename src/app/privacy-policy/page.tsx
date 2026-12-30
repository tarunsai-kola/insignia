import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/privacy-policy.json";
import { buildPageGraphSchema, buildPageMetadata } from "@/lib/seo";

const TITLE = "Privacy Policy | Insignia Living Bangalore";
const DESCRIPTION =
  "Read the Insignia Living Privacy Policy. Understand how we collect, safeguard, and process personal information when you interact with our website and studio.";

export const metadata = buildPageMetadata({
  path: "/privacy-policy",
  title: TITLE,
  description: DESCRIPTION,
  ogImage: "/hero/hero-1.webp",
  ogType: "website",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildPageGraphSchema({
          path: "/privacy-policy",
          name: TITLE,
          description: DESCRIPTION,
          image: "/hero/hero-1.webp",
          imageCaption: "Insignia Living Bangalore Privacy Policy",
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Privacy Policy", path: "/privacy-policy" },
          ],
        })}
      />
      <PageRenderer
        html={pageData.html}
        css={pageData.css}
        scripts={pageData.scripts}
      />
    </>
  );
}
