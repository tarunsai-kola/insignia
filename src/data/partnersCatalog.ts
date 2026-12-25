export interface PartnerCategory {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  alt: string;
  href?: string;
  linkLabel?: string;
}

export interface PartnerFeature {
  num: string;
  title: string;
  description: string;
}

export interface PartnerFinishGroup {
  category: string;
  options: string[];
  note: string;
}

export interface PartnerGalleryItem {
  src: string;
  caption: string;
  tag: string;
}

export interface PartnerReason {
  title: string;
  description: string;
}

export interface ResponsibilityRow {
  area: string;
  insignia: string;
  partner: string;
}

export interface PartnerBrandData {
  slug: "veracasa" | "aristo" | "restly";
  name: string;
  logo: string;
  logoWidth: number;
  logoHeight: number;
  eyebrow: string;
  headline: string;
  tagline: string;
  heroImage: string;
  heroAlt: string;
  seoTitle: string;
  seoDescription: string;
  originSummary: string;
  facts: Array<{ label: string; value: string }>;
  introTitle: string;
  introParagraphs: string[];
  introImage: string;
  introAlt: string;
  categoriesHeading: string;
  categoriesSubtitle: string;
  categories: PartnerCategory[];
  featuresHeading: string;
  features: PartnerFeature[];
  finishesHeading: string;
  finishesSubtitle: string;
  finishes: PartnerFinishGroup[];
  galleryHeading: string;
  gallerySubtitle: string;
  galleryNote: string;
  gallery: PartnerGalleryItem[];
  reasonsHeading: string;
  reasons: PartnerReason[];
  responsibilityNote: string;
  responsibilityRows: ResponsibilityRow[];
  ctaHeadline: string;
  ctaSubtitle: string;
  ctaButtonLabel: string;
  whatsappMessage: string;
}

