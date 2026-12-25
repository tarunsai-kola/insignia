"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { GUIDES_CATALOG, type GuidePageData } from "@/data/guidesCatalog";
import "./guides.css";

interface GuidePageClientProps {
  guide: GuidePageData;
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

  const openCalculator = (type: "home" | "kitchen" | "wardrobe", e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    closeNav();
    window.dispatchEvent(new CustomEvent("open-cost-calculator", { detail: { type } }));
  };

  return (
    <div className="guide-shell">
      <div className="noise-overlay" aria-hidden="true" />

      {/* Primary Site Navigation */}
      <nav className={`nav${scrolled ? " scrolled" : ""}`} id="mainNav">
        <Link href="/" className="nav-logo" onClick={closeNav}>
          <img
            src="/images/blacklogo.png"
            alt="INSIGNIA"
            className="logo-light"
            width={150}
            height={40}
            loading="eager"
          />
          <img
            src="/images/whitelogo.png"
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

      <main>
        {/* Architectural Hero */}
        <section className="guide-hero">
          <div className="guide-hero-media">
            <img src={guide.heroImage} alt={guide.heroTitle} loading="eager" />
          </div>
          <div className="guide-hero-scrim" aria-hidden="true" />
          <div className="guide-hero-inner">
            <div className="guide-breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <span>{guide.category === "location" ? "Bangalore Locations" : "Cost & Design Guides"}</span>
              <span>/</span>
              <span>{guide.navTitle}</span>
            </div>
            <p className="guide-hero-eyebrow">{guide.heroEyebrow}</p>
            <h1 className="guide-hero-title">{guide.heroTitle}</h1>
            <p className="guide-hero-subtitle">{guide.heroSubtitle}</p>

            <div className="guide-hero-actions">
              <button type="button" className="guide-btn-gold" onClick={openConsultation}>
                Book Free Design Consultation <i className="fas fa-arrow-right" />
              </button>
              <button
                type="button"
                className="guide-btn-outline"
                onClick={() => openCalculator(guide.calculatorType)}
              >
                Calculate Your Budget <i className="fas fa-calculator" />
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
            <a href="#projects" className="guide-jump-link">
              Project Examples
            </a>
            <a href="#pricing" className="guide-jump-link">
              Pricing &amp; Breakdown
            </a>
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
                  </div>
                </article>
              ))}
            </div>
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

            <div className="guide-breakdown-card">
              <h3 className="guide-heading" style={{ fontSize: "clamp(22px, 2.5vw, 30px)" }}>
                {guide.breakdownTitle}
              </h3>
              <p className="guide-lead" style={{ fontSize: 14.5 }}>
                {guide.breakdownSubtitle}
              </p>

              <div className="guide-table-wrap">
                <table className="guide-cost-table">
                  <thead>
                    <tr>
                      <th>Interior Scope / Room</th>
                      <th className={activeTier === "essential" ? "col-active" : ""}>Essential</th>
                      <th className={activeTier === "signature" ? "col-active" : ""}>
                        Signature Luxury
                      </th>
                      <th className={activeTier === "italian" ? "col-active" : ""}>
                        Bespoke Italian
                      </th>
                      <th>Engineering &amp; Scope Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {guide.costBreakdown.map((row) => (
                      <tr key={row.zone}>
                        <td>
                          <strong>{row.zone}</strong>
                        </td>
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
                </table>
              </div>

              <div className="guide-calc-banner">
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
                  onClick={() => openCalculator(guide.calculatorType)}
                >
                  Open Interactive Cost Calculator <i className="fas fa-arrow-right" />
                </button>
              </div>
            </div>
          </div>
        </section>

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
                    <div className="guide-review-stars" aria-label="5 out of 5 stars">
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
                <strong>Visit Our Whitefield Studio</strong>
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
            <p className="section-label center">Whitefield Experience Centre &amp; Site Visits</p>
            <h2 className="section-title center">
              Let&rsquo;s Plan Your Home&rsquo;s
              <br />
              Architecture &amp; Budget
            </h2>
            <p className="section-subtitle center">
              Meet our senior designers at Palm Meadows, Whitefield—or book an on-site floorplan
              measurement anywhere across Bengaluru.
            </p>
            <div className="btn-group" style={{ justifyContent: "center" }}>
              <button type="button" className="guide-btn-gold" onClick={openConsultation}>
                Book Consultation <i className="fas fa-arrow-right" />
              </button>
              <Link href="/portfolio" className="btn-secondary">
                Explore Completed Portfolio <i className="fas fa-arrow-right" />
              </Link>
            </div>
          </div>
        </section>

        {/* Site Footer */}
        <footer className="footer">
          <div className="footer-content">
            <div className="footer-logo">
              <img
                src="/images/blacklogo.png"
                alt="INSIGNIA"
                className="logo-light"
                width={3752}
                height={1042}
                loading="lazy"
              />
              <img
                src="/images/whitelogo.png"
                alt="INSIGNIA"
                className="logo-dark"
                width={1581}
                height={401}
                loading="lazy"
              />
            </div>
            <div className="footer-grid">
              <div className="footer-col">
                <h4 className="footer-col-title">Services</h4>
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
                <h4 className="footer-col-title">Collections</h4>
                <Link href="/veracasa">Veracasa</Link>
                <Link href="/restly">Restly</Link>
                <Link href="/aristo">Aristo</Link>
                <Link href="/kitchen-collections">Kitchen Collections</Link>
                <Link href="/wardrobe-collections">Wardrobe Collections</Link>
              </div>
              <div className="footer-col">
                <h4 className="footer-col-title">Bangalore Locations</h4>
                <Link href="/luxury-interiors-bangalore">Luxury Interiors</Link>
                <Link href="/interior-designers-in-whitefield">Whitefield</Link>
                <Link href="/interior-designers-in-sarjapur-road">Sarjapur Road</Link>
                <Link href="/interior-designers-in-electronic-city">Electronic City</Link>
                <Link href="/interior-designers-in-north-bangalore">North Bangalore</Link>
              </div>
              <div className="footer-col">
                <h4 className="footer-col-title">Cost &amp; Design Guides</h4>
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
          aria-label="Chat on WhatsApp"
          data-track-location="floating_button"
        >
          <i className="fab fa-whatsapp" />
        </a>
      </main>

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

