import JsonLd from "@/components/JsonLd";
import ServiceLandingClient, { type ServiceLandingData } from "@/components/ServiceLandingClient";
import {
  buildPageGraphSchema,
  buildPageMetadata,
} from "@/lib/seo";

const PAGE_DATA: ServiceLandingData = {
  slug: "3bhk-interior-designers-bangalore",
  breadcrumbLabel: "3BHK Interior Designers",
  eyebrow: "Complete Apartment Interiors • Bangalore",
  title: "3BHK Interior Designers Bangalore",
  subtitle:
    "Cohesive full-home design for premium 3BHK residences — unifying Veracasa modular kitchens, Aristo wardrobes, Restly seating, lighting, and precision execution under one studio.",
  heroImage: "/hero/hero-2.webp",
  heroAlt: "3BHK luxury living room TV feature wall in Bangalore",
  calculatorType: "home",
  facts: [
    { label: "Typical Homes", value: "1,500 – 2,400 sq.ft. 3BHK apartments" },
    { label: "Typical Scope", value: "Kitchen, 3 bedrooms, living, dining & foyer" },
    { label: "Execution Model", value: "Single-point design & turnkey handover" },
    { label: "Studio Location", value: "Palm Meadows, Whitefield, Bengaluru" },
  ],
  introEyebrow: "Tailored 3BHK Architecture",
  introTitle: "One Design Language From Foyer to Master Suite",
  directAnswer: {
    label: "Quick Answer — Planning a 3BHK Home",
    answer:
      "Designing a 1,500–2,400 sq.ft. 3BHK home in Bangalore takes 2–3 weeks of layout and 3D freeze followed by 45–60 days of modular execution—requiring coordinated storage depth across kitchen wet zones, 3 distinct bedroom suites, utility cabinetry, and layered lighting.",
  },
  introParagraphs: [
    "In most Bangalore 3BHK apartments, bedrooms, kitchen, and living rooms feel disconnected because different vendors handle each room. Insignia Living plans every zone together — matching veneer grains, metal profile tones, lighting temperatures, and storage depth so a 1,800 sq.ft. home feels calm, spacious, and architecturally intentional.",
    "We clearly separate Insignia's own design, civil coordination, and turnkey execution from curated partner systems like Veracasa kitchens, Aristo aluminium wardrobes, and Restly upholstered furniture — giving you transparent specifications and a single accountable team.",
  ],
  introImage: "/images/veracasaliving1.webp",
  introAlt: "3BHK living and dining architectural wall millwork",
  modulesHeading: "What Our 3BHK Design Scope Covers",
  modulesSubtitle:
    "Every room is engineered around storage capacity, daylight, electrical planning, and low-maintenance durability.",
  modules: [
    {
      num: "01",
      title: "Kitchen & Utility",
      description:
        "BWP-plywood wet zones, tall pantry storage, chimney ducting, quartz counters, and Veracasa modular fronts planned around daily Indian cooking.",
    },
    {
      num: "02",
      title: "Living, Dining & Foyer",
      description:
        "Architectural TV wall, concealed wiring, shoe foyer credenza, fluted wall paneling, and curated Restly sofa/dining proportions.",
    },
    {
      num: "03",
      title: "Three Bedroom Suites",
      description:
        "Master, kids', and guest wardrobes using Aristo aluminium sliding or hinged systems, soft-close drawers, headboards, and dressing niches.",
    },
    {
      num: "04",
      title: "Lighting, Ceilings & Styling",
      description:
        "Warm 2700K–3000K layered lighting, cove profiles, wallpaper/lime-wash accents, electrical relocation, and white-glove handover.",
    },
  ],
  comparisonSection: {
    eyebrow: "Apartment Size Guide",
    heading: "2BHK vs. 3BHK Interior Design Requirements in Bangalore",
    intro:
      "Scaling from a compact 2BHK to a 3BHK apartment changes spatial zoning, kitchen countertop workflow, wardrobe volume, and handover logistics more than simply adding one extra bedroom.",
    caption: "Comparison of 2BHK vs. 3BHK Spatial Planning, Storage & Budget Requirements",
    headers: ["Planning Dimension", "2BHK Apartments (Approx. 1,000–1,400 sq.ft.)", "3BHK Residences (Approx. 1,500–2,400 sq.ft.)"],
    rows: [
      {
        label: "Wardrobe & Storage Allocation",
        cells: [
          "Two bedroom wardrobes; sliding doors often win where walkways stay under 30 inches.",
          "Three distinct bedroom wardrobes (Master walk-in or Aristo glass slider + Kid/Study flex + Guest/Parent room).",
        ],
      },
      {
        label: "Modular Kitchen Configuration",
        cells: [
          "Compact Parallel or L-shaped kitchen with tall broom/pantry column optimizing corner accessibility.",
          "Spacious L-shaped, U-shaped, or peninsula layout incorporating separate utility sink cabinet and built-in appliance tower.",
        ],
      },
      {
        label: "Living, Dining & Pooja Zoning",
        cells: [
          "Integrated dining-living TV unit with floating foyer shoe bench to keep central floor open.",
          "Dedicated foyer screen/partition, crockery bar unit, pooja alcove millwork, and work-from-home desk.",
        ],
      },
      {
        label: "Indicative Turnkey Budget Range",
        cells: [
          "₹9.5L–₹14.5L Essential · ₹13.3L–₹20.3L Signature · ₹17.6L–₹26.8L Bespoke Italian (/2bhk-interior-design-cost).",
          "₹14.0L–₹22.0L Essential · ₹19.6L–₹30.8L Signature · ₹25.9L–₹40.7L Bespoke Italian (/3bhk-interior-design-cost).",
        ],
      },
      {
        label: "Target Execution Window",
        cells: [
          "Typically 45 days post drawing & swatch sign-off for standard modular apartment scopes.",
          "Typically 45–60 days post freeze depending on veneer paneling, vanities, and ceiling complexity.",
        ],
      },
    ],
  },
  orderedStepsSection: {
    eyebrow: "Apartment Sequence",
    heading: "5-Step Workflow for 3BHK Apartment Handovers",
    intro:
      "Executing rooms in the right dependency order avoids post-handover touchups and society gate delays:",
    steps: [
      {
        title: "Register apartment work permits & lift rules",
        detail: "Align with Prestige, Sobha, Brigade, or local apartment associations before scheduling on-site civil work.",
      },
      {
        title: "Complete electrical chasing & AC piping first",
        detail: "Finalise concealed HDMI, profile strips, and bed switch heights before gypsum ceiling boarding.",
      },
      {
        title: "Run plumbing & tiling before kitchen carcass arrival",
        detail: "Confirm backsplash clearance, utility dishwasher taps, and bathroom vanity outlets ahead of modular fitment.",
      },
      {
        title: "Install factory wardrobes, kitchen boxes & counters",
        detail: "Fit pre-finished carcasses cleanly once first coat wall painting finishes, protecting shutters during quartz templating.",
      },
      {
        title: "Deliver loose furniture, mirrors & final lighting trim",
        detail: "Place Restly sofas/beds, install Aristo sliding glass panels, clean apartment deep, and verify every hinge.",
      },
    ],
  },
  linksHeading: "Plan Your 3BHK Budget & Explore Styles",
  relatedLinks: [
    {
      label: "Pricing Guide",
      title: "3BHK Interior Design Cost",
      note: "Indicative Essential, Signature & Bespoke ranges in Bangalore",
      href: "/3bhk-interior-design-cost",
    },
    {
      label: "Kitchen Systems",
      title: "Italian-Inspired Modular Kitchens",
      note: "Veracasa island, L-shape & parallel kitchen options",
      href: "/modular-kitchens-bangalore",
    },
    {
      label: "Wardrobe Systems",
      title: "Walk-in & Sliding Wardrobes",
      note: "Aristo aluminium-frame wardrobes & internal organizers",
      href: "/wardrobes-bangalore",
    },
    {
      label: "Local Studio",
      title: "Luxury Home Interiors Whitefield",
      note: "Visit our Palm Meadows experience centre near ITPL & Varthur",
      href: "/interior-designers-in-whitefield",
    },
  ],
  faqs: [
    {
      question: "How long does a full 3BHK interior project take in Bangalore?",
      answer:
        "Design freeze and 3D visualization typically take 2–3 weeks. Once drawings and materials are signed off, factory production and on-site installation for standard modular scopes target 45–60 days depending on civil/ceiling work.",
    },
    {
      question: "What factors influence 3BHK interior cost the most?",
      answer:
        "Carpet area, kitchen layout, carcass grade (BWP ply vs HDHMR), shutter finishes (laminate vs matte PU lacquer vs veneer/glass), hardware tier, and whether loose furniture like sofas and beds are included.",
    },
    {
      question: "Do you handle builder apartments in Whitefield, Sarjapur Road & Hebbal?",
      answer:
        "Yes — our teams work across Prestige, Sobha, Brigade, and boutique communities throughout East, South-East, and North Bangalore.",
    },
    {
      question: "Can I visit a showroom before committing?",
      answer:
        "Yes. Visit our Palm Meadows, Whitefield studio to inspect full-size shutters, Aristo sliding mechanisms, quartz slabs, and hardware samples with a senior designer.",
    },
  ],
  ctaTitle: "Design Your Bangalore 3BHK With Clarity",
  ctaSubtitle:
    "Share your floor plan and preferred timeline — our senior designer will walk you through layouts, finishes, and a transparent estimate.",
  ctaButton: "Book 3BHK Consultation",
  whatsappMsg:
    "Hi Insignia Living, I'm looking for 3BHK interior designers in Bangalore and would like to discuss my floor plan.",
};

export const metadata = buildPageMetadata({
  path: `/${PAGE_DATA.slug}`,
  title: "3BHK Interior Designers Bangalore | Insignia Living",
  description:
    "Bespoke 3BHK interior designers in Bangalore. Cohesive kitchens, Aristo wardrobes, Restly seating, lighting, and turnkey execution from our Whitefield studio.",
  ogImage: PAGE_DATA.heroImage,
  ogType: "website",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildPageGraphSchema({
          path: `/${PAGE_DATA.slug}`,
          name: "3BHK Interior Designers Bangalore | Insignia Living",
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
            serviceType: "Turnkey 3BHK Apartment Interior Design, Kitchens & Wardrobes",
            description: PAGE_DATA.subtitle,
          },
          faqs: PAGE_DATA.faqs,
        })}
      />
      <ServiceLandingClient data={PAGE_DATA} />
    </>
  );
}
