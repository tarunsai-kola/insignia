import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata, buildServiceSchema } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/cost-calculator",
  title: "Home Interior Cost Calculator Bangalore | Insignia Living",
  description:
    "Estimate your 2BHK, 3BHK, villa, modular kitchen, or wardrobe interior design cost in Bangalore across Essential, Signature Luxury, and Bespoke Italian tiers.",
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
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Cost Calculator", path: "/cost-calculator" },
        ])}
      />
      <JsonLd
        data={buildServiceSchema({
          name: "Interior Design Cost Estimation",
          description:
            "Interactive interior budget estimator for 1BHK, 2BHK, 3BHK, 4BHK, villas, modular kitchens, and wardrobes in Bengaluru.",
          path: "/cost-calculator",
          image: "/hero/hero-1.webp",
        })}
      />
      {children}
    </>
  );
}
