import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/contact.json";
import ShortFormTestMount from "@/components/ShortEnquiryForm";
import { SITE_URL, buildPageGraphSchema, buildPageMetadata } from "@/lib/seo";

const TITLE = "Contact Our Interior Design Studio | Insignia Living";
const DESCRIPTION =
  "Schedule a private consultation at the Insignia Living Bangalore design studio. Connect with our architects and interior designers for your bespoke home project.";

export const metadata = buildPageMetadata({
  path: "/contact",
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
          path: "/contact",
          name: TITLE,
          description: DESCRIPTION,
          pageType: ["ContactPage", "WebPage"],
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Contact Our Interior Design Studio", path: "/contact" },
          ],
          image: "/hero/hero-1.webp",
          imageCaption: "Insignia Living Whitefield Experience Studio in Palm Meadows, Bengaluru",
          webPageMainEntityId: `${SITE_URL}/#business`,
        })}
      />
      <PageRenderer
        html={pageData.html}
        css={pageData.css}
        scripts={pageData.scripts}
      />
      <ShortFormTestMount />
    </>
  );
}
