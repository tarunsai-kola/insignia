import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/portfolio.json";
import portfolioGalleries from "@/data/portfolioGalleries.json";
import { SITE_URL, buildPageGraphSchema, buildPageMetadata } from "@/lib/seo";

const TITLE = "Luxury Interiors Portfolio | Insignia Living Bangalore";
const DESCRIPTION =
  "Explore our portfolio of completed luxury residences, modular kitchens, walk-in closets, and bespoke living spaces crafted across Bangalore by Insignia Living.";

export const metadata = buildPageMetadata({
  path: "/portfolio",
  title: TITLE,
  description: DESCRIPTION,
  ogImage: "/potfilio/Real-Interior-Design-Projects-By-Decorilla.webp",
  ogType: "website",
});

export default function Page() {
  const portfolioListNode = {
    "@type": "ItemList",
    "@id": `${SITE_URL}/portfolio#project-list`,
    name: "Completed Residential Interior Projects in Bengaluru",
    numberOfItems: portfolioGalleries.length,
    itemListElement: portfolioGalleries.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "CreativeWork",
        name: `${item.title} — ${item.location}`,
        description: item.description,
        creator: { "@id": `${SITE_URL}/#business` },
        ...(item.images?.[0]?.thumb
          ? { image: `${SITE_URL}${item.images[0].thumb}` }
          : {}),
      },
    })),
  };

  return (
    <>
      <JsonLd
        data={buildPageGraphSchema({
          path: "/portfolio",
          name: TITLE,
          description: DESCRIPTION,
          pageType: ["CollectionPage", "WebPage"],
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Luxury Interiors Portfolio", path: "/portfolio" },
          ],
          image: "/potfilio/Real-Interior-Design-Projects-By-Decorilla.webp",
          imageCaption: "Completed Residential Interior Portfolio across Bengaluru by Insignia Living",
          webPageMainEntityId: `${SITE_URL}/portfolio#project-list`,
          extraNodes: [portfolioListNode],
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
