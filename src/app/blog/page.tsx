import "../../../public/blog.css";
import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/blog.json";
import { buildPageGraphSchema, buildPageMetadata } from "@/lib/seo";

const TITLE = "The Design Journal | Insignia Living Blog Bangalore";
const DESCRIPTION =
  "Explore interior design insights, luxury wardrobe tips, modular kitchen trends, and material selection guides from the Insignia Living design studio.";

export const metadata = buildPageMetadata({
  path: "/blog",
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
          path: "/blog",
          name: TITLE,
          description: DESCRIPTION,
          pageType: ["CollectionPage", "WebPage"],
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "The Design Journal", path: "/blog" },
          ],
          image: "/hero/hero-1.webp",
          imageCaption: "Insignia Living Design Journal — Wardrobes, Kitchens & Materials",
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
