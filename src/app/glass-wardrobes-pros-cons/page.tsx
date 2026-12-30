import "../../../public/blog.css";
import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/glass-wardrobes-pros-cons.json";
import { buildPageGraphSchema, buildPageMetadata } from "@/lib/seo";

const TITLE = "Glass Wardrobes: Pros, Cons & Cost Guide | Insignia Living";
const DESCRIPTION =
  "Compare pros and cons of fluted, frosted and smoked glass wardrobes—visibility, fingerprint care, Aristo aluminium frames and costs for Bangalore bedrooms.";

export const metadata = buildPageMetadata({
  path: "/glass-wardrobes-pros-cons",
  title: TITLE,
  description: DESCRIPTION,
  ogImage: "/images/external/4c90dd43_photo-1600585154526-990dced4db0d.webp",
  ogType: "article",
});

const GLASS_WARDROBE_FAQS = [
  {
    question: "Are glass wardrobes safe for bedrooms and family apartments?",
    answer:
      "When built with toughened (tempered) safety glass seated cleanly inside rigid aluminium shutter profiles like Aristo systems, panels handle everyday residential use safely. Tempered glass resists impact far better than float glass and crumbles safely without jagged shards if fractured.",
  },
  {
    question: "Which glass finish hides clothing clutter best: clear, frosted, fluted, or smoked?",
    answer:
      "Fluted (ribbed) and frosted acid-etched glass obscure inside silhouettes best regardless of room lighting. Dark bronze or grey smoked tinted glass hides contents neatly when internal cabinet LEDs stay off, illuminating softly when doors open.",
  },
  {
    question: "Do glass wardrobe doors cost noticeably more than standard laminate doors?",
    answer:
      "Yes. Because toughened safety glass, perimeter aluminium profiles, integrated handles, and warm internal sensor lighting add fabrication complexity, glass-fronted wardrobes typically fall within Signature Luxury and Bespoke price tiers above Essential matte laminates.",
  },
  {
    question: "How often do glass wardrobes need cleaning in dusty urban areas?",
    answer:
      "Fingerprints show fastest around handle channels on glossy dark glass; recessed aluminium edge grips reduce palm contact, leaving quick weekly microfiber wipe-downs with non-ammonia cleaner sufficient for pristine clarity.",
  },
  {
    question: "Can glass wardrobes combine with matte laminate shutters in the same flat?",
    answer:
      "Yes—many homeowners install fluted or smoked glass wardrobes cleanly inside the Master Suite or dressing alcove while specifying warm matte textured laminates in Kids and Guest rooms to balance aesthetics, clutter tolerance, and budget.",
  },
];

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildPageGraphSchema({
          path: "/glass-wardrobes-pros-cons",
          name: TITLE,
          description: DESCRIPTION,
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: "Glass Wardrobes: Pros and Cons", path: "/glass-wardrobes-pros-cons" },
          ],
          image: "/images/external/4c90dd43_photo-1600585154526-990dced4db0d.webp",
          imageCaption: "Glass Wardrobes: Pros, Cons & Cost Guide",
          article: {
            headline: "Glass Wardrobes: Pros, Cons & Cost Guide",
            description: DESCRIPTION,
            articleSection: "Wardrobes",
            datePublished: "2026-12-25",
          },
          faqs: GLASS_WARDROBE_FAQS,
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
