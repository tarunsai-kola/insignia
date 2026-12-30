"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { PARTNERS_CATALOG, type PartnerBrandData } from "@/data/partnersCatalog";
import { PRIMARY_PHONE_DISPLAY, PRIMARY_PHONE_TEL, buildWhatsAppUrl } from "@/lib/leadConfig";
import "./guides.css";
import "./partners.css";

interface PartnerBrandClientProps {
  brand: PartnerBrandData;
}

export default function PartnerBrandClient({ brand }: PartnerBrandClientProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [calcSubOpen, setCalcSubOpen] = useState(false);
  const [aristoSubOpen, setAristoSubOpen] = useState(false);
  const [lightboxImg, setLightboxImg] = useState<{ src: string; caption: string } | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [brand.slug]);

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

  const otherPartners = Object.values(PARTNERS_CATALOG).filter((p) => p.slug !== brand.slug);

  return (
    <div className="guide-shell partner-page-shell">
      <div className="noise-overlay" aria-hidden="true" />

      {/* Navigation */}
      <nav className={`nav${scrolled ? " scrolled" : ""}`} id="mainNav">
        <Link href="/" className="nav-logo" aria-label="Insignia Living home" onClick={closeNav}>
          <img src="/images/blacklogo.webp" alt="INSIGNIA" className="logo-light" width={150} height={40} loading="eager" decoding="async" />
          <img src="/images/whitelogo.webp" alt="INSIGNIA" className="logo-dark" width={150} height={40} loading="eager" decoding="async" />
        </Link>
        <button
          className="nav-toggle"
          id="navToggle"
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((v) => !v)}
        >
          <i className={`fas ${mobileMenuOpen ? "fa-times" : "fa-bars"}`} />
        </button>
        <ul className={`nav-links${mobileMenuOpen ? " open" : ""}`} id="navLinks">
          <li><Link href="/" onClick={closeNav}>Home</Link></li>
          <li><Link href="/about" onClick={closeNav}>About</Link></li>
          <li><Link href="/portfolio" onClick={closeNav}>Portfolio</Link></li>
          <li className="calc-menu-item">
            <a
              href="/cost-calculator?type=home"
              className={`calc-trigger${calcSubOpen ? " expanded" : ""}`}
              onClick={(e) => {
                if (typeof window !== "undefined" && window.innerWidth <= 1024 && !calcSubOpen) {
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
              <li><a href="/cost-calculator?type=home" onClick={(e) => openCalculator("home", e)}>Home Interior Cost Calculator</a></li>
              <li><a href="/cost-calculator?type=kitchen" onClick={(e) => openCalculator("kitchen", e)}>Modular Kitchen Cost Calculator</a></li>
              <li><a href="/cost-calculator?type=wardrobe" onClick={(e) => openCalculator("wardrobe", e)}>Wardrobe Cost Calculator</a></li>
            </ul>
          </li>
          <li><Link href="/services" onClick={closeNav}>Services</Link></li>
          <li><Link href="/veracasa" className={brand.slug === "veracasa" ? "active" : ""} onClick={closeNav}>Veracasa</Link></li>
          <li><Link href="/restly" className={brand.slug === "restly" ? "active" : ""} onClick={closeNav}>Restly</Link></li>
          <li className="aristo-menu-item">
            <Link
              href="/aristo"
              className={`aristo-trigger${brand.slug === "aristo" ? " active" : ""}${aristoSubOpen ? " expanded" : ""}`}
              onClick={(e) => {
                if (typeof window !== "undefined" && window.innerWidth <= 1024 && !aristoSubOpen) {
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
              <li><Link href="/wardrobe-collections" onClick={closeNav}>Wardrobe Collections</Link></li>
              <li><Link href="/kitchen-collections" onClick={closeNav}>Kitchen Collections</Link></li>
              <li><Link href="/room-partitions" onClick={closeNav}>Room Partitions</Link></li>
              <li><Link href="/materials-accessories" onClick={closeNav}>Materials &amp; Accessories</Link></li>
            </ul>
          </li>
          <li><Link href="/blog" onClick={closeNav}>Blog</Link></li>
          <li><a href="/contact" className="nav-cta" onClick={openConsultation}>Book Consultation</a></li>
        </ul>
      </nav>
      <div className="nav-backdrop" id="navBackdrop" onClick={closeNav} />

      <main id="main-content">
        {/* Hero */}
        <section className="guide-hero">
          <div className="guide-hero-media">
            <img src={brand.heroImage} alt={brand.heroAlt} width={1280} height={800} loading="eager" decoding="async" fetchPriority="high" />
          </div>
          <div className="guide-hero-scrim" />
          <div className="guide-hero-inner">
            <nav className="guide-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/services">Services</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{brand.name}</span>
            </nav>

            <div className={`partner-hero-logo-wrap${brand.slug === "restly" ? " partner-hero-logo-restly" : ""}`}>
              <img src={brand.logo} alt={brand.name} width={brand.logoWidth} height={brand.logoHeight} />
            </div>

            <div>
              <span className="partner-origin-pill">
                <i className="fas fa-globe" aria-hidden="true" />
                {brand.originSummary}
              </span>
            </div>

            <p className="guide-hero-eyebrow">{brand.eyebrow}</p>
            <h1 className="guide-hero-title">{brand.headline}</h1>
            <p className="guide-hero-subtitle">{brand.tagline}</p>

            <div className="guide-hero-actions">
              <button type="button" className="guide-btn-gold" onClick={openConsultation}>
                {brand.ctaButtonLabel} <i className="fas fa-arrow-right" />
              </button>
              <Link
                href={`/cost-calculator?type=${brand.slug === "veracasa" ? "kitchen" : brand.slug === "aristo" ? "wardrobe" : "home"}`}
                className="guide-btn-outline"
              >
                Estimate {brand.slug === "veracasa" ? "Kitchen" : brand.slug === "aristo" ? "Wardrobe" : "Home"} Cost
              </Link>
              <a href="#collections" className="guide-btn-outline">
                Explore Collections &darr;
              </a>
            </div>
          </div>
        </section>

        {/* Origin & Partnership Fact Strip */}
        <section className="partner-section" style={{ paddingTop: "38px", paddingBottom: "28px" }}>
          <div className="partner-facts-grid">
            {brand.facts.map((fact) => (
              <div key={fact.label} className="partner-fact-card">
                <span className="partner-fact-label">{fact.label}</span>
                <div className="partner-fact-value">{fact.value}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Brand Introduction */}
        <section className="partner-section">
          <div className="partner-container partner-intro-grid">
            <div className="partner-intro-copy">
              <p className="partner-eyebrow">Brand Introduction</p>
              <h2 className="partner-h2">{brand.introTitle}</h2>
              {brand.introParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
              <button type="button" className="partner-cta-primary" onClick={openConsultation} style={{ marginTop: "8px" }}>
                Discuss {brand.name} for Your Home <i className="fas fa-arrow-right" />
              </button>
            </div>
            <div className="partner-intro-media">
              <img src={brand.introImage} alt={brand.introAlt} width={1152} height={864} loading="lazy" decoding="async" />
            </div>
          </div>
        </section>

        {/* Product Categories */}
        <section className="partner-section partner-section-alt" id="collections">
          <div className="partner-container">
            <p className="partner-eyebrow">Product Categories</p>
            <h2 className="partner-h2">{brand.categoriesHeading}</h2>
            <p className="partner-lead">{brand.categoriesSubtitle}</p>

            <div className="partner-cats-grid">
              {brand.categories.map((cat) => (
                <article key={cat.title} className="partner-cat-card">
                  <div className="partner-cat-media">
                    <img src={cat.image} alt={cat.alt} width={1024} height={768} loading="lazy" decoding="async" />
                  </div>
                  <div className="partner-cat-body">
                    <span className="partner-cat-sub">{cat.subtitle}</span>
                    <h3>{cat.title}</h3>
                    <p>{cat.description}</p>
                    {cat.href ? (
                      <Link href={cat.href} className="partner-cat-link">
                        {cat.linkLabel || "Explore"} <i className="fas fa-arrow-right" />
                      </Link>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Unique Technologies & Engineering */}
        <section className="partner-section partner-section-dark">
          <div className="partner-container">
            <p className="partner-eyebrow">Engineering &amp; Advantages</p>
            <h2 className="partner-h2">{brand.featuresHeading}</h2>
            <div className="partner-features-grid">
              {brand.features.map((feat) => (
                <div key={feat.num} className="partner-feature-card">
                  <span className="partner-feature-num">{feat.num}</span>
                  <h3>{feat.title}</h3>
                  <p>{feat.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Material & Finish Options */}
        <section className="partner-section">
          <div className="partner-container">
            <p className="partner-eyebrow">Materials &amp; Finishes</p>
            <h2 className="partner-h2">{brand.finishesHeading}</h2>
            <p className="partner-lead">{brand.finishesSubtitle}</p>

            <div className="partner-finishes-grid">
              {brand.finishes.map((grp) => (
                <div key={grp.category} className="partner-finish-card">
                  <h3>{grp.category}</h3>
                  <p className="partner-finish-note">{grp.note}</p>
                  <ul>
                    {grp.options.map((opt) => (
                      <li key={opt}>{opt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Installations & Showcase Gallery */}
        <section className="partner-section partner-section-alt">
          <div className="partner-container">
            <p className="partner-eyebrow">Actual Showcase &amp; Installations</p>
            <h2 className="partner-h2">{brand.galleryHeading}</h2>
            <p className="partner-lead">{brand.gallerySubtitle}</p>
            <p className="partner-gallery-note">{brand.galleryNote}</p>

            <div className="partner-gallery-grid">
              {brand.gallery.map((item) => (
                <button
                  key={item.src + item.tag}
                  type="button"
                  className="partner-gallery-item"
                  onClick={() => setLightboxImg({ src: item.src, caption: item.caption })}
                >
                  <img src={item.src} alt={item.caption} width={1024} height={768} loading="lazy" decoding="async" />
                  <div className="partner-gallery-overlay">
                    <span className="partner-gallery-tag">{item.tag}</span>
                    <span className="partner-gallery-cap">{item.caption}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose */}
        <section className="partner-section">
          <div className="partner-container">
            <p className="partner-eyebrow">Decision Guide</p>
            <h2 className="partner-h2">{brand.reasonsHeading}</h2>
            <div className="partner-reasons-grid">
              {brand.reasons.map((r) => (
                <div key={r.title} className="partner-reason-card">
                  <h3>{r.title}</h3>
                  <p>{r.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Clear Distinction: Insignia Living vs Partner Brand */}
        <section className="partner-section partner-section-alt" id="ownership">
          <div className="partner-container">
            <p className="partner-eyebrow">Manufacturing &amp; Delivery Transparency</p>
            <h2 className="partner-h2">Who Designs, Manufactures &amp; Delivers?</h2>
            <p className="partner-lead">{brand.responsibilityNote}</p>

            <div className="partner-matrix-wrap">
              <table className="partner-matrix">
                <thead>
                  <tr>
                    <th>Responsibility</th>
                    <th>Insignia Living (Own Services &amp; Execution)</th>
                    <th>{brand.name} (Partner-Brand Product Line)</th>
                  </tr>
                </thead>
                <tbody>
                  {brand.responsibilityRows.map((row) => (
                    <tr key={row.area}>
                      <td>{row.area}</td>
                      <td>{row.insignia}</td>
                      <td>{row.partner}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="partner-switcher">
              {otherPartners.map((other) => (
                <Link key={other.slug} href={`/${other.slug}`} className="partner-switch-card">
                  <div>
                    <span className="partner-switch-label">Explore Partner Collection</span>
                    <strong>{other.name}</strong>
                    <span className="partner-switch-origin">{other.originSummary}</span>
                  </div>
                  <i className="fas fa-arrow-right" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Final Consultation CTA */}
        <section className="partner-section">
          <div className="partner-container">
            <div className="partner-cta-band">
              <h2>{brand.ctaHeadline}</h2>
              <p>{brand.ctaSubtitle}</p>
              <div className="partner-cta-actions">
                <button type="button" className="partner-cta-primary" onClick={openConsultation}>
                  {brand.ctaButtonLabel} <i className="fas fa-arrow-right" />
                </button>
                <Link
                  href={`/cost-calculator?type=${brand.slug === "veracasa" ? "kitchen" : brand.slug === "aristo" ? "wardrobe" : "home"}`}
                  className="partner-cta-secondary"
                >
                  <i className="fas fa-calculator" aria-hidden="true" /> Estimate Cost
                </Link>
                <Link href="/contact" className="partner-cta-secondary">
                  <i className="fas fa-map-marker-alt" aria-hidden="true" /> Visit Whitefield Studio
                </Link>
                <a
                  href={buildWhatsAppUrl(brand.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="partner-cta-secondary"
                  data-track-location={`${brand.slug}_cta`}
                >
                  <i className="fab fa-whatsapp" /> WhatsApp Studio
                </a>
                <a
                  href={`tel:${PRIMARY_PHONE_TEL}`}
                  className="partner-cta-secondary"
                  data-track-location={`${brand.slug}_cta`}
                >
                  <i className="fas fa-phone-alt" /> {PRIMARY_PHONE_DISPLAY}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-logo">
            <img src="/images/blacklogo.webp" alt="INSIGNIA" className="logo-light" width={150} height={40} loading="lazy" />
            <img src="/images/whitelogo.webp" alt="INSIGNIA" className="logo-dark" width={150} height={40} loading="lazy" />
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
        href={buildWhatsAppUrl(brand.whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Chat with Insignia Living on WhatsApp"
        data-track-location={`${brand.slug}_floating`}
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
