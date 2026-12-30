"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { GUIDES_CATALOG, type GuidePageData } from "@/data/guidesCatalog";
import { buildWhatsAppUrl } from "@/lib/leadConfig";
import "./guides.css";

interface GuidePageClientProps {
  guide: GuidePageData;
}

function getProjectLinks(title: string, location: string): {
  portfolioHref: string;
  portfolioLabel: string;
  locationHref?: string;
  locationLabel?: string;
} {
  const t = title.toLowerCase();
  const loc = location.toLowerCase();

  let portfolioHref = "/portfolio";
  let portfolioLabel = "Explore Full Portfolio";

  if (t.includes("snn clermont")) {
    portfolioHref = "/portfolio#project-snn-clermont";
    portfolioLabel = "View SNN Clermont Gallery";
  } else if (t.includes("mahesh")) {
    portfolioHref = "/portfolio#project-bengaluru";
    portfolioLabel = "View Banashankari Gallery";
  } else if (t.includes("dnr casablanca")) {
    portfolioHref = "/portfolio#project-dnr";
    portfolioLabel = "View DNR Casablanca Gallery";
  } else if (t.includes("mr. john")) {
    portfolioHref = "/portfolio#project-whitefield";
    portfolioLabel = "View Jayanagar Residence";
  } else if (t.includes("pashmina")) {
    portfolioHref = "/portfolio#project-pashmina";
    portfolioLabel = "View Pashmina Waterfront";
  } else if (t.includes("lake riviera")) {
    portfolioHref = "/portfolio#project-embassy-ltd";
    portfolioLabel = "View Lake Riviera Gallery";
  }

  let locationHref: string | undefined;
  let locationLabel: string | undefined;
  if (loc.includes("whitefield") || loc.includes("battarahalli") || loc.includes("varthur")) {
    locationHref = "/interior-designers-in-whitefield";
    locationLabel = "Whitefield Guide";
  } else if (loc.includes("sarjapur") || loc.includes("dommasandra")) {
    locationHref = "/interior-designers-in-sarjapur-road";
    locationLabel = "Sarjapur Road Guide";
  } else if (loc.includes("electronic city") || loc.includes("neeladri")) {
    locationHref = "/interior-designers-in-electronic-city";
    locationLabel = "Electronic City Guide";
  } else if (loc.includes("hebbal") || loc.includes("north bengaluru") || loc.includes("nandi")) {
    locationHref = "/interior-designers-in-north-bangalore";
    locationLabel = "North Bangalore Guide";
  } else if (loc.includes("banashankari") || loc.includes("jayanagar")) {
    locationHref = "/interior-designers-in-banashankari";
    locationLabel = "Banashankari Guide";
  }

  return { portfolioHref, portfolioLabel, locationHref, locationLabel };
}

