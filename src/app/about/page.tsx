import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/about.json";
import { SITE_URL, buildPageGraphSchema, buildPageMetadata } from "@/lib/seo";

const TITLE = "About Us | Luxury Interior Design Studio | Insignia Living";
const DESCRIPTION =
  "Discover the story behind Insignia Living. We design and craft bespoke residential interiors, architectural kitchens, and wardrobes with Italian elegance.";

export const metadata = buildPageMetadata({
  path: "/about",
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
          path: "/about",
          name: TITLE,
          description: DESCRIPTION,
          pageType: ["AboutPage", "WebPage"],
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "About Us", path: "/about" },
          ],
          image: "/hero/hero-1.webp",
          imageCaption: "Insignia Living Design Studio & Architectural Craft",
          webPageMainEntityId: `${SITE_URL}/#organization`,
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
