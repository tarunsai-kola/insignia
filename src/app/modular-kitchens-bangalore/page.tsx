import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/modular-kitchens-bangalore.json";
import {
  buildPageGraphSchema,
  buildPageMetadata,
} from "@/lib/seo";

const TITLE = "Modular Kitchens in Bangalore | Custom Designs | Insignia";
const DESCRIPTION =
  "Custom modular kitchens in Bangalore by Insignia Living. L-shaped, U-shaped, parallel and island kitchens in BWP 710 ply, acrylic and Veracasa finishes.";

export const metadata = buildPageMetadata({
  path: "/modular-kitchens-bangalore",
  title: TITLE,
  description: DESCRIPTION,
  ogImage: "/hero/hero-1.webp",
  ogType: "website",
});

const KITCHEN_SERVICE_FAQS = [
  {
    question: "Which modular kitchen layout suits most Bangalore 2BHK and 3BHK apartments?",
    answer:
      "L-shaped kitchens fit open-plan living-dining zones cleanly, while Parallel (galley) layouts excel in rectangular utility-connected flat kitchens needing separate sink and hob counters with roughly 4 ft aisle width. Spacious 3BHKs and villas add U-shaped or breakfast island footprints.",
  },
  {
    question: "What core cabinet materials should a Bangalore modular kitchen use?",
    answer:
      "We specify calibrated IS:710 BWP waterproof marine plywood around sink base units, dishwashers, and wet utility walls so moisture or trap leaks do not swell cabinets, paired cleanly with HDHMR or BWP ply upper and pantry modules.",
  },
  {
    question: "Which shutter finish balances durability and aesthetics for Indian cooking?",
    answer:
      "High-pressure textured laminates deliver highest heat and scratch durability on daily lower cabinets; Rehau/high-gloss acrylic or anti-fingerprint matte PU lacquer delivers seamless minimalist sheen when paired with effective ducted chimney extraction.",
  },
  {
    question: "What hardware and internal storage accessories do you integrate?",
    answer:
      "Depending on package tier, we fit German Hettich Innotech or Blum Legrabox tandem pot drawers, corner S-carousel/magic units, tall pantry pull-outs, spice/oil pull-outs, cutlery organisers, and built-in appliance towers.",
  },
  {
    question: "Where can I check detailed modular kitchen pricing and calculate my estimate?",
    answer:
      "Visit our Modular Kitchen Design & Pricing guide (/modular-kitchen-design-and-pricing) or launch our interactive Kitchen Cost Calculator (/cost-calculator?type=kitchen) for tier parity starting from ₹2.2L–₹3.6L (1BHK), ₹3.2L–₹7.3L (2BHK), and ₹4.5L–₹10.5L+ (3BHK).",
  },
  {
    question: "Can I see modular kitchen finishes and shutters in person in Bangalore?",
    answer:
      "Yes. Visit our Whitefield Experience Studio at Palm Meadows, Ramagondanahalli (Mon–Sat, 10 AM–7 PM IST) to inspect live Veracasa kitchen runs, quartz surfaces, and Blum/Hettich motion hardware.",
  },
];

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildPageGraphSchema({
          path: "/modular-kitchens-bangalore",
          name: TITLE,
          description: DESCRIPTION,
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Modular Kitchens in Bangalore", path: "/modular-kitchens-bangalore" },
          ],
          image: "/hero/hero-1.webp",
          imageCaption: "Modular Kitchens in Bangalore",
          service: {
            name: "Modular Kitchens in Bangalore",
            serviceType: "Custom Modular Kitchen Design & Installation",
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
          faqs: KITCHEN_SERVICE_FAQS,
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