export default function GuidePageClient({ guide }: GuidePageClientProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [calcSubOpen, setCalcSubOpen] = useState(false);
  const [aristoSubOpen, setAristoSubOpen] = useState(false);
  const [activeTier, setActiveTier] = useState<"essential" | "signature" | "italian">("signature");
  const [lightboxImg, setLightboxImg] = useState<{ src: string; caption: string } | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [guide.slug]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        setCalcSubOpen(false);
        setAristoSubOpen(false);
        setLightboxImg(null);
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
    e?: React.MouseEvent,
    bhk?: string
  ) => {
    if (e) e.preventDefault();
    closeNav();
    window.dispatchEvent(
      new CustomEvent("open-cost-calculator", { detail: { type, ...(bhk ? { bhk } : {}) } })
    );
  };

  return (
    <div className="guide-shell">
      <div className="noise-overlay" aria-hidden="true" />

      {/* Primary Site Navigation */}
      <nav className={`nav${scrolled ? " scrolled" : ""}`} id="mainNav">
        <Link href="/" className="nav-logo" aria-label="Insignia Living home" onClick={closeNav}>
          <img
            src="/images/blacklogo.webp"
            alt="INSIGNIA"
            className="logo-light"
            width={150}
            height={40}
            loading="eager"
          />
          <img
            src="/images/whitelogo.webp"
            alt="INSIGNIA"
            className="logo-dark"
            width={150}
            height={40}
            loading="eager"
          />
        </Link>

        <button
          type="button"
          className="nav-toggle"
          id="navToggle"
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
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
                if (window.innerWidth <= 1024 && !calcSubOpen) {
                  e.preventDefault();
                  setAristoSubOpen(false);
                  setCalcSubOpen(true);
                } else {
                  openCalculator("home", e);
                }
              }}
            >
              Cost Calculators <i className="fas fa-chevron-down" style={{ fontSize: 8 }} />
            </a>
            <ul className={`calc-sub-dropdown${calcSubOpen ? " show" : ""}`}>
              <li>
                <a href="/cost-calculator?type=home" onClick={(e) => openCalculator("home", e)}>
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
            <Link href="/services" onClick={closeNav}>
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
            <a
              href="/aristo"
              className={`aristo-trigger${aristoSubOpen ? " expanded" : ""}`}
              onClick={(e) => {
                if (window.innerWidth <= 1024 && !aristoSubOpen) {
                  e.preventDefault();
                  setCalcSubOpen(false);
                  setAristoSubOpen(true);
                } else {
                  closeNav();
                }
              }}
            >
              Aristo <i className="fas fa-chevron-right" style={{ fontSize: 8 }} />
            </a>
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
      {mobileMenuOpen ? (
        <div
          className="nav-backdrop"
          id="navBackdrop"
          style={{ display: "block" }}
          onClick={closeNav}
        />
      ) : null}

      <main id="main-content">
        {/* Architectural Hero */}
        <section className="guide-hero">
          <div className="guide-hero-media">
            <img src={guide.heroImage} alt={guide.heroTitle} loading="eager" decoding="sync" fetchPriority="high" />
          </div>
          <div className="guide-hero-scrim" aria-hidden="true" />
          <div className="guide-hero-inner">
            <nav className="guide-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{guide.navTitle}</span>
            </nav>
            <p className="guide-hero-eyebrow">{guide.heroEyebrow}</p>
            <h1 className="guide-hero-title">{guide.heroTitle}</h1>
            <p className="guide-hero-subtitle">{guide.heroSubtitle}</p>

            <div className="guide-hero-actions">
              <button type="button" className="guide-btn-gold" onClick={openConsultation}>
                {guide.heroCtaLabel ?? "Book Free Design Consultation"}{" "}
                <i className="fas fa-arrow-right" />
              </button>
              {guide.whatsappCtaLabel ? (
                <a
                  href={buildWhatsAppUrl(guide.whatsappCtaMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="guide-btn-whatsapp"
                  data-track-location="guide_hero_whatsapp"
                >
                  <i className="fab fa-whatsapp" aria-hidden="true" />
                  <span>{guide.whatsappCtaLabel}</span>
                </a>
              ) : null}
              <button
                type="button"
                className="guide-btn-outline"
                onClick={() => openCalculator(guide.calculatorType, undefined, guide.defaultBhk)}
              >
                {guide.defaultBhk ? `Calculate ${guide.defaultBhk} Budget` : "Calculate Your Budget"}{" "}
                <i className="fas fa-calculator" />
              </button>
            </div>

            <div className="guide-hero-stats">
              {guide.quickStats.map((st) => (
                <div className="guide-stat-box" key={st.label}>
                  <div className="guide-stat-val">{st.value}</div>
                  <div className="guide-stat-lbl">{st.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quick Section Jump Bar */}
        <div className="guide-jumpbar">
          <div className="guide-jumpbar-inner">
            <a href="#overview" className="guide-jump-link">
              Overview
            </a>
            {guide.scopeClarification ? (
              <a href="#scope-clarity" className="guide-jump-link">
                Service Scope
              </a>
            ) : null}
            {guide.studioSection ? (
              <a href="#studio-visit" className="guide-jump-link">
                Experience Studio
              </a>
            ) : null}
            {guide.consultationSection ? (
              <a href="#site-consultation" className="guide-jump-link">
                On-Site Consult
              </a>
            ) : null}
            <a href="#projects" className="guide-jump-link">
              Project Examples
            </a>
            <a href="#pricing" className="guide-jump-link">
              Pricing &amp; Breakdown
            </a>
            {guide.materialComparisonSection ? (
              <a href="#materials-comparison" className="guide-jump-link">
                Materials &amp; Tips
              </a>
            ) : null}
            <a href="#client-reviews" className="guide-jump-link">
              Customer Experiences
            </a>
            <a href="#faqs" className="guide-jump-link">
              FAQs
            </a>
          </div>
        </div>

        {/* Intro & Architectural Highlights */}
        <section className="guide-section" id="overview">
          <div className="guide-container">
            <div className="guide-intro-grid">
              <div className="guide-intro-copy">
                <p className="guide-kicker">{guide.introLabel}</p>
                <h2 className="guide-heading">{guide.introTitle}</h2>
                {guide.directAnswerBox ? (
                  <div className="guide-answer-box" role="region" aria-label={guide.directAnswerBox.label}>
                    <div className="guide-answer-label">{guide.directAnswerBox.label}</div>
                    <h3 className="guide-answer-q">{guide.directAnswerBox.question}</h3>
                    <p>{guide.directAnswerBox.summary}</p>
                    <p className="guide-answer-note">{guide.directAnswerBox.calculatorSummary}</p>
                  </div>
                ) : null}
                {guide.introParagraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              <div className="guide-highlights-grid">
                {guide.highlights.map((item) => (
                  <article className="guide-highlight-card" key={item.title}>
                    <i className={`fas ${item.icon} guide-highlight-icon`} aria-hidden="true" />
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {guide.scopeClarification ? (
          <section className="guide-scope-section" id="scope-clarity">
            <div className="guide-container">
              <p className="guide-kicker">{guide.scopeClarification.label}</p>
              <h2 className="guide-heading">{guide.scopeClarification.title}</h2>
              <p className="guide-lead">{guide.scopeClarification.subtitle}</p>

              <div className="guide-scope-grid">
                <article className="guide-scope-card is-included">
                  <div className="guide-scope-badge is-in">
                    {guide.scopeClarification.inBadge ?? "Included Interior Scope"}
                  </div>
                  <h3>{guide.scopeClarification.inScopeTitle}</h3>
                  <ul className="guide-scope-list">
                    {guide.scopeClarification.inScopeItems.map((item) => (
                      <li key={item}>
                        <i className="fas fa-check-circle" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>

                <article className="guide-scope-card is-excluded">
                  <div className="guide-scope-badge is-out">
                    {guide.scopeClarification.outBadge ?? "Outside Our Scope"}
                  </div>
                  <h3>{guide.scopeClarification.outOfScopeTitle}</h3>
                  <ul className="guide-scope-list">
                    {guide.scopeClarification.outOfScopeItems.map((item) => (
                      <li key={item}>
                        <i className="fas fa-minus-circle" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            </div>
          </section>
        ) : null}

        {guide.consultationSection ? (
          <section className="guide-studio-section" id="site-consultation">
            <div className="guide-container">
              <div className="guide-studio-layout">
                <div className="guide-studio-info">
                  <p className="guide-kicker">{guide.consultationSection.label}</p>
                  <h2 className="guide-heading">{guide.consultationSection.title}</h2>
                  <p className="guide-lead">{guide.consultationSection.subtitle}</p>

                  <div className="guide-studio-details-card">
                    <h3>{guide.consultationSection.processTitle}</h3>
                    <ul className="guide-studio-checklist">
                      {guide.consultationSection.processSteps.map((step) => (
                        <li key={step}>
                          <i className="fas fa-check" aria-hidden="true" />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="guide-studio-cta-row">
                      <button type="button" className="guide-btn-gold" onClick={openConsultation}>
                        {guide.consultationSection.bookCtaLabel} <i className="fas fa-arrow-right" />
                      </button>
                      <a
                        href={buildWhatsAppUrl(guide.whatsappCtaMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="guide-btn-whatsapp-dark"
                        data-track-location="guide_consult_whatsapp"
                      >
                        <i className="fab fa-whatsapp" aria-hidden="true" />
                        <span>{guide.whatsappCtaLabel ?? "WhatsApp Consultation"}</span>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="guide-consult-right">
                  <div className="guide-studio-details-card" style={{ marginTop: 0 }}>
                    <h3>{guide.consultationSection.coverageHeading}</h3>
                    <div className="guide-coverage-pills">
                      {guide.consultationSection.coverageAreas.map((area) => (
                        <span className="guide-coverage-chip" key={area}>
                          {area}
                        </span>
                      ))}
                    </div>

                    <div className="guide-consult-divider" />

                    <h3>{guide.consultationSection.studioAccessTitle}</h3>
                    <p className="guide-studio-address">{guide.consultationSection.studioAccessNote}</p>
                    <p className="guide-studio-meta">
                      <strong>Direct Phone:</strong>{" "}
                      <a href="tel:+919900091907">+91 9900091907</a> /{" "}
                      <a href="tel:+919900091908">+91 9900091908</a>
                      <br />
                      <strong>Email:</strong>{" "}
                      <a href="mailto:Hello@insignialiving.in">Hello@insignialiving.in</a> · Mon–Sat
                      10:00 AM – 7:00 PM IST
                    </p>
                    <div className="guide-studio-cta-row" style={{ marginTop: 14 }}>
                      <a
                        href="https://www.google.com/maps/dir/?api=1&destination=12.9569,77.7454"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="guide-btn-dark-outline"
                      >
                        <i className="fas fa-directions" aria-hidden="true" />
                        <span>Whitefield Showroom Directions</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        ) : null}

        {guide.studioSection ? (
          <section className="guide-studio-section" id="studio-visit">
            <div className="guide-container">
              <div className="guide-studio-layout">
                <div className="guide-studio-info">
                  <p className="guide-kicker">{guide.studioSection.label}</p>
                  <h2 className="guide-heading">{guide.studioSection.title}</h2>
                  <p className="guide-lead">{guide.studioSection.subtitle}</p>

                  <div className="guide-studio-details-card">
                    <h3>{guide.studioSection.studioName}</h3>
                    <p className="guide-studio-address">
                      <strong>Address:</strong> {guide.studioSection.address}
                    </p>
                    <p className="guide-studio-meta">
                      <strong>Landmark:</strong> {guide.studioSection.landmark}
                    </p>
                    <p className="guide-studio-meta">
                      <strong>Hours:</strong> {guide.studioSection.hours}
                    </p>
                    <p className="guide-studio-meta">
                      <strong>Direct Phone:</strong>{" "}
                      <a href="tel:+919900091907">+91 9900091907</a> /{" "}
                      <a href="tel:+919900091908">+91 9900091908</a> ·{" "}
                      <a href="mailto:Hello@insignialiving.in">Hello@insignialiving.in</a>
                    </p>

                    <ul className="guide-studio-checklist">
                      {guide.studioSection.experienceHighlights.map((item) => (
                        <li key={item}>
                          <i className="fas fa-check" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="guide-studio-cta-row">
                      <button type="button" className="guide-btn-gold" onClick={openConsultation}>
                        Book a Studio Visit <i className="fas fa-arrow-right" />
                      </button>
                      <a
                        href={buildWhatsAppUrl(guide.whatsappCtaMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="guide-btn-whatsapp-dark"
                        data-track-location="guide_studio_whatsapp"
                      >
                        <i className="fab fa-whatsapp" aria-hidden="true" />
                        <span>WhatsApp Consultation</span>
                      </a>
                      <a
                        href={guide.studioSection.mapDirectionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="guide-btn-dark-outline"
                      >
                        <i className="fas fa-directions" aria-hidden="true" />
                        <span>Get Google Maps Directions</span>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="guide-studio-map-card">
                  <div className="guide-studio-map-frame">
                    <iframe
                      title={guide.studioSection.studioName}
                      src={guide.studioSection.mapEmbedUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                    />
                  </div>
                  <div className="guide-studio-map-footer">
                    <span>Palm Meadows, Ramagondanahalli, Whitefield (12.9569, 77.7454)</span>
                    <a
                      href={guide.studioSection.mapDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open Directions <i className="fas fa-external-link-alt" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        ) : null}

        {/* Original Project Case Studies */}
        <section className="guide-section-alt" id="projects">
          <div className="guide-container">
            <p className="guide-kicker">{guide.projectsLabel}</p>
            <h2 className="guide-heading">{guide.projectsTitle}</h2>
            <p className="guide-lead">{guide.projectsSubtitle}</p>

            <div className="guide-projects-grid">
              {guide.projects.map((proj) => (
                <article className="guide-project-card" key={proj.title}>
                  <div
                    className="guide-project-img-wrap"
                    onClick={() =>
                      setLightboxImg({
                        src: proj.image,
                        caption: `${proj.title} — ${proj.location} (${proj.budget})`,
                      })
                    }
                    role="button"
                    tabIndex={0}
                    aria-label={`Preview ${proj.title} photo`}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setLightboxImg({
                          src: proj.image,
                          caption: `${proj.title} — ${proj.location} (${proj.budget})`,
                        });
                      }
                    }}
                  >
                    <img src={proj.image} alt={proj.title} loading="lazy" />
                    <div className="guide-project-badges">
                      <span className="guide-pill-dark">{proj.budget}</span>
                      <span className="guide-pill-dark">{proj.timeline}</span>
                    </div>
                  </div>
                  <div className="guide-project-body">
                    <div className="guide-project-loc">{proj.location}</div>
                    <h3 className="guide-project-title">{proj.title}</h3>
                    <div className="guide-project-scope">{proj.scope}</div>
                    <p className="guide-project-summary">{proj.summary}</p>
                    <div className="guide-materials-list">
                      {proj.materials.map((m) => (
                        <span className="guide-material-chip" key={m}>
                          {m}
                        </span>
                      ))}
                    </div>
                    {(() => {
                      const links = getProjectLinks(proj.title, proj.location);
                      const showLoc =
                        guide.category === "pricing" &&
                        links.locationHref &&
                        links.locationHref !== `/${guide.slug}`;
                      return (
                        <div className="guide-project-links">
                          <Link href={links.portfolioHref} className="guide-project-link">
                            {links.portfolioLabel} <span aria-hidden="true">&rarr;</span>
                          </Link>
                          {showLoc && links.locationHref ? (
                            <Link href={links.locationHref} className="guide-project-link">
                              {links.locationLabel} <span aria-hidden="true">&rarr;</span>
                            </Link>
                          ) : null}
                        </div>
                      );
                    })()}
                  </div>
                </article>
              ))}
            </div>

            {guide.serviceLinksSection ? (
              <div className="guide-services-block" id="services-capabilities">
                <div className="guide-services-head">
                  <div>
                    <p className="guide-kicker">{guide.serviceLinksSection.label}</p>
                    <h3 className="guide-heading" style={{ fontSize: "clamp(24px, 2.8vw, 32px)" }}>
                      {guide.serviceLinksSection.title}
                    </h3>
                    <p className="guide-lead" style={{ fontSize: 15 }}>
                      {guide.serviceLinksSection.subtitle}
                    </p>
                  </div>
                  <Link href="/portfolio" className="guide-btn-dark-outline">
                    View Completed Portfolio <i className="fas fa-arrow-right" />
                  </Link>
                </div>

                <div className="guide-services-grid">
                  {guide.serviceLinksSection.links.map((item) => (
                    <Link href={item.href} className="guide-service-link-card" key={item.href}>
                      <div>
                        <span className="guide-related-cat">{item.category}</span>
                        <h4 className="guide-service-card-title">{item.title}</h4>
                        <p className="guide-service-card-desc">{item.description}</p>
                      </div>
                      <span className="guide-related-arrow">
                        Explore <i className="fas fa-arrow-right" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </section>

        {/* Interactive Pricing Packages & Itemized Breakdown Table */}
        <section className="guide-section" id="pricing">
          <div className="guide-container">
            <p className="guide-kicker">{guide.pricingLabel}</p>
            <h2 className="guide-heading">{guide.pricingTitle}</h2>
            <p className="guide-lead">{guide.pricingSubtitle}</p>

            <div className="guide-tier-selector" role="tablist" aria-label="Compare finish tiers">
              {guide.pricingTiers.map((tier) => (
                <button
                  key={tier.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTier === tier.id}
                  className={`guide-tier-tab${activeTier === tier.id ? " active" : ""}`}
                  onClick={() => setActiveTier(tier.id)}
                >
                  {tier.name}
                </button>
              ))}
            </div>

            <div className="guide-tiers-grid">
              {guide.pricingTiers.map((tier) => {
                const isSelected = activeTier === tier.id;
                return (
                  <article
                    key={tier.id}
                    className={`guide-tier-card${isSelected ? " is-highlighted" : ""}`}
                  >
                    {tier.badge ? <span className="guide-tier-badge">{tier.badge}</span> : null}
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
                      onClick={() => openConsultation()}
                    >
                      Request {tier.name} BOQ <i className="fas fa-arrow-right" />
                    </button>
                  </article>
                );
              })}
            </div>

            {guide.pricingGuideLinks && guide.pricingGuideLinks.length > 0 ? (
              <div className="guide-pricing-links">
                <span>Compare dedicated pricing &amp; service guides:</span>
                {guide.pricingGuideLinks.map((lnk) => (
                  <Link href={lnk.href} className="guide-pricing-pill" key={lnk.href}>
                    {lnk.label} <i className="fas fa-arrow-right" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            ) : null}

            <div className="guide-breakdown-card">
              <h3 className="guide-heading" style={{ fontSize: "clamp(22px, 2.5vw, 30px)" }}>
                {guide.breakdownTitle}
              </h3>
              <p className="guide-lead" style={{ fontSize: 14.5 }}>
                {guide.breakdownSubtitle}
              </p>

              <div className="guide-table-wrap">
                <table className="guide-cost-table">
                  <caption className="guide-table-caption">
                    {guide.breakdownCaption ??
                      `${guide.navTitle}: ${guide.breakdownTitle} — ${guide.breakdownSubtitle}`}
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">Interior Scope / Room</th>
                      <th scope="col" className={activeTier === "essential" ? "col-active" : ""}>
                        Essential
                      </th>
                      <th scope="col" className={activeTier === "signature" ? "col-active" : ""}>
                        Signature Luxury
                      </th>
                      <th scope="col" className={activeTier === "italian" ? "col-active" : ""}>
                        Bespoke Italian
                      </th>
                      <th scope="col">Engineering &amp; Scope Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {guide.costBreakdown.map((row) => (
                      <tr key={row.zone}>
                        <th scope="row">{row.zone}</th>
                        <td className={activeTier === "essential" ? "col-active" : ""}>
                          {row.essential}
                        </td>
                        <td className={activeTier === "signature" ? "col-active" : ""}>
                          {row.signature}
                        </td>
                        <td className={activeTier === "italian" ? "col-active" : ""}>
                          {row.italian}
                        </td>
                        <td>{row.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                  {guide.breakdownTotals ? (
                    <tfoot>
                      <tr>
                        <th scope="row">{guide.breakdownTotals.zone}</th>
                        <td className={activeTier === "essential" ? "col-active" : ""}>
                          {guide.breakdownTotals.essential}
                        </td>
                        <td className={activeTier === "signature" ? "col-active" : ""}>
                          {guide.breakdownTotals.signature}
                        </td>
                        <td className={activeTier === "italian" ? "col-active" : ""}>
                          {guide.breakdownTotals.italian}
                        </td>
                        <td>{guide.breakdownTotals.notes}</td>
                      </tr>
                    </tfoot>
                  ) : null}
                </table>
              </div>

              <div className="guide-calc-banner">
                {guide.calculatorIntegration ? (
                  <>
                    <div style={{ width: "100%" }}>
                      <h4>{guide.calculatorIntegration.heading}</h4>
                      <p>{guide.calculatorIntegration.description}</p>
                      <div className="guide-calc-matrix">
                        {guide.calculatorIntegration.metrics.map((m) => (
                          <div className="guide-calc-metric" key={m.label}>
                            <div className="guide-calc-metric-title">{m.label}</div>
                            <div className="guide-calc-metric-row">
                              <span>Essential</span>
                              <strong>{m.essential}</strong>
                            </div>
                            <div className="guide-calc-metric-row">
                              <span>Signature</span>
                              <strong>{m.signature}</strong>
                            </div>
                            <div className="guide-calc-metric-row">
                              <span>Bespoke Italian</span>
                              <strong>{m.italian}</strong>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="guide-calc-actions-row">
                      <button
                        type="button"
                        className="guide-btn-gold"
                        onClick={() => openCalculator(guide.calculatorType, undefined, guide.defaultBhk)}
                      >
                        {guide.calculatorIntegration.ctaLabel} <i className="fas fa-arrow-right" />
                      </button>
                      <Link
                        href={guide.calculatorIntegration.standaloneHref}
                        className="guide-btn-outline"
                      >
                        {guide.calculatorIntegration.standaloneLabel}{" "}
                        <i className="fas fa-external-link-alt" aria-hidden="true" />
                      </Link>
                      {guide.whatsappCtaLabel ? (
                        <a
                          href={buildWhatsAppUrl(guide.whatsappCtaMessage)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="guide-btn-whatsapp"
                          data-track-location="guide_calc_whatsapp"
                        >
                          <i className="fab fa-whatsapp" aria-hidden="true" />
                          <span>{guide.whatsappCtaLabel}</span>
                        </a>
                      ) : null}
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <h4>Want an Instant Floorplan Estimate?</h4>
                      <p>
                        Pick your BHK layout, area in Bangalore, and preferred material tier inside our
                        live Cost Calculator.
                      </p>
                    </div>
                    <button
                      type="button"
                      className="guide-btn-gold"
                      onClick={() => openCalculator(guide.calculatorType, undefined, guide.defaultBhk)}
                    >
                      Open Interactive Cost Calculator <i className="fas fa-arrow-right" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        {guide.materialComparisonSection || guide.pricingFactorsSection || guide.budgetTipsSection ? (
          <section className="guide-section-alt" id="materials-comparison">
            <div className="guide-container">
              {guide.materialComparisonSection ? (
                <div>
                  <p className="guide-kicker">{guide.materialComparisonSection.label}</p>
                  <h2 className="guide-heading">{guide.materialComparisonSection.title}</h2>
                  <p className="guide-lead">{guide.materialComparisonSection.subtitle}</p>

                  <div className="guide-breakdown-card" style={{ marginTop: 28 }}>
                    <div className="guide-table-wrap" style={{ marginTop: 0 }}>
                      <table className="guide-cost-table">
                        <caption className="guide-table-caption">
                          {guide.materialComparisonSection.caption}
                        </caption>
                        <thead>
                          <tr>
                            <th scope="col">Specification Element</th>
                            <th scope="col">Essential Package</th>
                            <th scope="col">Signature Luxury</th>
                            <th scope="col">Bespoke Italian</th>
                            <th scope="col">Budget &amp; Durability Impact</th>
                          </tr>
                        </thead>
                        <tbody>
                          {guide.materialComparisonSection.rows.map((row) => (
                            <tr key={row.element}>
                              <th scope="row">{row.element}</th>
                              <td>{row.essential}</td>
                              <td>{row.signature}</td>
                              <td>{row.italian}</td>
                              <td>{row.notes}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              ) : null}

              {guide.pricingFactorsSection ? (
                <div style={{ marginTop: guide.materialComparisonSection ? 56 : 0 }} id="pricing-factors">
                  <p className="guide-kicker">{guide.pricingFactorsSection.label}</p>
                  <h2 className="guide-heading">{guide.pricingFactorsSection.title}</h2>
                  <p className="guide-lead">{guide.pricingFactorsSection.subtitle}</p>

                  <div className="guide-factors-grid">
                    {guide.pricingFactorsSection.factors.map((fac) => (
                      <article className="guide-factor-card" key={fac.title}>
                        <span className="guide-factor-impact">{fac.impact}</span>
                        <h3>{fac.title}</h3>
                        <p>{fac.description}</p>
                      </article>
                    ))}
                  </div>
                </div>
              ) : null}

              {guide.budgetTipsSection ? (
                <div style={{ marginTop: 56 }} id="budget-planning">
                  <p className="guide-kicker">{guide.budgetTipsSection.label}</p>
                  <h2 className="guide-heading">{guide.budgetTipsSection.title}</h2>
                  <p className="guide-lead">{guide.budgetTipsSection.subtitle}</p>

                  <div className="guide-tips-grid">
                    {guide.budgetTipsSection.tips.map((tip) => (
                      <article className="guide-tip-card" key={tip.title}>
                        <span className="guide-tip-num">{tip.num}</span>
                        <div>
                          <h3>{tip.title}</h3>
                          <p>{tip.description}</p>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </section>
        ) : null}

        {/* Genuine Customer Experiences */}
        <section className="guide-reviews-band" id="client-reviews">
          <div className="guide-container">
            <p className="guide-kicker">{guide.reviewsLabel}</p>
            <h2 className="guide-heading">{guide.reviewsTitle}</h2>
            <p className="guide-lead">{guide.reviewsSubtitle}</p>

            <div className="guide-reviews-grid">
              {guide.reviews.map((rev) => (
                <article className="guide-review-card" key={rev.author}>
                  <div className="guide-review-photo">
                    <img
                      src={rev.photo}
                      alt={`${rev.tag} executed for ${rev.author}`}
                      loading="lazy"
                    />
                    <span className="guide-review-tag">{rev.tag}</span>
                  </div>
                  <div className="guide-review-body">
                    <div className="guide-review-stars" role="img" aria-label="5 out of 5 stars">
                      <i className="fas fa-star" />
                      <i className="fas fa-star" />
                      <i className="fas fa-star" />
                      <i className="fas fa-star" />
                      <i className="fas fa-star" />
                    </div>
                    <p className="guide-review-quote">&ldquo;{rev.quote}&rdquo;</p>
                    <div className="guide-review-author">{rev.author}</div>
                    <div className="guide-review-note">{rev.projectNote}</div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Frequently Asked Questions & Cross-Linked Guides */}
        <section className="guide-section-alt" id="faqs">
          <div className="guide-container">
            <p className="guide-kicker">Common Questions</p>
            <h2 className="guide-heading">Practical Answers Before You Start</h2>

            <div className="guide-faq-list">
              {guide.faqs.map((faq, idx) => (
                <details className="guide-faq-item" open={idx === 0} key={faq.question}>
                  <summary className="guide-faq-trigger">
                    <span>{faq.question}</span>
                    <i className="fas fa-chevron-down" aria-hidden="true" />
                  </summary>
                  <div className="guide-faq-answer">{faq.answer}</div>
                </details>
              ))}
            </div>

            <div className="guide-studio-bar">
              <div className="guide-studio-item">
                <strong>{guide.studioBarTitle ?? "Whitefield Experience Studio"}</strong>
                <p>
                  Sy.no:207, 2nd floor, above ICICI bank, Palm Meadows, Ramagondanahalli,
                  Whitefield, Bengaluru, Karnataka 560066
                </p>
              </div>
              <div className="guide-studio-item">
                <strong>Direct Consultations</strong>
                <p>
                  <a href="tel:+919900091907">+91 9900091907</a> /{" "}
                  <a href="tel:+919900091908">+91 9900091908</a>
                  <br />
                  <a href="mailto:Hello@insignialiving.in">Hello@insignialiving.in</a>
                </p>
              </div>
              <div className="guide-studio-item">
                <strong>Collections &amp; Hours</strong>
                <p>
                  Mon–Sat: 10:00 AM – 7:00 PM IST
                  <br />
                  <Link href="/veracasa">Veracasa Kitchens</Link> ·{" "}
                  <Link href="/aristo">Aristo Wardrobes</Link> ·{" "}
                  <Link href="/restly">Restly</Link>
                </p>
              </div>
            </div>

            <div style={{ marginTop: 64 }}>
              <p className="guide-kicker">Explore More Bangalore Guides</p>
              <h3 className="guide-heading" style={{ fontSize: "clamp(24px, 2.8vw, 32px)" }}>
                Compare Nearby Locations &amp; Cost Benchmarks
              </h3>
              <div className="guide-related-grid">
                {guide.relatedSlugs.map((relSlug) => {
                  const rel = GUIDES_CATALOG[relSlug];
                  return (
                    <Link href={`/${rel.slug}`} className="guide-related-card" key={rel.slug}>
                      <div>
                        <div className="guide-related-cat">
                          {rel.category === "location" ? "Bangalore Location" : "Pricing Guide"}
                        </div>
                        <div className="guide-related-title">{rel.navTitle}</div>
                      </div>
                      <span className="guide-related-arrow">
                        Read Guide <i className="fas fa-arrow-right" />
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Final Consultation Strip */}
        <section className="final-cta" style={{ background: "#faf7f2" }}>
          <div className="container">
            <p className="section-label center">
              {guide.finalCtaLabel ?? "Whitefield Experience Centre & Site Visits"}
            </p>
            <h2 className="section-title center">
              {guide.finalCtaTitle ?? (
                <>
                  Let&rsquo;s Plan Your Home&rsquo;s
                  <br />
                  Architecture &amp; Budget
                </>
              )}
            </h2>
            <p className="section-subtitle center">
              {guide.finalCtaSubtitle ??
                "Meet our senior designers at Palm Meadows, Whitefield—or book an on-site floorplan measurement anywhere across Bengaluru."}
            </p>
            <div className="btn-group" style={{ justifyContent: "center" }}>
              <button type="button" className="guide-btn-gold" onClick={openConsultation}>
                {guide.heroCtaLabel ?? "Book Consultation"} <i className="fas fa-arrow-right" />
              </button>
              {guide.whatsappCtaLabel ? (
                <a
                  href={buildWhatsAppUrl(guide.whatsappCtaMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="guide-btn-whatsapp-dark"
                  data-track-location="guide_final_whatsapp"
                >
                  <i className="fab fa-whatsapp" aria-hidden="true" />
                  <span>{guide.whatsappCtaLabel}</span>
                </a>
              ) : null}
              <Link href="/portfolio" className="btn-secondary">
                Explore Completed Portfolio <i className="fas fa-arrow-right" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Site Footer */}
      <footer className="footer">
          <div className="footer-content">
            <div className="footer-logo">
              <img
                src="/images/blacklogo.webp"
                alt="INSIGNIA"
                className="logo-light"
                width={3752}
                height={1042}
                loading="lazy"
              />
              <img
                src="/images/whitelogo.webp"
                alt="INSIGNIA"
                className="logo-dark"
                width={1581}
                height={401}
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
            <div className="footer-copy">&copy; 2026 Insignia Living. All rights reserved.</div>
          </div>
        </footer>

        <a
          href="https://wa.me/919900091907?text=Hi%20Insignia%20Living%2C%20I%27d%20like%20to%20discuss%20my%20luxury%20interior%20design%20project."
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-float"
          aria-label="Chat with Insignia Living on WhatsApp"
          data-track-location="floating_button"
        >
          <i className="fab fa-whatsapp" />
        </a>

      {lightboxImg ? (
        <div
          className="guide-lightbox"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxImg(null)}
        >
          <button
            type="button"
            className="guide-lightbox-close"
            aria-label="Close preview"
            onClick={() => setLightboxImg(null)}
          >
            &times;
          </button>
          <div className="guide-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <img src={lightboxImg.src} alt={lightboxImg.caption} />
            <p className="guide-lightbox-caption">{lightboxImg.caption}</p>
          </div>
        </div>
      ) : null}
    </div>
  );
}

