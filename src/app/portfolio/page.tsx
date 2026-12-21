import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/portfolio.json";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/portfolio",
  title: "Luxury Interiors Portfolio | Insignia Living Bangalore",
  description: "Explore our portfolio of completed luxury residences, modular kitchens, walk-in closets, and bespoke living spaces crafted across Bangalore by Insignia Living.",
  ogImage: "/potfilio/Real-Interior-Design-Projects-By-Decorilla.webp",
  ogType: "website",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Luxury Interiors Portfolio", path: "/portfolio" },
        ])}
      />
      <PageRenderer
        html={pageData.html}
        css={pageData.css}
        scripts={pageData.scripts}
      />
    </>
  );
}
