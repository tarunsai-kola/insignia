import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/wardrobes-bangalore.json";
import {
  buildPageGraphSchema,
  buildPageMetadata,
} from "@/lib/seo";

const TITLE = "Custom & Aristo Wardrobes in Bangalore | Insignia Living";
const DESCRIPTION =
  "Custom sliding, hinged, glass and walk-in wardrobes in Bangalore by Insignia Living. Official Aristo aluminium partners with BWP/HDHMR humidity-ready cores.";

export const metadata = buildPageMetadata({
  path: "/wardrobes-bangalore",
  title: TITLE,
  description: DESCRIPTION,
  ogImage: "/images/walkin-4.jpeg",
  ogType: "website",
});

const WARDROBE_SERVICE_FAQS = [
  {
    question: "Should I choose sliding or hinged wardrobes for my Bangalore bedroom?",
    answer:
      "Hinged wardrobes provide full simultaneous access across sections and fit cleanly when bed-to-wardrobe walking clearance exceeds 30 inches. Slimline sliding wardrobes (such as Aristo aluminium glass/laminate systems) reclaim door-swing clearance in tighter apartment rooms.",
  },
  {
    question: "What are Aristo wardrobes and where are they best used?",
    answer:
      "Aristo engineered aluminium profiles frame tall fluted, frosted, smoked, tinted-glass, or mirror doors alongside modular column walk-in racks—delivering stable tall alignment without heavy frame bowing across wide openings.",
  },
  {
    question: "Which wardrobe core material performs best during Bangalore's humid monsoon?",
    answer:
      "Carcasses exposed to attached bathroom walls or external dampness perform best in calibrated BWR IS:303 or BWP IS:710 plywood for screw holding and moisture resistance, paired with sealed PUR edge-banding rather than particleboard.",
  },
  {
    question: "Can loft storage and LED rail illumination be integrated inside custom wardrobes?",
    answer:
      "Yes. We engineer ceiling-flush overhead lofts above hinged or framed slider runs, paired with sensor-activated vertical profile lights, trouser pull-outs, lockable jewellery inserts, and velvet organiser trays.",
  },
  {
    question: "How much do custom 2BHK or 3BHK wardrobes cost in Bangalore?",
    answer:
      "In our Wardrobe Cost Calculator (/cost-calculator?type=wardrobe), standalone 2BHK wardrobe scopes start around ₹2.6L–₹4.2L (Essential) to ₹3.6L–₹5.9L (Signature Aristo/glass), while 3BHK multi-bedroom packages start at ₹4.0L–₹6.8L (Essential) to ₹5.6L–₹9.5L+ (Signature).",
  },
  {
    question: "Do glass wardrobes require heavy maintenance compared to textured laminates?",
    answer:
      "Clear glass shows fingerprints and clothing arrangement daily; fluted, frosted, or bronze-tinted smoked glass conceals contents softly while needing simple periodic microfiber wiping. Textured matte laminates remain the lowest-maintenance choice for kids and guest bedrooms.",
  },
];

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildPageGraphSchema({
          path: "/wardrobes-bangalore",
          name: TITLE,
          description: DESCRIPTION,
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Custom & Aristo Wardrobes in Bangalore", path: "/wardrobes-bangalore" },
          ],
          image: "/images/walkin-4.jpeg",
          imageCaption: "Custom & Aristo Wardrobes Bangalore",
          service: {
            name: "Custom & Aristo Wardrobes in Bangalore",
            serviceType: "Sliding, Hinged, Glass & Walk-In Wardrobe Design",
            description: DESCRIPTION,
            areaServed: [
              "Bengaluru, Karnataka",
              "Whitefield, Bengaluru",
              "Sarjapur Road, Bengaluru",
              "Electronic City, Bengaluru",
              "Hebbal, Bengaluru",
              "Banashankari, Bengaluru",
            ],
          },
          faqs: WARDROBE_SERVICE_FAQS,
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
