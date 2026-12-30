import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/terms-of-service.json";
import { buildPageGraphSchema, buildPageMetadata } from "@/lib/seo";

const TITLE = "Terms of Service | Insignia Living Bangalore";
const DESCRIPTION =
  "Review the Terms of Service for Insignia Living. Terms and conditions governing the use of our website, design consultations, and residential services.";

export const metadata = buildPageMetadata({
  path: "/terms-of-service",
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
          path: "/terms-of-service",
          name: TITLE,
          description: DESCRIPTION,
          image: "/hero/hero-1.webp",
          imageCaption: "Insignia Living Bangalore Terms of Service",
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Terms of Service", path: "/terms-of-service" },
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
