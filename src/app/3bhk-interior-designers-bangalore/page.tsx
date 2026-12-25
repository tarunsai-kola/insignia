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
