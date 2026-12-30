import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { buildPageGraphSchema, buildPageMetadata } from "@/lib/seo";

const TITLE = "Home Interior Cost Calculator Bangalore | Insignia Living";
const DESCRIPTION =
  "Estimate your 2BHK, 3BHK, villa, modular kitchen, or wardrobe interior design cost in Bangalore across Essential, Signature Luxury, and Bespoke Italian tiers.";

export const metadata: Metadata = buildPageMetadata({
  path: "/cost-calculator",
  title: TITLE,
  description: DESCRIPTION,
  ogImage: "/hero/hero-1.webp",
});

export default function CostCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={buildPageGraphSchema({
          path: "/cost-calculator",
          name: TITLE,
          description: DESCRIPTION,
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Cost Calculator", path: "/cost-calculator" },
          ],
          image: "/hero/hero-1.webp",
          imageCaption: "Insignia Living Interactive Interior Cost Calculator in Bangalore",
          service: {
            name: "Interior Design Cost Estimation",
            serviceType: "Interactive Home, Modular Kitchen & Wardrobe Cost Calculator",
            description:
              "Interactive interior budget estimator for 1BHK, 2BHK, 3BHK, 4BHK, villas, modular kitchens, and wardrobes in Bengaluru.",
          },
        })}
      />
      {children}
    </>
  );
}
