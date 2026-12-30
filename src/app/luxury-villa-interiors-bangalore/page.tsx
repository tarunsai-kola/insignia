import JsonLd from "@/components/JsonLd";
import VillaLandingClient, {
  type VillaFaqItem,
} from "@/components/VillaLandingClient";
import {
  buildPageGraphSchema,
  buildPageMetadata,
} from "@/lib/seo";

const PAGE_PATH = "/luxury-villa-interiors-bangalore";
const PAGE_TITLE = "Luxury Villa Interior Designers in Bangalore | Insignia Living";
const PAGE_DESCRIPTION =
  "Explore luxury villa interiors in Bangalore with custom furniture, premium finishes and turnkey execution. View completed projects and book a consultation.";

const VILLA_FAQS: VillaFaqItem[] = [
  {
    question: "How much do luxury villa interiors cost in Bangalore?",
    answer:
      "Based on our 4+ BHK and villa planning benchmarks, essential turnkey villa interiors typically range between ₹32.0L and ₹55.0L, Signature architectural villa interiors range from ₹44.8L to ₹77.0L, and bespoke Italian-inspired estates including custom furniture start from ₹59.2L to ₹1.02 Cr+ depending on built-up area and finishes.",
  },
  {
    question: "How long does turnkey villa interior execution take in Bangalore?",
    answer:
      "Multi-level villa interiors generally take 60 to 90 days after 3D design sign-off and material freeze, depending on the extent of civil modifications, stone work, false ceilings, and custom furniture fabrication.",
  },
  {
    question: "Do you handle both gated community villas and independent houses?",
    answer:
      "Yes. Insignia Living by FDC designs and executes interiors for both gated villa communities (such as Nambiar Ellegenza off Sarjapur Road, Palm Meadows in Whitefield, and North Bengaluru estates) and independent custom-built houses across Bangalore.",
  },
  {
    question: "What is the best stage to engage a villa interior designer?",
    answer:
      "Engaging our studio during brick masonry, plastering, or electrical first-fix lets us align lighting points, wet kitchen plumbing, AC concealed ducting, and wardrobe niches before builder finishes are locked.",
  },
  {
    question: "How do Insignia Living's own services work with Veracasa, Aristo, and Restly?",
    answer:
      "Insignia Living manages architectural planning, civil coordination, false ceilings, custom joinery, and single-point site handover, while integrating partner-brand modular kitchens from Veracasa, aluminium sliding wardrobes and room partitions from Aristo, and European-inspired furniture from Restly.",
  },
];

export const metadata = buildPageMetadata({
  path: PAGE_PATH,
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  ogImage: "/hero/hero-3.webp",
  ogType: "website",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildPageGraphSchema({
          path: PAGE_PATH,
          name: PAGE_TITLE,
          description: PAGE_DESCRIPTION,
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "Luxury Villa Interior Designers in Bangalore", path: PAGE_PATH },
          ],
          image: "/hero/hero-3.webp",
          imageCaption: "Luxury Villa Interior Designers in Bangalore — Insignia Living",
          service: {
            name: "Luxury Villa Interior Designers in Bangalore",
            serviceType: "Turnkey Luxury Villa Interior Design",
            description: PAGE_DESCRIPTION,
            areaServed: [
              "Whitefield, Bengaluru",
              "Sarjapur Road, Bengaluru",
              "Hebbal, Bengaluru",
              "Koramangala, Bengaluru",
              "Electronic City, Bengaluru",
              "North Bangalore",
              "Bengaluru",
              "Karnataka",
            ],
          },
          faqs: VILLA_FAQS,
        })}
      />
      <VillaLandingClient faqs={VILLA_FAQS} />
    </>
  );
}
