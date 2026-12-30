"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  PRIMARY_PHONE_DISPLAY,
  PRIMARY_PHONE_TEL,
  buildWhatsAppUrl,
} from "@/lib/leadConfig";
import "@/components/guides.css";
import "@/components/partners.css";

export interface VillaFaqItem {
  question: string;
  answer: string;
}

const VILLA_FACTS = [
  { label: "Bangalore Corridors", value: "Whitefield, Sarjapur Road & Hebbal" },
  { label: "Turnkey Timeline", value: "60 – 90 Days Multi-Level Handover" },
  { label: "Partner Systems", value: "Veracasa, Aristo & Restly" },
  { label: "Studio Location", value: "Palm Meadows, Whitefield" },
];

const VILLA_SPACES = [
  {
    tag: "Living & Dining Design",
    title: "Living Room & Dining Design",
    description:
      "Double-height living lounges, bookmatched stone TV walls, formal dining zones, and custom Restly sofas and armchairs proportioned for entertaining across ground floors.",
    image: "/hero/hero-2.webp",
    alt: "Luxury villa living room and TV feature wall designed by Insignia Living in Bangalore",
    href: "/restly",
    linkLabel: "Explore Living Furniture",
  },
  {
    tag: "Master Bedroom Interiors",
    title: "Master Bedroom Interiors",
    description:
      "Calm master bedroom suites featuring fluted timber panelling, upholstered headboards, warm 2700K–3000K layered lighting, and integrated study or lounge alcoves.",
    image: "/hero/hero-3.webp",
    alt: "Luxury villa master bedroom with fluted walnut paneling and warm cove lighting",
    href: "/3bhk-interior-designers-bangalore",
    linkLabel: "Explore Bedroom Systems",
  },
  {
    tag: "Luxury Modular Kitchens",
    title: "Luxury Modular Kitchens",
    description:
      "Architectural show islands paired with closed wet Indian kitchens—built with BWP-grade cabinetry, quartz countertops, tall pantry towers, and European hardware.",
    image: "/images/veracasa-experience-hq.webp",
    alt: "Italian-inspired villa modular kitchen with island counter and tall cabinetry",
    href: "/modular-kitchens-bangalore",
    linkLabel: "Explore Modular Kitchens",
  },
  {
    tag: "Walk-in Wardrobes",
    title: "Walk-in Wardrobes",
    description:
      "Custom floor-to-ceiling Aristo aluminium-profile walk-in closets with smoked or clear glass shutters, island jewellery organizers, and integrated vertical LED rails.",
    image: "/images/walkin-1.webp",
    alt: "Custom walk-in wardrobe with glass shutters and integrated interior lighting",
    href: "/wardrobes-bangalore",
    linkLabel: "Explore Walk-in Wardrobes",
  },
];

const MATERIAL_SWATCHES = [
  {
    title: "Wood Veneers",
    note: "Natural walnut & smoked-oak architectural veneers for feature walls and passage doors.",
    image: "/images/m1.webp",
    alt: "Modular cabinet finish panels in matte charcoal, warm neutral, taupe and white",
    w: 1500,
    h: 1000,
  },
  {
    title: "Architectural Timber",
    note: "Precision-fluted timber slats, acoustic panels, and warm false-ceiling inlays.",
    image: "/images/m2.webp",
    alt: "Architectural timber millwork and fluted wood wall panels",
    w: 1250,
    h: 1000,
  },
  {
    title: "Matte Lacquer & Textures",
    note: "Low-sheen PU lacquer shutters, lime-wash wall textures, and tonal laminate cores.",
    image: "/images/m3.webp",
    alt: "Matte lacquer and textured interior surface finishes",
    w: 1200,
    h: 800,
  },
  {
    title: "Stone & Bronze Accents",
    note: "Engineered quartz slabs, natural marble islands, and brushed bronze aluminium profiles.",
    image: "/images/m4.webp",
    alt: "Natural stone countertops paired with brushed bronze metallic accents",
    w: 1250,
    h: 1000,
  },
];

