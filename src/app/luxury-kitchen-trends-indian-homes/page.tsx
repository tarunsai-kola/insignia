import "../../../public/blog.css";
import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/luxury-kitchen-trends-indian-homes.json";
import { buildPageGraphSchema, buildPageMetadata } from "@/lib/seo";

const TITLE = "Luxury Kitchen Trends for Indian Homes | Insignia Living";
const DESCRIPTION =
  "Explore modular kitchen design trends for Indian homes: dual show and wet kitchens, durable countertop surfaces, smart pantry storage, and premium finishes.";

export const metadata = buildPageMetadata({
  path: "/luxury-kitchen-trends-indian-homes",
  title: TITLE,
  description: DESCRIPTION,
  ogImage: "/images/luxury-1.webp",
  ogType: "article",
});

const KITCHEN_TRENDS_FAQS = [
  {
    question: "Why do Indian luxury homes separate a Show Kitchen from a Wet Kitchen?",
    answer:
      "Separating an open aesthetic dry kitchen (for plating, coffee machines, and social hosting) from a closed wet utility kitchen confines masala tadka steam, oil mist, and heavy pot washing away from upholstered living room sofas.",
  },
  {
    question: "Which shutter finish resists fingerprints and turmeric stains best in Indian kitchens?",
    answer:
      "Compact porcelain or ceramic slab shutters and anti-fingerprint matte high-pressure laminates or acrylic resist hot splatters and oily handprints best, paired with non-porous engineered quartz or sintered stone countertops.",
  },
  {
    question: "What plywood core grade prevents swelling around wet sink and dishwasher cabinets?",
    answer:
      "Always specify IS:710 Boiling Water Proof (BWP) marine-grade calibrated plywood with factory PUR edge-banding inside sink base carcasses, under-counter dishwashers, and adjacent wet walls.",
  },
  {
    question: "Are tall pantry pull-out units worth the investment in apartment kitchens?",
    answer:
      "Yes—a 600mm wide floor-to-ceiling tall larder unit replaces scattered overhead dry-grocery shelves by storing jars, staples, and bulk pulses ergonomically at waist-to-eye level in heavy-duty telescopic runners.",
  },
  {
    question: "Does a downdraft chimney replace an overhead chimney for daily Indian tadka cooking?",
    answer:
      "Overhead ducted island or baffle chimneys with high suction capture rising smoke and steam better during intense deep-frying, while downdraft extractors work cleaner on low-fume island prep counters.",
  },
];

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildPageGraphSchema({
          path: "/luxury-kitchen-trends-indian-homes",
          name: TITLE,
          description: DESCRIPTION,
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            {
              name: "Luxury Kitchen Trends for Indian Homes",
              path: "/luxury-kitchen-trends-indian-homes",
            },
          ],
          image: "/images/luxury-1.webp",
          imageCaption: "Luxury Kitchen Trends for Indian Homes",
          article: {
            headline: "Luxury Kitchen Trends for Indian Homes",
            description: DESCRIPTION,
            articleSection: "Kitchens",
            datePublished: "2026-12-25",
          },
          faqs: KITCHEN_TRENDS_FAQS,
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
