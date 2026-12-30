import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/luxury-interiors-bangalore.json";
import { buildPageGraphSchema, buildPageMetadata } from "@/lib/seo";

const TITLE = "Luxury Interior Design in Bangalore | Insignia Living";
const DESCRIPTION =
  "Transform your home with Insignia Living, the premier luxury interior design studio in Bangalore. Bespoke living spaces, modular kitchens, and custom wardrobes.";

export const metadata = buildPageMetadata({
  path: "/luxury-interiors-bangalore",
  title: TITLE,
  description: DESCRIPTION,
  ogImage: "/images/blr-hero.webp",
  ogType: "website",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildPageGraphSchema({
          path: "/luxury-interiors-bangalore",
          name: TITLE,
          description: DESCRIPTION,
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Luxury Interior Design in Bangalore", path: "/luxury-interiors-bangalore" },
          ],
          image: "/images/blr-hero.webp",
          imageCaption: "Luxury Interior Design in Bangalore",
          service: {
            name: "Luxury Interior Design in Bangalore",
            serviceType: "Turnkey Luxury Residential Interior Design",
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
