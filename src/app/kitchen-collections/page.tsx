import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/kitchen-collections.json";
import { buildPageGraphSchema, buildPageMetadata } from "@/lib/seo";

const TITLE = "Modular Kitchen Collections | Insignia Living Bangalore";
const DESCRIPTION =
  "Discover luxury modular kitchen collections by Insignia Living and Aristo: Essence, Curated, Luxury, and Modern Classical layouts tailored for Indian homes.";

export const metadata = buildPageMetadata({
  path: "/kitchen-collections",
  title: TITLE,
  description: DESCRIPTION,
  ogImage: "/images/expk2.webp",
  ogType: "website",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildPageGraphSchema({
          path: "/kitchen-collections",
          name: TITLE,
          description: DESCRIPTION,
          pageType: ["CollectionPage", "WebPage"],
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Modular Kitchen Collections", path: "/kitchen-collections" },
          ],
          image: "/images/expk2.webp",
          imageCaption: "Modular Kitchen Collections in Bangalore",
          service: {
            name: "Modular Kitchen Collections in Bangalore",
            serviceType: "Modular Kitchen Collections & Architectural Cabinetry",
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