const MATERIAL_SPECS = [
  {
    category: "Core Joinery & Carcass",
    note: "Moisture-resilient substrates engineered for Bengaluru's monsoon humidity.",
    options: [
      "BWP 710 boiling-waterproof plywood in wet kitchen & vanity zones",
      "High-density HDHMR & calibrated ply cores for dry bedrooms and study walls",
      "Pur-bonded edge-banding on factory-finished modular panels",
    ],
  },
  {
    category: "Hardware & Partition Systems",
    note: "Specified for silent multi-year movement across high-use villa doors.",
    options: [
      "Blum & Hettich soft-close hinges, concealed tandem drawers & tall larders",
      "Aristo aluminium sliding wardrobe channels & floor-to-ceiling room partitions",
      "Automated sensor LED wardrobe strips and layered 2700K–3000K lighting",
    ],
  },
  {
    category: "Furniture & Finishes",
    note: "Clearly separated between Insignia execution and partner collections.",
    options: [
      "Veracasa custom modular kitchens and architectural living storage",
      "Restly European-inspired sofas, motion recliners, dining tables & beds",
      "Custom loose furniture, stone slabs, and drapery coordinated on site",
    ],
  },
];

const VILLA_PROCESS = [
  {
    num: "01",
    title: "Architectural & Site Audit",
    description:
      "On-site laser measurement across ground, upper, and terrace levels—mapping beams, plumbing lines, daylight orientation, and structural scope.",
  },
  {
    num: "02",
    title: "Multi-Floor Space Planning",
    description:
      "Unified zoning for formal living, dining, wet/dry kitchens, master suites, guest bedrooms, and home offices so every level shares one flow.",
  },
  {
    num: "03",
    title: "3D Visualization & Material Freeze",
    description:
      "Photorealistic 3D views alongside physical veneer, PU lacquer, quartz slab, Aristo profile, and upholstery swatch approvals at our Whitefield studio.",
  },
  {
    num: "04",
    title: "Civil, Electrical & HVAC Sync",
    description:
      "Detailed working drawings for concealed lighting, false ceilings, electrical points, marble/wood flooring upgrades, and vanity plumbing.",
  },
  {
    num: "05",
    title: "In-House & Partner Fabrication",
    description:
      "Precision modular manufacturing with stage-wise quality checks alongside Veracasa, Aristo, and Restly production schedules.",
  },
  {
    num: "06",
    title: "Installation & Turnkey Handover",
    description:
      "Supervised multi-floor installation, hardware alignment, lighting checks, deep cleaning, and white-glove key handover.",
  },
];

const COMPLETED_VILLA_PROJECTS = [
  {
    location: "Muthanallur, Off Sarjapur Road",
    title: "Nambiar Ellegenza",
    description:
      "Completed bespoke interiors for a gated luxury villa community by Nambiar Builders off Sarjapur Road, Bengaluru.",
    image: "/portfolio-galleries/nambiar/thumb/01.webp",
    alt: "Nambiar Ellegenza luxury villa living room interiors off Sarjapur Road Bangalore",
    href: "/portfolio?project=nambiar",
    linkLabel: "View 29 Project Photos",
  },
  {
    location: "Koramangala / Embassy Boulevard",
    title: "Mr. Bala Residence",
    description:
      "Completed premium residential villa interiors with custom woodwork, layered ceilings, and curated furnishings.",
    image: "/portfolio-galleries/embassy/thumb/02.webp",
    alt: "Mr. Bala luxury villa interiors in Bangalore by Insignia Living",
    href: "/portfolio?project=embassy",
    linkLabel: "View 15 Project Photos",
  },
  {
    location: "Rajajinagar, Bengaluru",
    title: "Brigade Gateway Villa (2,800 sq.ft.)",
    description:
      "Luxury villa living room featuring fluted wall paneling, backlit display shelves, and custom upholstery for Asha Kumar.",
    image: "/images/p1.webp",
    alt: "Completed luxury villa living room with fluted paneling at Brigade Gateway Bangalore",
    href: "/portfolio#Portfolio",
    linkLabel: "Explore Featured Portfolio",
  },
  {
    location: "Nandi Hills Outskirts",
    title: "Nandi Hills Villa (15,000 sq.ft.)",
    description:
      "Expansive estate villa living and dining interiors with custom grey sectional seating and walnut paneling for the Iyer Family.",
    image: "/images/p7.webp",
    alt: "Nandi Hills luxury villa living room with walnut paneling in Bangalore",
    href: "/portfolio#Portfolio",
    linkLabel: "Explore Featured Portfolio",
  },
];