export const PARTNERS_CATALOG: Record<"veracasa" | "aristo" | "restly", PartnerBrandData> = {
  veracasa: {
    slug: "veracasa",
    name: "Veracasa",
    logo: "/images/vercasa.png",
    logoWidth: 331,
    logoHeight: 79,
    eyebrow: "Curated Partner Collection • Kitchens & Living Systems",
    headline: "Veracasa Bespoke Kitchens & Living Systems",
    tagline:
      "Italian-inspired architectural kitchens and integrated living millwork — crafted in India with global-standard finishes, specified and installed by Insignia Living.",
    heroImage: "/images/veracasa-hero-hq.webp",
    heroAlt: "Veracasa modular kitchen with dark cabinetry and stone island by Insignia Living",
    seoTitle: "Veracasa Kitchens & Living Systems | Bangalore | Insignia Living",
    seoDescription:
      "Explore Veracasa custom modular kitchens, wardrobes, and living systems in Bangalore. Made in India with durable finishes like BWP ply, HDHMR, PU lacquer, and veneers.",
    originSummary: "Italian design philosophy • Manufactured in India",
    facts: [
      { label: "Design Origin", value: "Italian design philosophy" },
      { label: "Manufactured In", value: "India (custom made-to-order facility)" },
      { label: "Core Categories", value: "Modular kitchens, living systems & coordinated wardrobes" },
      { label: "Design & Delivery", value: "Insignia Living, Whitefield, Bengaluru" },
    ],
    introTitle: "Kitchens Designed Around Your Space",
    introParagraphs: [
      "Veracasa offers custom kitchens and living systems designed to suit your home. Every layout considers your space, lighting, storage needs and appliances.",
      "Unlike standard modular kitchens, Veracasa products can be customised to your room dimensions. They are made in India using premium finishes and quality hardware, with installation managed by Insignia Living.",
    ],
    introImage: "/images/veracasa-experience-hq.webp",
    introAlt: "Custom modular kitchen island with warm timber cabinetry",
    categoriesHeading: "Veracasa Product Categories",
    categoriesSubtitle:
      "Matching designs and finishes for your kitchen, dining room, living room and wardrobes.",
    categories: [
      {
        title: "Veracasa Cucine (Kitchens)",
        subtitle: "Custom-Made Kitchens",
        description:
          "Handleless island, L-shaped, U-shaped, and parallel kitchens designed around Indian cooking zones, tall pantry storage, and built-in appliances.",
        image: "/images/verkit1.webp",
        alt: "Custom modular kitchen island with warm timber cabinetry",
        href: "/kitchen-collections",
        linkLabel: "Explore Kitchen Collections",
      },
      {
        title: "Veracasa Living Systems",
        subtitle: "Media Walls, Libraries & Credenzas",
        description:
          "Custom TV wall units, illuminated glass display cabinets, consoles, and wall paneling finished to match your kitchen and dining furniture.",
        image: "/images/veracasaliving1.webp",
        alt: "Custom living room TV wall with integrated storage and lighting",
      },
      {
        title: "Integrated Wardrobes & Dressing",
        subtitle: "Matching Bedroom Wardrobes",
        description:
          "Coordinated hinged and dressing-area wardrobes using the same wood veneer, lacquer, and trim finishes selected for your main living areas.",
        image: "/images/veracasaliving2.webp",
        alt: "Custom bedroom wardrobe with coordinated wood and lacquer finishes",
        href: "/wardrobe-collections",
        linkLabel: "Explore Wardrobe Options",
      },
    ],
    featuresHeading: "Unique Design Features & Quality",
    features: [
      {
        num: "01",
        title: "Smart Kitchen Planning",
        description:
          "We plan separate areas for preparation, cooking and cleaning to make your kitchen more practical and organised.",
      },
      {
        num: "02",
        title: "Custom-Made Cabinets",
        description:
          "Cabinets are made to fit your room dimensions, ceiling height and appliance requirements.",
      },
      {
        num: "03",
        title: "Handleless Cabinet Designs",
        description:
          "Integrated channels, pocket-door appliance units, and clean tall cabinetry give your kitchen a seamless, uncluttered look without protruding handles.",
      },
      {
        num: "04",
        title: "Matching Finishes Across Your Home",
        description:
          "Use the same wood tone, lacquer shade, and brushed-metal trim across your kitchen island, dining credenza, and living room TV wall.",
      },
    ],
    finishesHeading: "Materials & Finishes",
    finishesSubtitle:
      "Choose from finishes designed for durability, easy maintenance and Bangalore's climate.",
    finishes: [
      {
        category: "Carcass & Core Substrates",
        note: "Built for Bangalore humidity and daily kitchen use.",
        options: [
          "Boiling Water Proof (BWP) marine-grade plywood options",
          "High-density moisture-resistant (HDHMR) boards",
          "Color-matched laminated interior carcasses",
          "Precision PUR edge-banding for moisture sealing",
        ],
      },
      {
        category: "Shutter & Front Finishes",
        note: "Smooth, easy-clean surfaces and natural textures.",
        options: [
          "Multi-layer matte & satin PU lacquers",
          "Textured European-style wood veneers",
          "Anti-fingerprint acrylic & matte laminates",
          "Fluted, smoked & bronze-tinted glass shutters",
        ],
      },
      {
        category: "Countertops, Backdrops & Accents",
        note: "Durable worktops paired with neat hardware.",
        options: [
          "Engineered quartz & natural marble islands",
          "Large-format porcelain / sintered slab worktops",
          "Champagne, matte black & brushed-brass aluminium profiles",
          "Integrated warm LED strip lighting",
        ],
      },
    ],
    galleryHeading: "Installations & Showcase Gallery",
    gallerySubtitle:
      "Selected Veracasa kitchen and living layouts showing finish combinations, island proportions, and illuminated storage.",
    galleryNote:
      "Representative studio displays and design installations. View physical BWP plywood, HDHMR, PU lacquer, veneer, and hardware samples at our Whitefield studio.",
    gallery: [
      {
        src: "/images/cucine1.webp",
        caption: "Custom modular island kitchen with warm timber cabinetry and recessed lighting",
        tag: "Veracasa Cucine",
      },
      {
        src: "/images/verkit2.webp",
        caption: "Minimal parallel kitchen pairing dark matte shutters with light stone counters",
        tag: "Veracasa Cucine",
      },
      {
        src: "/images/veracasaliving3.webp",
        caption: "Open-plan living and dining wall cabinetry with backlit display shelves",
        tag: "Veracasa Living",
      },
      {
        src: "/images/ver3.jpg",
        caption: "Custom dining and crockery cabinet layout in warm wood and neutral tones",
        tag: "Dining & Display",
      },
      {
        src: "/images/ver4.jpg",
        caption: "Full-height cabinet design with clean vertical lines and matte hardware",
        tag: "Custom Millwork",
      },
      {
        src: "/images/veracasa-hero-hq.webp",
        caption: "Showcase modular kitchen combining tall pantry storage, stone island, and lighting",
        tag: "Studio Showcase",
      },
    ],
    reasonsHeading: "Why Choose Veracasa",
    reasons: [
      {
        title: "Customised to Your Space",
        description:
          "Built around your floor plan and cooking style instead of rigid standard cabinet widths.",
      },
      {
        title: "Matching Designs Across Rooms",
        description:
          "Carry consistent tones and profiles easily from kitchen to living room and wardrobes.",
      },
      {
        title: "Designed for Indian Homes",
        description:
          "Combines clean modern looks with durable BWP/HDHMR substrates, chimney ducting, and practical storage.",
      },
      {
        title: "One Team Managing Your Project",
        description:
          "Planned, site-supervised, installed, and supported locally by Insignia Living in Whitefield.",
      },
    ],
    responsibilityNote:
      "To keep expectations completely transparent, here is how product sourcing and delivery responsibilities are divided on a Veracasa project:",
    responsibilityRows: [
      {
        area: "Spatial Design & 3D Renders",
        insignia: "Full layout planning, appliance zoning, lighting plan & photorealistic 3D visuals",
        partner: "Provides collection guidelines, module capabilities & technical specification sheets",
      },
      {
        area: "Manufacturing & Finishes",
        insignia: "Handles complementary non-partner carpentry, ceilings, lighting & civil site work",
        partner: "Custom-fabricates the Veracasa kitchen & living system line in its production facility",
      },
      {
        area: "Site Supervision & Installation",
        insignia: "On-site measurement, MEP coordination, installation management & final snag check",
        partner: "Supplies factory-finished modules & specified product hardware for installation",
      },
      {
        area: "Post-Handover Support",
        insignia: "Your single point of contact for adjustments, service coordination & turnkey warranty",
        partner: "Backed by applicable manufacturer product & hardware terms per final quotation",
      },
    ],
    ctaHeadline: "Experience Veracasa Finishes in Whitefield",
    ctaSubtitle:
      "Bring your floor plan to our Palm Meadows studio to inspect shutters, countertops, and appliance layouts in person.",
    ctaButtonLabel: "Book Veracasa Consultation",
    whatsappMessage:
      "Hi Insignia Living, I'd like to explore the Veracasa kitchen & living systems collection.",
  },

  aristo: {
    slug: "aristo",
    name: "Aristo",
    logo: "/images/aristo.png",
    logoWidth: 610,
    logoHeight: 171,
    eyebrow: "Curated Partner Collection • Wardrobe & Partition Systems",
    headline: "Aristo Sliding Wardrobes & Architectural Partitions",
    tagline:
      "Russian-origin engineering (founded 2003), manufactured and supported in India through KBros Aristo Pvt. Ltd. — specified, integrated, and installed by Insignia Living.",
    heroImage: "/images/walkin-1.webp",
    heroAlt: "Aristo luxury walk-in wardrobe and aluminium system installation",
    seoTitle: "Aristo Sliding Wardrobes & Partitions | Bangalore | Insignia Living",
    seoDescription:
      "Explore Aristo aluminium sliding wardrobes, walk-in closets, and glass room partitions in Bangalore. Learn Aristo's Russia-India origin, soft-close technologies, finishes, and Insignia Living installation.",
    originSummary: "Russia (origin, est. 2003) • Indo-Russian JV in Bengaluru, India",
    facts: [
      { label: "Brand Origin", value: "Russia (founded 2003)" },
      { label: "Indian Operations", value: "KBros Aristo Pvt. Ltd. (Indo-Russian JV, Bengaluru)" },
      { label: "Core Categories", value: "Sliding wardrobes, walk-in closets & room partitions" },
      { label: "Design & Integration", value: "Insignia Living, Whitefield, Bengaluru" },
    ],
    introTitle: "Engineered Aluminium Systems Built for Floor-to-Ceiling Precision",
    introParagraphs: [
      "Founded in Russia in 2003 and operating in India through the Indo-Russian joint venture KBros Aristo Pvt. Ltd. (headquartered in Bengaluru), Aristo is recognized for rigid extruded aluminium profiles, heavy-duty sliding mechanisms, and floor-to-ceiling wardrobe architecture.",
      "Unlike conventional wooden sliding doors that can warp or drag over time, Aristo's reinforced frames keep tall glass, mirror, and veneer shutters gliding silently and true — while Insignia Living designs the surrounding interiors, carcass planning, lighting, and turnkey handover.",
    ],
    introImage: "/images/aristo9.webp",
    introAlt: "Aristo floor-to-ceiling glass wardrobe system detail",
    categoriesHeading: "Aristo Product Categories",
    categoriesSubtitle:
      "Explore each dedicated Aristo system integrated seamlessly into luxury apartments, penthouses, and villas.",
    categories: [
      {
        title: "Wardrobe Collections",
        subtitle: "Sliding, Openable & Walk-In Closets",
        description:
          "Floor-to-ceiling sliding shutters, boutique walk-in dressing rooms, and slimline aluminium-frame hinged glass wardrobes.",
        image: "/images/walkin-1.webp",
        alt: "Aristo walk-in wardrobe collection",
        href: "/wardrobe-collections",
        linkLabel: "Explore Wardrobe Collections",
      },
      {
        title: "Room Partitions",
        subtitle: "Architectural Sliding Glass Dividers",
        description:
          "Minimal top-hung and slim-profile sliding partitions that divide living, dining, and home-office zones without sacrificing daylight.",
        image: "/images/partitions-hero.webp",
        alt: "Aristo glass sliding room partitions",
        href: "/room-partitions",
        linkLabel: "Explore Room Partitions",
      },
      {
        title: "Kitchen Profile Systems",
        subtitle: "Aluminium-Framed Shutters & Pantry Doors",
        description:
          "Moisture-resistant aluminium-framed glass fronts and coordinated sliding pantry doors engineered for modern luxury kitchens.",
        image: "/images/luxury-1.jpg",
        alt: "Aristo kitchen profile system integration",
        href: "/kitchen-collections",
        linkLabel: "Explore Kitchen Collections",
      },
      {
        title: "Materials & Accessories",
        subtitle: "Organizers, Pull-Outs & Lighting",
        description:
          "Modular trouser racks, velvet-lined jewellery trays, shoe pull-outs, soft-closing drawers, and recessed LED hanging rails.",
        image: "/images/materials-hero.webp",
        alt: "Aristo wardrobe materials and internal accessories",
        href: "/materials-accessories",
        linkLabel: "Explore Materials & Accessories",
      },
    ],
    featuresHeading: "Unique Technologies & Engineering",
    features: [
      {
        num: "01",
        title: "High-Grade Aluminium Profiles",
        description:
          "Rigid architectural-grade aluminium profiles (including C-type, Nova, Wave, and slimline families) resist warping, bending, and humidity shifts across tall ceiling heights.",
      },
      {
        num: "02",
        title: "Silent Roller & Glide Tracks",
        description:
          "Precision bearing rollers and heavy-duty top/bottom tracks minimize friction so wide glass or wood shutters glide effortlessly with fingertip pressure.",
      },
      {
        num: "03",
        title: "Soft-Close Dampening",
        description:
          "Integrated soft-closing mechanisms gently decelerate heavy doors near the frame edge, preventing slamming and protecting decorative glass infills.",
      },
      {
        num: "04",
        title: "Anti-Jump Safety Mechanism",
        description:
          "Engineered roller retention locks doors securely inside their tracks, delivering safe, wobble-free daily movement for families and high-use master suites.",
      },
    ],
    finishesHeading: "Material & Finish Options",
    finishesSubtitle:
      "Mix and match anodized metal frames with glass, mirror, veneer, or textured laminate infills inside one precision grid.",
    finishes: [
      {
        category: "Aluminium Profile Finishes",
        note: "Corrosion-resistant anodized and powder-coated tones.",
        options: [
          "Champagne & brushed gold metallic profiles",
          "Graphite black & matte charcoal tones",
          "Rose gold & warm bronze finishes",
          "Clear silver / satin anodized finishes",
        ],
      },
      {
        category: "Shutter Infill Panels",
        note: "Multi-material dividers supported inside rigid frames.",
        options: [
          "Back-painted & lacquered safety glass",
          "Tinted grey, bronze, frosted & fluted glass",
          "Full-height clear, grey & bronze mirrors",
          "Natural wood veneers & matte designer laminates",
        ],
      },
      {
        category: "Internal Hardware & Accessories",
        note: "Tailored internal zoning for effortless order.",
        options: [
          "Leather/velvet-lined jewellery & watch trays",
          "Pull-out trouser racks & multi-tier shoe shelves",
          "Soft-close tandem drawer stacks & laundry pull-outs",
          "Integrated sensor-controlled warm wardrobe lighting",
        ],
      },
    ],
    galleryHeading: "Installations & System Gallery",
    gallerySubtitle:
      "Selected Aristo sliding wardrobes, walk-in closets, and architectural glass configurations.",
    galleryNote:
      "Representative system displays and design installations. Test live sliding weight, soft-close dampening, and glass samples at our Whitefield studio.",
    gallery: [
      {
        src: "/images/aristo1.webp",
        caption: "Full-height sliding wardrobe system with balanced metallic division bars",
        tag: "Sliding Wardrobe",
      },
      {
        src: "/images/aristo2.webp",
        caption: "Walk-in dressing gallery integrating glass fronts and warm illuminated shelving",
        tag: "Walk-in Closet",
      },
      {
        src: "/images/aristo3.webp",
        caption: "Architectural bronze-tinted wardrobe elevation resisting visual clutter",
        tag: "Glass System",
      },
      {
        src: "/images/aristo4.webp",
        caption: "Minimalist sliding shutter layout tailored for modern Bengaluru master bedrooms",
        tag: "Bedroom Storage",
      },
      {
        src: "/images/partitions-hero.webp",
        caption: "Slim-profile sliding glass room partition separating living and private zones",
        tag: "Room Partition",
      },
      {
        src: "/images/materials-hero.webp",
        caption: "Curated internal accessories, metallic frame finishes, and decorative infill swatches",
        tag: "Finishes & Organizers",
      },
    ],
    reasonsHeading: "Why Choose Aristo",
    reasons: [
      {
        title: "No-Warp Tall Shutters",
        description:
          "Extruded aluminium frames stay straight at floor-to-ceiling spans where thick wood shutters often bow.",
      },
      {
        title: "Quiet, Effortless Daily Use",
        description:
          "Precision roller engineering, soft-close dampers, and anti-jump tracks built for high daily cycle counts.",
      },
      {
        title: "Local JV Supply & Support",
        description:
          "Backed by KBros Aristo's Bengaluru presence, keeping profile availability, glass servicing, and spares reliable.",
      },
      {
        title: "Seamless Interior Integration",
        description:
          "Insignia Living aligns Aristo frames with your room's ceiling coves, flooring, wall textures, and furniture.",
      },
    ],
    responsibilityNote:
      "Here is the exact distinction between Aristo's engineered product line and Insignia Living's studio design and execution scope:",
    responsibilityRows: [
      {
        area: "Room Design & Internal Zoning",
        insignia: "Plans wardrobe dimensions, circulation, lighting, ceiling niches & full-room styling",
        partner: "Supplies profile engineering parameters, infill specs & hardware load tolerances",
      },
      {
        area: "Profile & Sliding Fabrication",
        insignia: "Coordinates civil/false-ceiling pockets, electrical points & adjacent non-Aristo joinery",
        partner: "Manufactures genuine Aristo aluminium profiles, rollers, tracks & sliding shutter systems (KBros Aristo)",
      },
      {
        area: "Installation & Calibration",
        insignia: "Oversees scheduling, site readiness, dust-controlled installation & quality handover",
        partner: "Authorized system fabrication & precision hardware configuration matched to final site sizes",
      },
      {
        area: "Warranty & After-Sales",
        insignia: "Single-point contact for service requests, alignment checks & complete home support",
        partner: "Aristo component & profile warranty terms apply to genuine Aristo hardware per final invoice",
      },
    ],
    ctaHeadline: "Test Aristo Sliding Systems in Person",
    ctaSubtitle:
      "Experience the glide feel, soft-close dampers, fluted glass, and profile finishes at our Whitefield studio.",
    ctaButtonLabel: "Book Aristo Consultation",
    whatsappMessage:
      "Hi Insignia Living, I'd like to explore Aristo sliding wardrobes and glass room partitions.",
  },

  restly: {
    slug: "restly",
    name: "Restly",
    logo: "/images/restly.png",
    logoWidth: 511,
    logoHeight: 397,
    eyebrow: "Curated Partner Collection • Bespoke Seating & Furniture",
    headline: "Restly Bespoke Sofas, Beds & Living Furniture",
    tagline:
      "European- and Italian-inspired contemporary furniture — proudly manufactured in Electronic City, Bengaluru, and curated into cohesive room compositions by Insignia Living.",
    heroImage: "/images/rm1.webp",
    heroAlt: "Restly luxury living room sofa and lounge seating setup",
    seoTitle: "Restly Luxury Sofas, Beds & Furniture | Bangalore | Insignia Living",
    seoDescription:
      "Explore Restly bespoke sofas, motion recliners, designer beds, and dining furniture in Bangalore. Manufactured in Bengaluru with European-inspired aesthetics and styled into turnkey homes by Insignia Living.",
    originSummary: "India (Electronic City, Bengaluru) • European-inspired design",
    facts: [
      { label: "Design Sensibility", value: "European & Italian-inspired silhouettes" },
      { label: "Manufactured In", value: "India (Electronic City, Bengaluru, Karnataka)" },
      { label: "Core Categories", value: "Sofas, motion recliners, beds & dining suites" },
      { label: "Room Curation", value: "Insignia Living, Whitefield, Bengaluru" },
    ],
    introTitle: "Sculptural Comfort Tailored to Your Room's Exact Proportions",
    introParagraphs: [
      "Restly (Restly Lifestyles / Subhav Restly) combines European-inspired minimalist aesthetics with dedicated in-house furniture manufacturing in Electronic City, Bengaluru. Every sofa, recliner, bed, and lounge piece is crafted for real daily ergonomics — not just showroom photography.",
      "Through our partnership with Restly, Insignia Living lets you customize seating dimensions, L-shape configurations, upholstery leathers, and fabric palettes directly alongside your interior finishes so furniture looks architecturally anchored to the room.",
    ],
    introImage: "/images/rm2.webp",
    introAlt: "Restly tailored sofa upholstery and living suite detail",
    categoriesHeading: "Restly Product Categories",
    categoriesSubtitle:
      "Customizable loose furniture engineered for living rooms, formal lounges, dining suites, and master bedrooms.",
    categories: [
      {
        title: "Stationary & Motion Sofas",
        subtitle: "Tailored Formal & Family Seating",
        description:
          "Straight-line contemporary sofas, sectional loungers, Chesterfield-inspired silhouettes, and power-motion recliners sized to your floor plan.",
        image: "/images/restly1.jpg",
        alt: "Restly luxury sofa collection",
      },
      {
        title: "Designer Upholstered Beds",
        subtitle: "Quiet Sanctuary Master Suites",
        description:
          "Low-profile platform beds, statement stitched headboards, and coordinated bedside accents proportioned around your wall paneling.",
        image: "/images/restly3.jpg",
        alt: "Restly modern upholstered bedroom suite",
      },
      {
        title: "Dining Tables & Chairs",
        subtitle: "Architectural Anchors for Hosting",
        description:
          "Sculptural stone- and timber-topped dining tables paired with ergonomic upholstered chairs tailored to complement kitchen and crockery finishes.",
        image: "/images/restly5.jpg",
        alt: "Restly luxury dining table and seating",
      },
      {
        title: "Armchairs, Consoles & Tables",
        subtitle: "Finishing Layers & Accents",
        description:
          "Accent lounge chairs, pouffes, coffee tables, side tables, and bar stools that complete sightlines and conversation clusters.",
        image: "/images/restly6.jpg",
        alt: "Restly accent chairs and occasional tables",
      },
    ],
    featuresHeading: "Unique Features & Build Quality",
    features: [
      {
        num: "01",
        title: "Made-to-Plan Sizing",
        description:
          "Customize sofa lengths, chaise depth, and seat heights to fit your exact living-room proportions without blocking walkways or French doors.",
      },
      {
        num: "02",
        title: "Motion & Recliner Ergonomics",
        description:
          "Smooth power-motion seating and lumbar-supporting cushions engineered for family media rooms and long hosting evenings.",
      },
      {
        num: "03",
        title: "Local Bengaluru Manufacturing",
        description:
          "Built right in Electronic City, Bengaluru — enabling faster customization approvals, quality inspections, and responsive local servicing compared to risky long-haul imports.",
      },
      {
        num: "04",
        title: "Coordinated Interior Pairing",
        description:
          "Select leather and fabric swatches right next to your veneer, lime-wash, rug, and curtain samples inside the Insignia studio.",
      },
    ],
    finishesHeading: "Material & Upholstery Options",
    finishesSubtitle:
      "Select upholstery textures, leather grades, and table materials tailored to pets, families, and formal entertaining.",
    finishes: [
      {
        category: "Upholstery & Leather Options",
        note: "Tactile natural grains and easy-care weaves.",
        options: [
          "Genuine Italian-style top-grain leather options",
          "Bouclé, linen-blend & textured woven fabrics",
          "Stain-resistant performance upholstery for family zones",
          "Custom contrast piping, channel & deep-button tufting",
        ],
      },
      {
        category: "Structural Frames & Comfort",
        note: "Built for sustained shape retention and posture.",
        options: [
          "Kiln-dried solid hardwood structural frames",
          "High-resilience multi-density cushion layering",
          "Webbed / pocket-spring comfort suspension options",
          "Power-motion recliner mechanism upgrades",
        ],
      },
      {
        category: "Tabletops, Legs & Accents",
        note: "Harmonized with your interior hardware language.",
        options: [
          "Natural marble, sintered stone & solid wood tops",
          "Matte black, brushed brass & dark-bronze metal legs",
          "Walnut & smoked-oak base finishes",
          "Coordinated side tables & pouffe fabrics",
        ],
      },
    ],
    galleryHeading: "Installations & Living Gallery",
    gallerySubtitle:
      "Curated Restly seating, dining, and bedroom pieces demonstrating warm tonal palettes and clean European lines.",
    galleryNote:
      "Representative collection photographs and curated room setups. Sit-test comfort firmness and inspect leather/fabric books with our design team.",
    gallery: [
      {
        src: "/images/restly2.webp",
        caption: "Generous modular sectional proportioned for sunlit contemporary living rooms",
        tag: "Modular Sofa",
      },
      {
        src: "/images/restly4.jpg",
        caption: "Warm neutral lounge upholstery balanced with clean architectural coffee tables",
        tag: "Living Suite",
      },
      {
        src: "/images/restly7.webp",
        caption: "Refined dining and accent seating styled with cohesive timber and stone textures",
        tag: "Dining & Lounge",
      },
      {
        src: "/images/restly8.webp",
        caption: "Sculptural upholstered seating pairing tailored ergonomics with restrained lines",
        tag: "Contemporary Seating",
      },
      {
        src: "/images/restly3.jpg",
        caption: "Statement designer bed composition harmonized with muted wall finishes",
        tag: "Master Bedroom",
      },
      {
        src: "/images/restly5.jpg",
        caption: "Formal dining anchor crafted for effortless entertaining and visual warmth",
        tag: "Dining Suite",
      },
    ],
    reasonsHeading: "Why Choose Restly",
    reasons: [
      {
        title: "European Look, Local Speed",
        description:
          "Clean Italian-inspired forms manufactured locally in Bengaluru — no unpredictable international import lead times.",
      },
      {
        title: "Real Customization",
        description:
          "Choose dimensions, seat firmness, leather or weave color, and stitching details to fit your exact room.",
      },
      {
        title: "Reliable Service Access",
        description:
          "Local production in Electronic City makes re-upholstery, cushion care, and mechanism service straightforward.",
      },
      {
        title: "Styled With Your Interiors",
        description:
          "Insignia Living integrates Restly pieces alongside curtains, rugs, wall millwork, and lighting for a complete room.",
      },
    ],
    responsibilityNote:
      "Here is how Restly's furniture manufacturing is clearly separated from Insignia Living's interior design and turnkey delivery:",
    responsibilityRows: [
      {
        area: "Space Planning & Styling",
        insignia: "Plans furniture layout, circulation clearances, rug sizing, palette pairing & lighting",
        partner: "Provides collection silhouettes, size customization limits & material swatch books",
      },
      {
        area: "Furniture Manufacturing",
        insignia: "Handles fixed interiors — kitchens, wardrobes, TV walls, ceilings & lighting",
        partner: "Manufactures Restly sofas, recliners, beds & tables at its Bengaluru facility",
      },
      {
        area: "Delivery & Placement",
        insignia: "Schedules furniture delivery cleanly after dust-free completion of fixed interiors",
        partner: "Completes factory QC, protective packing, dispatch & assembly of Restly pieces",
      },
      {
        area: "After-Sales & Support",
        insignia: "Coordinates issues alongside your turnkey project handover as one contact point",
        partner: "Manufacturer warranty terms apply to Restly frames, foam & motion mechanisms per invoice",
      },
    ],
    ctaHeadline: "Curate Your Living & Bedroom Pieces With Restly",
    ctaSubtitle:
      "Share your room layout and preferred seating style — our team will pair finishes alongside your full interior palette.",
    ctaButtonLabel: "Book Restly Consultation",
    whatsappMessage:
      "Hi Insignia Living, I'd like to explore Restly sofas, beds, and custom living furniture.",
  },
};
