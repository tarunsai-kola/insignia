import "../../../public/blog.css";
import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/how-to-design-walk-in-closet.json";
import { buildPageGraphSchema, buildPageMetadata } from "@/lib/seo";

const TITLE = "How to Design a Luxury Walk-in Closet | Insignia Living";
const DESCRIPTION =
  "Plan your dream walk-in closet with our comprehensive layout guide covering optimal dimensions, task lighting, accessory organizers, and luxury finishes.";

export const metadata = buildPageMetadata({
  path: "/how-to-design-walk-in-closet",
  title: TITLE,
  description: DESCRIPTION,
  ogImage: "/images/walkin-hero.webp",
  ogType: "article",
});

const WALKIN_FAQS = [
  {
    question: "What is the minimum room size required for a walk-in closet in Bangalore apartments?",
    answer:
      "A single-sided walk-in dressing corridor works from roughly 5×7 ft (24 inches deep cabinet plus 36 inches walkway). Twin parallel or L-shaped walk-ins need roughly 7×7 ft or 7×9 ft, while three-wall U-shaped walk-in closets generally require 8–10 ft minimum room width.",
  },
  {
    question: "What standard hanging and shelf depths should be specified in a custom walk-in closet?",
    answer:
      "Closed hinged or sliding modules take 24 inches (2 feet) internal clear depth for coat hangers without crushed shoulders, while open shelf bays for folded wear and linens work comfortably at 18–20 inches depth spaced 12–15 inches vertically.",
  },
  {
    question: "Should a walk-in wardrobe have glass doors or remain completely open?",
    answer:
      "Open shelving displays outfits nicely inside sealed air-conditioned rooms, whereas Aristo slimline aluminium framed glass shutters keep urban construction dust off evening wear while maintaining open luxury illumination through 3000K LED strips.",
  },
  {
    question: "Which lighting colour temperature is best inside a walk-in dressing room?",
    answer:
      "Specify high-CRI (CRI 90+) neutral-warm lighting around 3000K–4000K across ceiling spotlights and vertical side-rail LED strips so navy blue, charcoal black, and cream garments remain colour-accurate while dressing.",
  },
  {
    question: "How much space is needed to fit a central velvet accessory island?",
    answer:
      "A central watch, jewellery, and folded-linen island works comfortably only in rooms measuring at least 10×12 ft so 36-inch walking aisles stay completely clear on every perimeter side.",
  },
];

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildPageGraphSchema({
          path: "/how-to-design-walk-in-closet",
          name: TITLE,
          description: DESCRIPTION,
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            {
              name: "How to Design a Walk-in Closet: A Complete Layout Guide",
              path: "/how-to-design-walk-in-closet",
            },
          ],
          image: "/images/walkin-hero.webp",
          imageCaption: "How to Design a Walk-in Closet: A Complete Layout Guide",
          article: {
            headline: "How to Design a Walk-in Closet: A Complete Layout Guide",
            description: DESCRIPTION,
            articleSection: "Design Guide",
            datePublished: "2026-12-25",
          },
          faqs: WALKIN_FAQS,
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