const VILLA_TIERS = [
  {
    id: "essential",
    name: "Essential Villa Turnkey",
    priceRange: "₹32.0L – ₹55.0L",
    rateNote: "Indicative 4+ BHK / Villa Range",
    idealFor:
      "Independent houses and starter row villas prioritizing durable modular storage and clean architectural lighting.",
    inclusions: [
      "Main modular kitchen + closed utility kitchen",
      "Full-height modular wardrobes across 4 bedrooms",
      "Living TV console, foyer cabinetry & dining sideboard",
      "False ceiling cove lighting & interior painting",
      "Hettich soft-close hardware across modules",
    ],
  },
  {
    id: "signature",
    name: "Signature Architectural Villa",
    badge: "Most Requested",
    priceRange: "₹44.8L – ₹77.0L",
    rateNote: "Custom Millwork + Walk-In Closets",
    idealFor:
      "Gated villas in Whitefield, Sarjapur Road & Hebbal seeking fluted veneers, PU finishes, and glass walk-in closets.",
    inclusions: [
      "Veracasa island kitchen + Blum/Hettich tall pantry units",
      "Master walk-in closet with Aristo bronze glass enclosures",
      "Fluted timber & stone feature walls across living zones",
      "Room partitions, study library & vanity millwork",
      "Single-point turnkey project supervision",
    ],
  },
  {
    id: "italian",
    name: "Bespoke Italian Estate",
    priceRange: "₹59.2L – ₹1.02 Cr+",
    rateNote: "Turnkey Including Loose Furniture",
    idealFor:
      "Large estate residences integrating custom stone work, false-ceiling timber inlays, and Restly / Veracasa furniture.",
    inclusions: [
      "Bespoke veneer & matte PU cabinetry across all floors",
      "Showpiece island kitchen + closed wet kitchen suite",
      "Restly sofas, recliners, beds & bespoke dining tables",
      "DALI / magnetic track architectural lighting plans",
      "End-to-end civil coordination & handover styling",
    ],
  },
];

