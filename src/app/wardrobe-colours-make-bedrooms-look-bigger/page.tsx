import "../../../public/blog.css";
import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/wardrobe-colours-make-bedrooms-look-bigger.json";
import { buildPageGraphSchema, buildPageMetadata } from "@/lib/seo";

const TITLE = "Wardrobe Colours to Expand Small Bedrooms | Insignia Living";
const DESCRIPTION =
  "Discover how thoughtful wardrobe colour palettes and reflective surfaces visually enlarge compact bedrooms. Expert styling advice from Insignia Living.";

export const metadata = buildPageMetadata({
  path: "/wardrobe-colours-make-bedrooms-look-bigger",
  title: TITLE,
  description: DESCRIPTION,
  ogImage: "/images/aristo2.webp",
  ogType: "article",
});

const COLOUR_BEDROOM_FAQS = [
  {
    question: "Which wardrobe colour makes a small 10×10 bedroom look the biggest?",
    answer:
      "Warm ivory, alabaster white, pale greige, or champagne beige shutters laminated close to the wall tone eliminate visual edges along the wall plane, reducing the heavy boxed look in compact bedrooms.",
  },
  {
    question: "Are glossy acrylic shutters better than matte shutters for opening up a tight room?",
    answer:
      "Semi-gloss acrylic, lacquered glass, or subtle satin finishes bounce ambient natural window light across narrow walkways—whereas ultra-dark matte finishes absorb daylight and highlight bulky cabinet mass unless balanced by strong lighting.",
  },
  {
    question: "Do mirror panels on wardrobes really double visual space without looking dated?",
    answer:
      "Yes, particularly when framed inside slim champagne gold or bronze aluminium profiles using bronze-tinted or grey-tinted mirrors instead of bulky bare silver mirror sheets.",
  },
  {
    question: "Should my wardrobe go all the way up to the ceiling in a compact flat?",
    answer:
      "Yes. Extending integrated loft shutters flush to the gypsum ceiling removes dusty overhead gaps and draws the eye upward linearly, adding perceived ceiling height alongside vertical fluted textures.",
  },
  {
    question: "Can dark wood veneer work inside smaller Bangalore bedrooms without feeling cramped?",
    answer:
      "Limit dark walnut tones to recessed open dressing niches or bottom drawer bands while keeping primary tall shutters in light cashmere, taupe, or fluted tinted glass.",
  },
];

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildPageGraphSchema({
          path: "/wardrobe-colours-make-bedrooms-look-bigger",
          name: TITLE,
          description: DESCRIPTION,
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            {
              name: "Wardrobe Colours That Make Bedrooms Look Bigger",
              path: "/wardrobe-colours-make-bedrooms-look-bigger",
            },
          ],
          image: "/images/aristo2.webp",
          imageCaption: "Wardrobe Colours That Make Bedrooms Look Bigger",
          article: {
            headline: "Wardrobe Colours That Make Bedrooms Look Bigger",
            description: DESCRIPTION,
            articleSection: "Design Guide",
            datePublished: "2026-12-25",
          },
          faqs: COLOUR_BEDROOM_FAQS,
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
