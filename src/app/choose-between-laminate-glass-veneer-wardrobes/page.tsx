import "../../../public/blog.css";
import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/choose-between-laminate-glass-veneer-wardrobes.json";
import { buildPageGraphSchema, buildPageMetadata } from "@/lib/seo";

const TITLE = "Laminate vs Glass vs Veneer Wardrobes | Insignia Living";
const DESCRIPTION =
  "Compare laminate, framed glass and natural wood veneer wardrobes across cost, scratch resistance, Bangalore climate durability and daily maintenance.";

export const metadata = buildPageMetadata({
  path: "/choose-between-laminate-glass-veneer-wardrobes",
  title: TITLE,
  description: DESCRIPTION,
  ogImage: "/images/openable-3.webp",
  ogType: "article",
});

const FINISH_COMPARE_FAQS = [
  {
    question: "Which wardrobe shutter finish is easiest to maintain in busy Indian households?",
    answer:
      "Textured matte high-pressure laminate (HPL) wins easily for scratch, bump, and fingerprint resistance—wiping clean cleanly with a damp microfiber cloth and standing up to everyday kids and guest room use.",
  },
  {
    question: "When should I choose natural wood veneer over wood-grain laminate?",
    answer:
      "Pick PU-sealed natural teak, walnut, or white oak veneer in signature master bedrooms and architectural living alcoves where tactile continuous organic wood grain is valued—provided direct harsh afternoon sun exposure is shaded by drapery.",
  },
  {
    question: "Do tinted glass wardrobe shutters need different hinges or frames?",
    answer:
      "Yes. Framed architectural profiles such as Aristo aluminium rails carry perimeter door mass evenly without bowing, using dedicated soft-close sliding tracks or concealed glass-frame pivot hinges paired with BWR/BWP plywood boxes.",
  },
  {
    question: "How do laminate, glass, and veneer wardrobe costs compare?",
    answer:
      "High-pressure laminates anchor the most budget-friendly Essential tier; Aristo-framed tinted/fluted glass panels sit in the Signature Luxury range; and bookmatched natural hardwood veneers paired with multi-coat matte PU sit highest in Bespoke tiers.",
  },
  {
    question: "Can I mix laminate inside carcasses and glass or veneer only on the doors?",
    answer:
      "Yes—standard luxury cabinetry builds moisture-sealed interior boxes in crisp light neutral/fabric-textured laminates (brightening interior clothing visibility and simplifying cleaning) while styling only exterior shutter fronts in your chosen show finish.",
  },
];

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildPageGraphSchema({
          path: "/choose-between-laminate-glass-veneer-wardrobes",
          name: TITLE,
          description: DESCRIPTION,
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            {
              name: "How to Choose Between Laminate, Glass and Veneer Wardrobes",
              path: "/choose-between-laminate-glass-veneer-wardrobes",
            },
          ],
          image: "/images/openable-3.webp",
          imageCaption: "How to Choose Between Laminate, Glass and Veneer Wardrobes",
          article: {
            headline: "How to Choose Between Laminate, Glass and Veneer Wardrobes",
            description: DESCRIPTION,
            articleSection: "Materials",
            datePublished: "2026-12-25",
          },
          faqs: FINISH_COMPARE_FAQS,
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
