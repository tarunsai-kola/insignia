import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/wardrobe-collections.json";
import { buildPageGraphSchema, buildPageMetadata } from "@/lib/seo";

const TITLE = "Wardrobe Collections | Aristo Systems | Insignia Living";
const DESCRIPTION =
  "Explore precision-engineered Aristo wardrobe collections: luxury sliding wardrobes, expansive walk-in closets, and bespoke openable wardrobe configurations.";

export const metadata = buildPageMetadata({
  path: "/wardrobe-collections",
  title: TITLE,
  description: DESCRIPTION,
  ogImage: "/images/walkin-4.jpeg",
  ogType: "website",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildPageGraphSchema({
          path: "/wardrobe-collections",
          name: TITLE,
          description: DESCRIPTION,
          pageType: ["CollectionPage", "WebPage"],
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Wardrobe Collections", path: "/wardrobe-collections" },
          ],
          image: "/images/walkin-4.jpeg",
          imageCaption: "Aristo Wardrobe Collections in Bangalore",
          service: {
            name: "Aristo Wardrobe Collections in Bangalore",
            serviceType: "Sliding, Openable & Walk-In Wardrobe Collections",
            description: DESCRIPTION,
          },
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