export default function VillaLandingClient({ faqs }: { faqs: VillaFaqItem[] }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [calcSubOpen, setCalcSubOpen] = useState(false);
  const [aristoSubOpen, setAristoSubOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        setCalcSubOpen(false);
        setAristoSubOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileMenuOpen]);

  const closeNav = () => {
    setMobileMenuOpen(false);
    setCalcSubOpen(false);
    setAristoSubOpen(false);
  };

  const openConsultation = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    closeNav();
    window.dispatchEvent(new CustomEvent("open-book-consultation"));
  };

  const openCalculator = (
    type: "home" | "kitchen" | "wardrobe",
    e?: React.MouseEvent
  ) => {
    if (e) e.preventDefault();
    closeNav();
    window.dispatchEvent(new CustomEvent("open-cost-calculator", { detail: { type } }));
  };

  const waUrl = buildWhatsAppUrl(
    "Hi Insignia Living, I'm looking for luxury villa interior designers in Bangalore and would like to discuss my villa project."
  );

  return (
    <div className="guide-shell partner-page-shell">
      <div className="noise-overlay" aria-hidden="true" />

      {/* Navigation */}
      <nav className={`nav${scrolled ? " scrolled" : ""}`} id="mainNav">
        <Link href="/" className="nav-logo" aria-label="Insignia Living home" onClick={closeNav}>
          <img
            src="/images/blacklogo.webp"
            alt="INSIGNIA"
            className="logo-light"
            width={150}
            height={40}
            loading="eager"
            decoding="async"
          />
          <img
            src="/images/whitelogo.webp"
            alt="INSIGNIA"
            className="logo-dark"
            width={150}
            height={40}
            loading="eager"
            decoding="async"
          />
        </Link>
        <button
          type="button"
          className="nav-toggle"
          id="navToggle"
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((v) => !v)}
        >
          <i className={`fas ${mobileMenuOpen ? "fa-times" : "fa-bars"}`} />
        </button>
        <ul className={`nav-links${mobileMenuOpen ? " open" : ""}`} id="navLinks">
          <li>
            <Link href="/" onClick={closeNav}>
              Home
            </Link>
          </li>
          <li>
            <Link href="/about" onClick={closeNav}>
              About
            </Link>
          </li>
          <li>
            <Link href="/portfolio" onClick={closeNav}>
              Portfolio
            </Link>
          </li>
          <li className="calc-menu-item">
            <a
              href="/cost-calculator?type=home"
              className={`calc-trigger${calcSubOpen ? " expanded" : ""}`}
              onClick={(e) => {
                if (
                  typeof window !== "undefined" &&
                  window.innerWidth <= 1024 &&
                  !calcSubOpen
                ) {
                  e.preventDefault();
                  setCalcSubOpen(true);
                  setAristoSubOpen(false);
                } else {
                  openCalculator("home", e);
                }
              }}
            >
              Cost Calculators <i className="fas fa-chevron-down" style={{ fontSize: "8px" }} />
            </a>
            <ul className={`calc-sub-dropdown${calcSubOpen ? " show" : ""}`}>
              <li>
                <a
                  href="/cost-calculator?type=home"
                  onClick={(e) => openCalculator("home", e)}
                >
                  Home Interior Cost Calculator
                </a>
              </li>
              <li>
                <a
                  href="/cost-calculator?type=kitchen"
                  onClick={(e) => openCalculator("kitchen", e)}
                >
                  Modular Kitchen Cost Calculator
                </a>
              </li>
              <li>
                <a
                  href="/cost-calculator?type=wardrobe"
                  onClick={(e) => openCalculator("wardrobe", e)}
                >
                  Wardrobe Cost Calculator
                </a>
              </li>
            </ul>
          </li>
          <li>
            <Link href="/services" className="active" onClick={closeNav}>
              Services
            </Link>
          </li>
          <li>
            <Link href="/veracasa" onClick={closeNav}>
              Veracasa
            </Link>
          </li>
          <li>
            <Link href="/restly" onClick={closeNav}>
              Restly
            </Link>
          </li>
          <li className="aristo-menu-item">
            <Link
              href="/aristo"
              className={`aristo-trigger${aristoSubOpen ? " expanded" : ""}`}
              onClick={(e) => {
                if (
                  typeof window !== "undefined" &&
                  window.innerWidth <= 1024 &&
                  !aristoSubOpen
                ) {
                  e.preventDefault();
                  setAristoSubOpen(true);
                  setCalcSubOpen(false);
                } else {
                  closeNav();
                }
              }}
            >
              Aristo <i className="fas fa-chevron-right" style={{ fontSize: "8px" }} />
            </Link>
            <ul className={`aristo-sub-dropdown${aristoSubOpen ? " show" : ""}`}>
              <li>
                <Link href="/wardrobe-collections" onClick={closeNav}>
                  Wardrobe Collections
                </Link>
              </li>
              <li>
                <Link href="/kitchen-collections" onClick={closeNav}>
                  Kitchen Collections
                </Link>
              </li>
              <li>
                <Link href="/room-partitions" onClick={closeNav}>
                  Room Partitions
                </Link>
              </li>
              <li>
                <Link href="/materials-accessories" onClick={closeNav}>
                  Materials &amp; Accessories
                </Link>
              </li>
            </ul>
          </li>
          <li>
            <Link href="/blog" onClick={closeNav}>
              Blog
            </Link>
          </li>
          <li>
            <a href="/contact" className="nav-cta" onClick={openConsultation}>
              Book Consultation
            </a>
          </li>
        </ul>
      </nav>
      <div className="nav-backdrop" id="navBackdrop" onClick={closeNav} />

      <main id="main-content">
        {/* 1. Hero */}
        <section className="guide-hero" id="villa-hero">
          <div className="guide-hero-media">
            <img
              src="/hero/hero-3.webp"
              alt="Luxury villa interior designers in Bangalore — fluted walnut bedroom and glass walk-in wardrobe by Insignia Living"
              width={1344}
              height={756}
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
          </div>
          <div className="guide-hero-scrim" aria-hidden="true" />
          <div className="guide-hero-inner">
            <nav className="guide-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/services">Services</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Luxury Villa Interior Designers in Bangalore</span>
            </nav>
            <p className="guide-hero-eyebrow">
              Insignia Living by FDC &bull; Whitefield Studio, Bengaluru
            </p>
            <h1 className="guide-hero-title">
              Luxury Villa Interior Designers in Bangalore
            </h1>
            <p className="guide-hero-subtitle">
              Bespoke turnkey villa interiors for independent houses and gated
              communities across Bangalore—uniting living and dining suites,
              Italian-inspired modular kitchens, walk-in wardrobes, and custom
              furniture under one design studio.
            </p>

            <div className="guide-hero-actions">
              <button
                type="button"
                className="guide-btn-gold"
                onClick={openConsultation}
              >
                Book Villa Consultation <i className="fas fa-arrow-right" />
              </button>
              <Link href="/cost-calculator?type=home" className="guide-btn-outline">
                Estimate Villa Cost
              </Link>
              <a href="#projects" className="guide-btn-outline">
                View Completed Villas
              </a>
            </div>
          </div>
        </section>

        {/* Facts Strip */}
        <section
          className="partner-section"
          style={{ paddingTop: "38px", paddingBottom: "28px" }}
        >
          <div className="partner-facts-grid">
            {VILLA_FACTS.map((fact) => (
              <div key={fact.label} className="partner-fact-card">
                <span className="partner-fact-label">{fact.label}</span>
                <div className="partner-fact-value">{fact.value}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Jump Bar */}
        <div className="guide-jumpbar">
          <div className="guide-jumpbar-inner">
            <a href="#introduction" className="guide-jump-link">
              Overview
            </a>
            <a href="#spaces" className="guide-jump-link">
              Villa Spaces
            </a>
            <a href="#materials" className="guide-jump-link">
              Materials
            </a>
            <a href="#process" className="guide-jump-link">
              Process
            </a>
            <a href="#projects" className="guide-jump-link">
              Completed Villas
            </a>
            <a href="#investment" className="guide-jump-link">
              Budget Guide
            </a>
            <a href="#faqs" className="guide-jump-link">
              FAQs
            </a>
          </div>
        </div>

        {/* 2. Villa-Specific Introduction */}
        <section className="partner-section" id="introduction">
          <div className="partner-container partner-intro-grid">
            <div className="partner-intro-copy">
              <p className="partner-eyebrow">
                Architectural Villa Design &bull; Independent Houses
              </p>
              <h2 className="partner-h2">
                Turnkey Villa Interiors Planned Across Every Level
              </h2>
              <p>
                Unlike single-floor apartments, villas and independent houses in
                Bangalore span two or three levels with formal entertaining spaces,
                private bedroom wings, dry and wet kitchens, and outdoor terraces.
                Insignia Living by FDC plans every floor through one unified palette
                of timber veneers, stone slabs, hardware, and warm lighting so the
                entire residence feels cohesive.
              </p>
              <p>
                From our Whitefield studio at Palm Meadows, our designers and
                site leads manage turnkey villa interiors across Whitefield,
                Sarjapur Road, Hebbal, Koramangala, Electronic City, and North
                Bangalore—integrating partner lines from{" "}
                <Link href="/veracasa">Veracasa</Link>,{" "}
                <Link href="/aristo">Aristo</Link>, and{" "}
                <Link href="/restly">Restly</Link> alongside custom civil and
                millwork execution.
              </p>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "12px",
                  marginTop: "12px",
                }}
              >
                <button
                  type="button"
                  className="partner-cta-primary"
                  onClick={openConsultation}
                >
                  Schedule Whitefield Studio Visit{" "}
                  <i className="fas fa-arrow-right" />
                </button>
                <Link
                  href="/turnkey-interior-designers-bangalore"
                  className="guide-btn-outline"
                  style={{
                    color: "#1f1b18",
                    borderColor: "rgba(31, 27, 24, 0.28)",
                  }}
                >
                  Explore Turnkey Process
                </Link>
              </div>
            </div>
            <div className="partner-intro-media">
              <img
                src="/hero/hero-1.webp"
                alt="Twin-island luxury villa kitchen and architectural living atrium in Bangalore"
                width={1344}
                height={756}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </section>

        {/* 3–6. Living & Dining, Master Bedroom, Modular Kitchens, Walk-in Wardrobes */}
        <section className="partner-section partner-section-alt" id="spaces">
          <div className="partner-container">
            <p className="partner-eyebrow">Room-by-Room Architecture</p>
            <h2 className="partner-h2">
              Premium Villa Interiors for Every Space
            </h2>
            <p className="partner-lead">
              Dedicated architectural planning for formal entertaining halls,
              private master suites, show and utility kitchens, and custom dressing
              wings.
            </p>

            <div className="partner-cats-grid">
              {VILLA_SPACES.map((space) => (
                <article key={space.title} className="partner-cat-card">
                  <div className="partner-cat-media">
                    <img
                      src={space.image}
                      alt={space.alt}
                      width={1200}
                      height={900}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="partner-cat-body">
                    <span className="partner-cat-sub">{space.tag}</span>
                    <h3>{space.title}</h3>
                    <p>{space.description}</p>
                    <Link href={space.href} className="partner-cat-link">
                      {space.linkLabel} <i className="fas fa-arrow-right" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Premium Material Selection */}
        <section className="partner-section" id="materials">
          <div className="partner-container">
            <p className="partner-eyebrow">Materials &amp; Craftsmanship</p>
            <h2 className="partner-h2">
              Curated Material Selection for Long-Term Durability
            </h2>
            <p className="partner-lead">
              Explore physical veneer, lacquer, engineered stone, and European
              hardware boards in person at our{" "}
              <Link href="/interior-designers-in-whitefield">
                Whitefield experience centre
              </Link>{" "}
              or browse our{" "}
              <Link href="/materials-accessories">
                materials and accessories catalog
              </Link>
              .
            </p>

            <div className="partner-cats-grid" style={{ marginBottom: "32px" }}>
              {MATERIAL_SWATCHES.map((mat) => (
                <article key={mat.title} className="partner-cat-card">
                  <div className="partner-cat-media">
                    <img
                      src={mat.image}
                      alt={mat.alt}
                      width={mat.w}
                      height={mat.h}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="partner-cat-body">
                    <h3>{mat.title}</h3>
                    <p>{mat.note}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="partner-finishes-grid">
              {MATERIAL_SPECS.map((spec) => (
                <div key={spec.category} className="partner-finish-card">
                  <h3>{spec.category}</h3>
                  <p className="partner-finish-note">{spec.note}</p>
                  <ul>
                    {spec.options.map((opt) => (
                      <li key={opt}>{opt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Villa Design and Execution Process */}
        <section className="partner-section partner-section-dark" id="process">
          <div className="partner-container">
            <p className="partner-eyebrow">Structured Execution</p>
            <h2 className="partner-h2">
              Our Turnkey Villa Design &amp; Execution Process
            </h2>
            <p className="partner-lead">
              Clear milestones from initial villa site measurement and 3D approval
              to factory fabrication and multi-floor handover.
            </p>
            <div className="partner-features-grid villa-process-grid">
              {VILLA_PROCESS.map((step) => (
                <div key={step.num} className="partner-feature-card">
                  <span className="partner-feature-num">{step.num}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Genuine Completed Villa Projects */}
        <section className="partner-section partner-section-alt" id="projects">
          <div className="partner-container">
            <p className="partner-eyebrow">Completed Portfolio</p>
            <h2 className="partner-h2">
              Completed Villa &amp; Luxury Residential Projects in Bangalore
            </h2>
            <p className="partner-lead">
              Explore verified completed homes across Sarjapur Road, Koramangala,
              Rajajinagar, and Nandi Hills in our{" "}
              <Link href="/portfolio">full Bengaluru portfolio</Link>.
            </p>

            <div className="partner-cats-grid">
              {COMPLETED_VILLA_PROJECTS.map((proj) => (
                <article key={proj.title} className="partner-cat-card">
                  <div className="partner-cat-media">
                    <img
                      src={proj.image}
                      alt={proj.alt}
                      width={1200}
                      height={900}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="partner-cat-body">
                    <span className="partner-cat-sub">{proj.location}</span>
                    <h3>{proj.title}</h3>
                    <p>{proj.description}</p>
                    <Link href={proj.href} className="partner-cat-link">
                      {proj.linkLabel} <i className="fas fa-arrow-right" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 10. Verified Cost Information */}
        <section className="partner-section" id="investment">
          <div className="partner-container">
            <p className="partner-eyebrow">Indicative Villa Investment</p>
            <h2 className="partner-h2">
              Transparent Villa Interior Budget Framework
            </h2>
            <p className="partner-lead">
              Consistent with Insignia Living&rsquo;s 4+ BHK / Villa estimator tiers.
              For a detailed room-by-room table, view our{" "}
              <Link href="/luxury-villa-interior-design">
                Luxury Villa Cost &amp; Planning Guide
              </Link>{" "}
              or run numbers in our{" "}
              <a
                href="/cost-calculator?type=home"
                onClick={(e) => openCalculator("home", e)}
              >
                Interactive Cost Calculator
              </a>
              .
            </p>

            <div className="guide-tiers-grid" style={{ marginTop: "32px" }}>
              {VILLA_TIERS.map((tier) => (
                <article
                  key={tier.id}
                  className={`guide-tier-card${
                    tier.id === "signature" ? " is-highlighted" : ""
                  }`}
                >
                  {tier.badge ? (
                    <span className="guide-tier-badge">{tier.badge}</span>
                  ) : null}
                  <h3 className="guide-tier-name">{tier.name}</h3>
                  <div className="guide-tier-price">{tier.priceRange}</div>
                  <div className="guide-tier-rate">{tier.rateNote}</div>
                  <p className="guide-tier-ideal">{tier.idealFor}</p>
                  <ul className="guide-tier-list">
                    {tier.inclusions.map((inc) => (
                      <li key={inc}>
                        <i className="fas fa-check" aria-hidden="true" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="guide-btn-gold"
                    style={{ width: "100%", justifyContent: "center" }}
                    onClick={openConsultation}
                  >
                    Request Itemized BOQ <i className="fas fa-arrow-right" />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 11. Relevant FAQ Section */}
        <section className="partner-section partner-section-alt" id="faqs">
          <div className="partner-container">
            <p className="partner-eyebrow">Frequently Asked Questions</p>
            <h2 className="partner-h2">
              Questions Villa Homeowners Ask Before Starting
            </h2>

            <div
              className="guide-faq-list"
              style={{ marginTop: "28px", maxWidth: "920px" }}
            >
              {faqs.map((faq, idx) => (
                <details
                  key={faq.question}
                  className="guide-faq-item"
                  open={idx === 0}
                >
                  <summary className="guide-faq-trigger">
                    <span>{faq.question}</span>
                    <i className="fas fa-chevron-down" aria-hidden="true" />
                  </summary>
                  <div className="guide-faq-answer">{faq.answer}</div>
                </details>
              ))}
            </div>

            {/* 12. Internal links to Portfolio, Location & Service Pages */}
            <div style={{ marginTop: "56px" }}>
              <p className="partner-eyebrow">Related Services &amp; Guides</p>
              <h2 className="partner-h2" style={{ fontSize: "clamp(24px, 2.5vw, 32px)" }}>
                Explore Collections, Cost Guides &amp; Neighborhood Studios
              </h2>
              <div className="partner-switcher">
                <Link href="/portfolio" className="partner-switch-card">
                  <div>
                    <span className="partner-switch-label">Portfolio</span>
                    <strong>Completed Bangalore Homes</strong>
                    <span className="partner-switch-origin">
                      Browse Nambiar Ellegenza, SNN Clermont &amp; villa photography
                    </span>
                  </div>
                  <i className="fas fa-arrow-right" aria-hidden="true" />
                </Link>
                <Link
                  href="/luxury-villa-interior-design"
                  className="partner-switch-card"
                >
                  <div>
                    <span className="partner-switch-label">Cost Breakdown</span>
                    <strong>Villa Interior Cost &amp; Planning Guide</strong>
                    <span className="partner-switch-origin">
                      Compare room-by-room villa investments from ₹32L to ₹1 Cr+
                    </span>
                  </div>
                  <i className="fas fa-arrow-right" aria-hidden="true" />
                </Link>
                <Link
                  href="/interior-designers-in-whitefield"
                  className="partner-switch-card"
                >
                  <div>
                    <span className="partner-switch-label">Whitefield Studio</span>
                    <strong>Interior Designers in Whitefield</strong>
                    <span className="partner-switch-origin">
                      Visit Palm Meadows experience centre near Varthur &amp; ITPL
                    </span>
                  </div>
                  <i className="fas fa-arrow-right" aria-hidden="true" />
                </Link>
                <Link
                  href="/interior-designers-in-sarjapur-road"
                  className="partner-switch-card"
                >
                  <div>
                    <span className="partner-switch-label">South-East Corridor</span>
                    <strong>Interior Designers on Sarjapur Road</strong>
                    <span className="partner-switch-origin">
                      Gated villa &amp; independent house execution across Sarjapur
                    </span>
                  </div>
                  <i className="fas fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 13. Clear Consultation CTA */}
        <section className="partner-section">
          <div className="partner-container">
            <div className="partner-cta-band">
              <h2>Plan Your Bangalore Villa Interiors With Confidence</h2>
              <p>
                Meet our senior architectural design team at Palm Meadows,
                Whitefield—or share your villa floor plan for a tailored BOQ and
                material walkthrough.
              </p>
              <div className="partner-cta-actions">
                <button
                  type="button"
                  className="partner-cta-primary"
                  onClick={openConsultation}
                >
                  Book Villa Consultation <i className="fas fa-arrow-right" />
                </button>
                <Link href="/cost-calculator?type=home" className="partner-cta-secondary">
                  <i className="fas fa-calculator" aria-hidden="true" /> Villa Cost Calculator
                </Link>
                <Link href="/contact" className="partner-cta-secondary">
                  <i className="fas fa-map-marker-alt" aria-hidden="true" /> Visit Whitefield Studio
                </Link>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="partner-cta-secondary"
                  data-track-location="luxury_villa_cta"
                >
                  <i className="fab fa-whatsapp" /> WhatsApp Studio
                </a>
                <a
                  href={`tel:${PRIMARY_PHONE_TEL}`}
                  className="partner-cta-secondary"
                  data-track-location="luxury_villa_cta"
                >
                  <i className="fas fa-phone-alt" /> {PRIMARY_PHONE_DISPLAY}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer cleanly outside </main> */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-logo">
            <img
              src="/images/blacklogo.webp"
              alt="INSIGNIA"
              className="logo-light"
              width={150}
              height={40}
              loading="lazy"
            />
            <img
              src="/images/whitelogo.webp"
              alt="INSIGNIA"
              className="logo-dark"
              width={150}
              height={40}
              loading="lazy"
            />
          </div>
          <div className="footer-grid">
            <div className="footer-col">
              <h2 className="footer-col-title">Services</h2>
              <Link href="/">Home</Link>
              <Link href="/about">About</Link>
              <Link href="/services">Services</Link>
              <Link href="/portfolio">Portfolio</Link>
              <Link href="/blog">Blog</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/privacy-policy">Privacy</Link>
              <Link href="/terms-of-service">Terms</Link>
            </div>
            <div className="footer-col">
              <h2 className="footer-col-title">Collections</h2>
              <Link href="/veracasa">Veracasa</Link>
              <Link href="/restly">Restly</Link>
              <Link href="/aristo">Aristo</Link>
              <Link href="/kitchen-collections">Kitchen Collections</Link>
              <Link href="/wardrobe-collections">Wardrobe Collections</Link>
            </div>
            <div className="footer-col">
              <h2 className="footer-col-title">Bangalore Locations</h2>
              <Link href="/luxury-interiors-bangalore">Luxury Interiors</Link>
              <Link href="/interior-designers-in-whitefield">Whitefield</Link>
              <Link href="/interior-designers-in-sarjapur-road">Sarjapur Road</Link>
              <Link href="/interior-designers-in-electronic-city">Electronic City</Link>
              <Link href="/interior-designers-in-north-bangalore">North Bangalore</Link>
              <Link href="/interior-designers-in-banashankari">Banashankari</Link>
            </div>
            <div className="footer-col">
              <h2 className="footer-col-title">Cost &amp; Design Guides</h2>
              <Link href="/2bhk-interior-design-cost">2BHK Interior Cost</Link>
              <Link href="/3bhk-interior-design-cost">3BHK Interior Cost</Link>
              <Link href="/modular-kitchen-design-and-pricing">Kitchen Pricing</Link>
              <Link href="/luxury-villa-interior-design">Luxury Villa Design</Link>
              <Link href="/wardrobes-bangalore">Wardrobes</Link>
            </div>
          </div>
          <div className="footer-copy">
            &copy; 2026 Insignia Living. All rights reserved.
          </div>
        </div>
      </footer>

      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Chat with Insignia Living on WhatsApp"
        data-track-location="luxury_villa_floating"
      >
        <i className="fab fa-whatsapp" />
      </a>
    </div>
  );
}
