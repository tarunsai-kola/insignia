import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/materials-accessories.json";
import { buildPageGraphSchema, buildPageMetadata } from "@/lib/seo";

const TITLE = "Wardrobe & Kitchen Materials | Insignia Living Bangalore";
const DESCRIPTION =
  "Discover premium finishes, fluted glass, luxury veneers, and precision European hardware for custom wardrobes and kitchens at Insignia Living Bangalore.";

export const metadata = buildPageMetadata({
  path: "/materials-accessories",
  title: TITLE,
  description: DESCRIPTION,
  ogImage: "/images/m2.webp",
  ogType: "website",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildPageGraphSchema({
          path: "/materials-accessories",
          name: TITLE,
          description: DESCRIPTION,
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Wardrobe & Kitchen Materials", path: "/materials-accessories" },
          ],
          image: "/images/m2.webp",
          imageCaption: "Luxury Interior Materials & Architectural Hardware",
          service: {
            name: "Luxury Interior Materials & Architectural Hardware",
            serviceType: "Interior Core Boards, Veneers, Finishes & Hardware Specifications",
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
