import type { Metadata } from "next";
import "./home.css";
import HomeEffects from "@/components/HomeEffects";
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
      "Full home interiors in Bangalore typically cost ₹9.5L to ₹26.8L for a 2BHK flat, ₹14.0L to ₹40.7L for a 3BHK home and ₹32.0L to ₹1.02 Cr+ for villas across Essential, Signature Luxury and Bespoke Italian tiers. Exact pricing depends on floor area and finish choices. Check your estimate in our Home Interior Cost Calculator or review our services page.",
  },
  {
    question: "How much does a 2BHK interior cost in Bangalore?",
    answer:
      "Turnkey 2BHK home interiors cost ₹9.5L to ₹14.5L (Essential), ₹13.3L to ₹20.3L (Signature Luxury) or ₹17.6L to ₹26.8L (Bespoke Italian). Each package covers the modular kitchen, two bedroom wardrobes, living and dining storage, foyer unit and false ceilings. See full room splits in our 2BHK cost guide.",
  },
  {
    question: "How much does a 3BHK interior cost in Bangalore?",
    answer:
      "Turnkey 3BHK flat interiors in Bangalore range from ₹14.0L to ₹22.0L (Essential) and ₹19.6L to ₹30.8L (Signature Luxury) to ₹25.9L to ₹40.7L (Bespoke Italian) for 1,500 to 2,400 sq.ft. homes. Exact cost scales with kitchen layout, wardrobe finish and study or bath units. Compare all seven rooms in our 3BHK cost guide and 3BHK service page.",
  },
  {
    question: "How long does it take to complete home interiors?",
    answer:
      "Design planning and 3D room views usually take 2 to 3 weeks. Once you approve drawings and finish samples, factory cutting and on-site fitting target 45 to 60 days for standard flats. Larger villas or civil changes follow an agreed milestone schedule.",
  },
  {
    question: "What is included in turnkey interior design?",
    answer:
      "Turnkey interior design is a complete service where one team manages the design, materials, factory work and site fitting of your home. It covers floor plan layouts, 3D views, itemized quotes (BOQs), light points, false ceilings, painting, kitchens, wardrobes, partner furniture (Veracasa, Aristo, Restly) and final snag checks. Explore turnkey services.",
  },
  {
    question: "Where is your Whitefield experience studio and which areas do you serve?",
    answer:
      "Our Whitefield experience studio is at Sy.no:207, 2nd floor, above ICICI bank, Palm Meadows, Ramagondanahalli, Whitefield, Bengaluru 560066. We are open Monday to Saturday, 10:00 AM to 7:00 PM IST. From here, our teams serve Whitefield, Sarjapur Road, Electronic City, North Bangalore, Banashankari, Indiranagar, Koramangala and villa enclaves.",
  },
  {
    question: "Do you build custom modular kitchens in Bangalore?",
    answer:
      "Yes. A modular kitchen is built from factory-made cabinets sized to your room and cooking habits. We craft L-shaped, U-shaped, parallel, straight and island kitchens using wet-safe BWP 710 plywood near sinks, HDHMR shutters, Hettich or Blum hardware and Veracasa finishes. Explore our modular kitchens and pricing guide.",
  },
  {
    question: "Do you design custom wardrobes and walk-in closets?",
    answer:
      "Yes. A custom wardrobe is a made-to-fit closet built to your wall width, room height and storage needs. We craft sliding, hinged and walk-in wardrobes using Aristo metal glass profiles and sealed shutters for smooth daily use. View styles and costs on our custom wardrobes page.",
  },
  {
    question: "How can I book an interior design consultation?",
    answer:
      "An interior design consultation starts when you share your floor plan and home goals with our team. Fill out the form below, message us on WhatsApp at +91 9900091907 or book a visit at our Whitefield studio via our Contact page. A senior designer replies within 6 business hours.",
  },
  {
    question: "Can I see or visit completed interior projects?",
    answer:
      "Yes. Browse real handover photos from 13 completed homes across the city, such as SNN Clermont in Hebbal, DNR Casablanca, Pashmina Waterfront, Nambiar Ellegenza and Mahesh & Priya in Banashankari, in our portfolio. You can also book a studio material tour or guided walkthrough by appointment.",
  },
  {
    question: "Which materials are best for wardrobes and kitchens in Bangalore?",
    answer:
      "For Bangalore's damp monsoon months, BWR (IS:303) or waterproof BWP (IS:710) plywood works best along outer walls and wet zones for strong screw hold. Factory-sealed HDHMR board works well for smooth routed bedroom doors in dry rooms. Read our wardrobe materials guide to compare options.",
  },
  {
    question: "How do I choose the right interior designer in Bangalore?",
    answer:
      "Look at photos of real finished homes, not just 3D renders. Check plywood grades and hardware brands in your written quote, confirm who handles site work versus loose furniture, and inspect real finish samples at the studio before booking. Read how we work on About Insignia Living.",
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
      <HomeEffects />
    </>
  );
}
