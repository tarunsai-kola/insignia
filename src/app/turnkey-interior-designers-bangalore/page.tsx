import JsonLd from "@/components/JsonLd";
import ServiceLandingClient, { type ServiceLandingData } from "@/components/ServiceLandingClient";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildImageObjectSchema,
  buildPageMetadata,
  buildServiceSchema,
} from "@/lib/seo";

const PAGE_DATA: ServiceLandingData = {
  slug: "turnkey-interior-designers-bangalore",
  breadcrumbLabel: "Turnkey Interior Designers",
  eyebrow: "End-to-End Design & Build • Bangalore",
  title: "Turnkey Interior Designers Bangalore",
  subtitle:
    "One accountable studio from architectural concept and 3D visualization to civil coordination, modular fabrication, partner-brand integration, and final white-glove handover.",
  heroImage: "/hero/hero-4.webp",
  heroAlt: "Turnkey luxury interior kitchen and living execution in Bangalore",
  calculatorType: "home",
  facts: [
    { label: "Execution Model", value: "Single contract, single project manager" },
    { label: "Coverage", value: "3BHKs, 4BHKs, penthouses & luxury villas" },
    { label: "Partner Lines", value: "Veracasa, Aristo & Restly integrated cleanly" },
    { label: "Studio Location", value: "Palm Meadows, Whitefield, Bengaluru" },
  ],
  introEyebrow: "Zero Vendor Juggling",
  introTitle: "One Studio Accountable for Every Millimeter",
  introParagraphs: [
    "Managing separate carpenters, false-ceiling contractors, electricians, stone fabricators, and furniture vendors causes delays, mismatched finishes, and blame-shifting. Insignia Living delivers true turnkey execution: one design team, one itemized BOQ, one project schedule, and one point of handover responsibility.",
    "We clearly separate what Insignia designs, executes, and manufactures directly versus proprietary partner-brand systems (Veracasa kitchens, Aristo sliding wardrobes/partitions, Restly seating & beds) — so you always know exactly who builds each piece and which warranty backs it.",
  ],
  introImage: "/images/veracasa-experience-hq.webp",
  introAlt: "Turnkey architectural kitchen and island execution detail",
  modulesHeading: "How Our Turnkey Process Works",
  modulesSubtitle:
    "Structured checkpoints keep quality, budgets, and timelines predictable from brief to key handover.",
  modules: [
    {
      num: "01",
      title: "Concept & Space Study",
      description:
        "On-site laser measurements, circulation study, storage audit, lighting intent, and initial budget alignment.",
    },
    {
      num: "02",
      title: "3D & Material Freeze",
      description:
        "Photorealistic 3D views alongside physical veneer, lacquer, quartz, Aristo profile, and upholstery swatch sign-off.",
    },
    {
      num: "03",
      title: "Factory & Site Execution",
      description:
        "Parallel off-site modular manufacturing and on-site civil, electrical, false-ceiling, and painting supervision.",
    },
    {
      num: "04",
      title: "Snag Check & Handover",
      description:
        "Hardware alignment, lighting scene checks, deep cleaning, furniture placement, and documented handover checklist.",
    },
  ],
  linksHeading: "Explore Related Services & Locations",
  relatedLinks: [
    {
      label: "Villa Interiors",
      title: "Luxury Villa Interior Designers",
      note: "End-to-end execution for multi-level estates & gated villas",
      href: "/luxury-villa-interiors-bangalore",
    },
    {
      label: "3BHK Service",
      title: "3BHK Interior Designers Bangalore",
      note: "Unified full-home design for premium Bangalore apartments",
      href: "/3bhk-interior-designers-bangalore",
    },
    {
      label: "Local Studio",
      title: "Premium Interior Designers Sarjapur Road",
      note: "Dedicated project supervision across South-East Bangalore",
      href: "/interior-designers-in-sarjapur-road",
    },
    {
      label: "Partner Transparency",
      title: "Explore Partner Collections",
      note: "See how Veracasa, Aristo & Restly fit within turnkey scope",
      href: "/aristo",
    },
  ],
  faqs: [
    {
      question: "What is included in a turnkey interior design contract?",
      answer:
        "Architectural space planning, 3D visuals, itemized BOQ, electrical/lighting plans, false ceilings, wall finishes, custom modular kitchens & wardrobes, partner-brand integration, site supervision, installation, and final snag inspection.",
    },
    {
      question: "How is Insignia's work separated from partner-brand products?",
      answer:
        "Insignia Living manages design, site work, coordination, non-partner joinery, and single-point handover. Proprietary items like Aristo aluminium systems, Veracasa kitchen modules, and Restly furniture are manufactured by those brands and itemized clearly in your final quotation.",
    },
    {
      question: "Do you provide written milestone schedules before work starts?",
      answer:
        "Yes. After design and material freeze, every turnkey project receives a stage-wise payment and execution schedule with weekly progress updates from your assigned project lead.",
    },
    {
      question: "Which Bangalore areas do you serve for turnkey projects?",
      answer:
        "Whitefield, Palm Meadows, Varthur, Sarjapur Road, Electronic City, Indiranagar, Koramangala, Hebbal, Yelahanka, and select villa communities across Bengaluru.",
    },
  ],
  ctaTitle: "Ready for Hassle-Free Turnkey Execution?",
  ctaSubtitle:
    "Meet our design and project leadership at our Whitefield studio to review BOQ transparency, sample boards, and timelines.",
  ctaButton: "Book Turnkey Consultation",
  whatsappMsg:
    "Hi Insignia Living, I'm interested in turnkey interior design and execution in Bangalore.",
};

export const metadata = buildPageMetadata({
  path: `/${PAGE_DATA.slug}`,
  title: "Turnkey Interior Designers Bangalore | Insignia Living",
  description:
    "Turnkey interior designers in Bangalore offering single-point design, 3D visualization, civil coordination, modular fabrication, and partner-brand integration with transparent BOQs.",
  ogImage: PAGE_DATA.heroImage,
  ogType: "website",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: PAGE_DATA.breadcrumbLabel, path: `/${PAGE_DATA.slug}` },
        ])}
      />
      <JsonLd
        data={buildServiceSchema({
          name: PAGE_DATA.title,
          description: PAGE_DATA.subtitle,
          path: `/${PAGE_DATA.slug}`,
          image: PAGE_DATA.heroImage,
        })}
      />
      <JsonLd data={buildFaqSchema(PAGE_DATA.faqs)} />
      <JsonLd data={buildImageObjectSchema(PAGE_DATA.heroImage, PAGE_DATA.title)} />
      <ServiceLandingClient data={PAGE_DATA} />
    </>
  );
}
