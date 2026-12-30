import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/services.json";
import { buildPageGraphSchema, buildPageMetadata } from "@/lib/seo";

const TITLE = "Interior Design Services in Bangalore | Insignia Living";
const DESCRIPTION =
  "Comprehensive luxury interior services in Bangalore: bespoke kitchens, fitted wardrobes, architectural partitions, curated furniture, and turnkey living spaces.";

export const metadata = buildPageMetadata({
  path: "/services",
  title: TITLE,
  description: DESCRIPTION,
  ogImage: "/servies/Gemini_Generated_Image_yun11vyun11vyun1.webp",
  ogType: "website",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildPageGraphSchema({
          path: "/services",
          name: TITLE,
          description: DESCRIPTION,
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Interior Design Services in Bangalore", path: "/services" },
          ],
          image: "/servies/Gemini_Generated_Image_yun11vyun11vyun1.webp",
          imageCaption: "Interior Design Services in Bangalore",
          service: {
            name: "Interior Design Services in Bangalore",
            serviceType: "Turnkey Residential Interior Design, Kitchens & Wardrobes",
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
