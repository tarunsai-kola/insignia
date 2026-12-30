import JsonLd from "@/components/JsonLd";
import ServiceLandingClient, { type ServiceLandingData } from "@/components/ServiceLandingClient";
import {
  buildPageGraphSchema,
  buildPageMetadata,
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
  directAnswer: {
    label: "Quick Answer — What Turnkey Covers",
    answer:
      "Turnkey interior design places architectural space planning, 3D renders, itemized BOQs, civil and electrical changes, gypsum ceilings, custom kitchens, wardrobes, furniture curation, and final handover under one contract and project manager.",
  },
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
  comparisonSection: {
    eyebrow: "Execution Comparison",
    heading: "Factory-Made Modular vs. On-Site Carpenter Interiors",
    intro:
      "Bangalore homeowners often weigh machine-finished factory modular cabinetry against traditional local carpenter work on site. Here is how both execution methods compare in apartment and villa projects.",
    caption: "Comparison of Factory-Made Modular Interiors vs. On-Site Carpenter Fabrication",
    headers: ["Criteria", "Factory-Made Modular (Turnkey)", "Traditional On-Site Carpentry"],
    rows: [
      {
        label: "Panel Cutting & Edge-Banding",
        cells: [
          "CNC-cut dimensions with machine-pressed PUR edge-banding that seals plywood/HDHMR edges from kitchen steam and monsoon humidity.",
          "Hand-sawed cuts with manually pasted PVC tape, leaving small corner seams vulnerable to moisture peeling.",
        ],
      },
      {
        label: "Surface Finish Consistency",
        cells: [
          "Dust-free booth lacquer, anti-fingerprint acrylic, and calibrated press lamination applied smoothly across shutters.",
          "Brushed or roller polishing on site often picks up ambient apartment dust and slight grain unevenness.",
        ],
      },
      {
        label: "On-Site Noise, Dust & Society Hours",
        cells: [
          "Major cutting happens in the Bengaluru factory; apartment site teams handle clean assembly within gated society noise curfews.",
          "Weekslong wood sawing, sanding, and adhesive fumes inside the flat create dust and neighbour restrictions.",
        ],
      },
      {
        label: "Complex Wall Adjustments",
        cells: [
          "Factory tolerances pair with scribed site fillers so flush floor-to-ceiling wardrobes still hug slanted builder walls tightly.",
          "Direct wall-to-wall scribing handles odd pillar curves immediately without shipping wait time.",
        ],
      },
      {
        label: "BOQ & Schedule Predictability",
        cells: [
          "Frozen 3D drawings lock exact module pricing and parallel 45–60 day fabrication timelines.",
          "Material wastage, hardware add-ons, and artisan attendance can stretch delivery dates and final cost.",
        ],
      },
    ],
  },
  orderedStepsSection: {
    eyebrow: "Buyer Verification Guide",
    heading: "5 Checks Before Signing a Turnkey Interior Contract",
    intro:
      "Protect quality and schedule predictability across any turnkey quotation in Bangalore:",
    steps: [
      {
        title: "Verify core board grades per room",
        detail: "Confirm IS:710 BWP waterproof ply around kitchen sinks/utility zones and calibrated BWR or HDHMR in dry wardrobes.",
      },
      {
        title: "Audit edge-banding and hardware model names",
        detail: "Ensure the BOQ names exact Hettich or Blum drawer runners and factory edge-banding rather than generic soft-close notes.",
      },
      {
        title: "Separate proprietary partner warranties",
        detail: "Review distinct product specifications for third-party systems like Aristo aluminium rails, Veracasa modules, and Restly seating.",
      },
      {
        title: "Freeze electrical & ceiling layouts before production",
        detail: "Coordinate chandelier points, profile LED drivers, and hob chimney duct paths prior to cutting any wood panels.",
      },
      {
        title: "Walk through physical finish samples",
        detail: "Inspect full shutters and quartz joints at the Whitefield studio rather than relying strictly on 3D digital swatches.",
      },
    ],
  },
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
    "Turnkey interior designers in Bangalore offering single-point 3D design, civil coordination, factory modular fabrication and transparent itemized BOQs.",
  ogImage: PAGE_DATA.heroImage,
  ogType: "website",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildPageGraphSchema({
          path: `/${PAGE_DATA.slug}`,
          name: "Turnkey Interior Designers Bangalore | Insignia Living",
          description: PAGE_DATA.subtitle,
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: PAGE_DATA.breadcrumbLabel, path: `/${PAGE_DATA.slug}` },
          ],
          image: PAGE_DATA.heroImage,
          imageCaption: PAGE_DATA.title,
          service: {
            name: PAGE_DATA.title,
            serviceType: "Turnkey Residential Interior Architecture & Modular Execution",
            description: PAGE_DATA.subtitle,
          },
          faqs: PAGE_DATA.faqs,
        })}
      />
      <ServiceLandingClient data={PAGE_DATA} />
    </>
  );
}
