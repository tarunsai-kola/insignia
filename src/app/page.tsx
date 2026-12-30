import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import PageRenderer from "@/components/PageRenderer";
import pageData from "@/data/pages/index.json";
import {
  BRAND_NAME,
  SITE_URL,
  buildPageGraphSchema,
  buildPageMetadata,
} from "@/lib/seo";

const HOMEPAGE_TITLE = "Luxury Interior Designers in Bangalore | Insignia Living";
const HOMEPAGE_DESCRIPTION =
  "Luxury interior designers in Bangalore offering full home interiors, modular kitchens and custom wardrobes. Visit our Whitefield studio for a consultation.";

const HOMEPAGE_FAQS = [
  {
    question: "How much does interior design cost in Bangalore?",
    answer:
      "Indicative full-home interior packages in Bangalore range from ₹9.5L–₹26.8L for 2BHK flats, ₹14.0L–₹40.7L for 3BHK apartments, and ₹32.0L–₹1.02 Cr+ for 4+ BHK or independent villas across Essential, Signature Luxury, and Bespoke Italian tiers. Exact pricing depends on floor area, core board grade, and finish selection.",
  },
  {
    question: "How much does a 2BHK interior cost in Bangalore?",
    answer:
      "Turnkey 2BHK apartment interiors in Bangalore start around ₹9.5L–₹14.5L in the Essential tier, ₹13.3L–₹20.3L in Signature Luxury, and ₹17.6L–₹26.8L in Bespoke Italian—covering the modular kitchen, both bedroom wardrobes, living/dining cabinetry, foyer, and false ceilings.",
  },
  {
    question: "How much does a 3BHK interior cost in Bangalore?",
    answer:
      "Turnkey 3BHK interior packages in Bangalore range between ₹14.0L–₹22.0L (Essential), ₹19.6L–₹30.8L (Signature Luxury), and ₹25.9L–₹40.7L (Bespoke Italian) across 1,500–2,400 sq.ft. homes, depending on kitchen shape, wardrobe finishes, and bathroom or study scope.",
  },
  {
    question: "How long does it take to complete home interiors?",
    answer:
      "Design freeze and 3D visualization typically take 2 to 3 weeks. Once drawings and physical material swatches are signed off, off-site modular manufacturing and on-site installation target 45 to 60 days for standard apartments, with villa or civil-heavy scopes following an agreed milestone timeline.",
  },
  {
    question: "What is included in turnkey interior design?",
    answer:
      "Turnkey execution covers architectural space planning, 3D visualization, itemized BOQs, lighting and electrical coordination, false ceilings, wall finishes, custom modular kitchens and wardrobes, partner-brand integration (Veracasa, Aristo, Restly), site supervision, and final snag inspection.",
  },
  {
    question: "Do you provide interior design services across Bangalore?",
    answer:
      "Yes. From our Whitefield showroom, our design and execution teams serve homeowners across Whitefield, Sarjapur Road, Electronic City, Hebbal and North Bangalore, Banashankari and South Bangalore, Indiranagar, Koramangala, and major gated villa communities.",
  },
  {
    question: "Where is your Whitefield experience studio?",
    answer:
      "Insignia Living's Experience Studio is located at Sy.no:207, 2nd floor, above ICICI bank, Palm Meadows, Ramagondanahalli, Whitefield, Bengaluru, Karnataka 560066, open Monday to Saturday from 10:00 AM to 7:00 PM IST.",
  },
  {
    question: "Do you manufacture customised modular kitchens?",
    answer:
      "Yes. We design custom L-shaped, U-shaped, parallel, straight, and island modular kitchens built to room dimensions using IS:710 BWP marine plywood around wet zones, HDHMR modules, European Hettich or Blum hardware, and Veracasa Cucine finishes.",
  },
  {
    question: "Can I visit completed interior projects?",
    answer:
      "You can browse authentic photography from 13 completed commissions across Bengaluru—including SNN Clermont, DNR Casablanca, Pashmina Waterfront, Nambiar Ellegenza, and Mahesh & Priya Banashankari—in our portfolio, and request scheduled walkthroughs or Whitefield studio sample reviews by appointment.",
  },
  {
    question: "How can I book a design consultation?",
    answer:
      "Submit the consultation form on the homepage or contact page, message us on WhatsApp at +91 9900091907, or book a guided session at our Palm Meadows Whitefield Experience Studio with your floor plan. Our design team responds within 6 business hours.",
  },
  {
    question: "Which materials are best for wardrobes?",
    answer:
      "In Bangalore's monsoon climate, calibrated BWR IS:303 or waterproof BWP IS:710 plywood delivers reliable screw retention and moisture safety along outer walls and attached bath partitions, while factory-edge-banded HDHMR works well for smooth routed shutters in dry bedrooms.",
  },
  {
    question: "How do I choose an interior designer in Bangalore?",
    answer:
      "Inspect completed local projects rather than renders alone, verify core plywood grades and hardware brands in itemized BOQs, check how site coordination is separated from partner furniture/system warranties, and visit the studio in person to test finishes before committing.",
  },
];

const baseMetadata = buildPageMetadata({
  path: "/",
  title: HOMEPAGE_TITLE,
  description: HOMEPAGE_DESCRIPTION,
  ogImage: "/hero/hero-1.webp",
  ogType: "website",
});

export const metadata: Metadata = {
  ...baseMetadata,
  openGraph: {
    title: HOMEPAGE_TITLE,
    description: HOMEPAGE_DESCRIPTION,
    url: `${SITE_URL}/`,
    siteName: `${BRAND_NAME} by FDC`,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/hero/hero-1.webp`,
        width: 1344,
        height: 756,
        type: "image/webp",
        alt: "Luxury interior designers in Bangalore — bespoke modular kitchen and home interiors by Insignia Living",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: HOMEPAGE_TITLE,
    description: HOMEPAGE_DESCRIPTION,
    images: [
      {
        url: `${SITE_URL}/hero/hero-1.webp`,
        alt: "Luxury interior designers in Bangalore by Insignia Living",
      },
    ],
  },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildPageGraphSchema({
          path: "/",
          name: HOMEPAGE_TITLE,
          description: HOMEPAGE_DESCRIPTION,
          breadcrumbs: [{ name: "Home", path: "/" }],
          image: "/hero/hero-1.webp",
          imageCaption:
            "Insignia Living Architectural Monolithic Kitchen in Whitefield, Bangalore",
          service: {
            name: "Luxury Interior Designers in Bangalore",
            serviceType: "Turnkey Residential Interior Design, Modular Kitchens & Wardrobes",
            description: HOMEPAGE_DESCRIPTION,
            areaServed: [
              "Whitefield, Bengaluru",
              "Sarjapur Road, Bengaluru",
              "Electronic City, Bengaluru",
              "Hebbal, Bengaluru",
              "Banashankari, Bengaluru",
              "North Bangalore",
              "Bengaluru",
              "Karnataka",
            ],
          },
          faqs: HOMEPAGE_FAQS,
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
