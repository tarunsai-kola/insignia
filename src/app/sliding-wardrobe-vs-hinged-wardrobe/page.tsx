import "../../../public/blog.css";
import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/sliding-wardrobe-vs-hinged-wardrobe.json";
import { buildPageGraphSchema, buildPageMetadata } from "@/lib/seo";

const TITLE = "Sliding vs Hinged Wardrobes Guide | Insignia Living";
const DESCRIPTION =
  "Compare sliding and hinged wardrobes on space efficiency, daily maintenance, durability, and cost. Find the ideal storage solution for your bedroom layout.";

export const metadata = buildPageMetadata({
  path: "/sliding-wardrobe-vs-hinged-wardrobe",
  title: TITLE,
  description: DESCRIPTION,
  ogImage: "/images/sliding-hero.webp",
  ogType: "article",
});

const SLIDING_HINGED_FAQS = [
  {
    question: "How much empty walkway space do hinged wardrobes need compared to sliding doors?",
    answer:
      "Hinged wardrobe doors typically require 24–30 inches of unobstructed swing space between the cabinet front and the bed side table, whereas sliding shutters open horizontally along rails with zero forward door clearance.",
  },
  {
    question: "Which wardrobe door type gives better access to all internal sections at once?",
    answer:
      "Hinged wardrobes allow you to open multiple bay doors simultaneously for a full panoramic view and support inside-shutter accessories like belt hooks, saree pins, or slim mirrors. Sliding wardrobes leave at least one section overlapped at all times.",
  },
  {
    question: "Are sliding wardrobes slightly deeper than hinged wardrobes?",
    answer:
      "Yes—twin overlapping sliding track mechanisms occupy roughly 3–4 inches inside the front perimeter, so modular designers plan approximately 26–27 inches total outer depth compared to 24 inches for standard hinged modules.",
  },
  {
    question: "Which option is easier and cheaper to service after years of daily usage?",
    answer:
      "Hinged shutters rely on modular European soft-close clip-on hinges (Hettich or Blum) that tighten or swap quickly with a screwdriver. Sliding doors depend on heavy-duty upper and lower soft-close rails that should be vacuumed monthly to prevent track grit.",
  },
  {
    question: "Can overhead loft shutters match both sliding and hinged wardrobes?",
    answer:
      "Yes. Above either hinged bays or Aristo framed sliding bays, separate top loft doors close flush with matching laminate, PU lacquer, or tinted glass planes right up to the false ceiling.",
  },
];

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildPageGraphSchema({
          path: "/sliding-wardrobe-vs-hinged-wardrobe",
          name: TITLE,
          description: DESCRIPTION,
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            {
              name: "Sliding Wardrobe vs Hinged Wardrobe: The Ultimate Choice",
              path: "/sliding-wardrobe-vs-hinged-wardrobe",
            },
          ],
          image: "/images/sliding-hero.webp",
          imageCaption: "Sliding Wardrobe vs Hinged Wardrobe: The Ultimate Choice",
          article: {
            headline: "Sliding Wardrobe vs Hinged Wardrobe: The Ultimate Choice",
            description: DESCRIPTION,
            articleSection: "Wardrobes",
            datePublished: "2026-12-25",
          },
          faqs: SLIDING_HINGED_FAQS,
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
