"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { PRIMARY_PHONE_DISPLAY, PRIMARY_PHONE_TEL, buildWhatsAppUrl } from "@/lib/leadConfig";
import "@/components/guides.css";
import "@/components/partners.css";

export interface ServiceComparisonTable {
  eyebrow: string;
  heading: string;
  intro: string;
  caption: string;
  headers: string[];
  rows: Array<{ label: string; cells: string[] }>;
}

export interface ServiceLandingData {
  slug: string;
  breadcrumbLabel: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  heroImage: string;
  heroAlt: string;
  calculatorType: "home" | "kitchen" | "wardrobe";
  facts: Array<{ label: string; value: string }>;
  introEyebrow: string;
  introTitle: string;
  introParagraphs: string[];
  directAnswer?: {
    label: string;
    answer: string;
  };
  introImage: string;
  introAlt: string;
  modulesHeading: string;
  modulesSubtitle: string;
  modules: Array<{ num: string; title: string; description: string }>;
  comparisonSection?: ServiceComparisonTable;
  orderedStepsSection?: {
    eyebrow: string;
    heading: string;
    intro: string;
    steps: Array<{ title: string; detail: string }>;
  };
  linksHeading: string;
  relatedLinks: Array<{ label: string; title: string; note: string; href: string }>;
  faqs: Array<{ question: string; answer: string }>;
  ctaTitle: string;
  ctaSubtitle: string;
  ctaButton: string;
  whatsappMsg: string;
}

export default function ServiceLandingClient({ data }: { data: ServiceLandingData }) {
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
  }, [data.slug]);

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
    <div className="guide-shell partner-page-shell">
      <div className="noise-overlay" aria-hidden="true" />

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
            <a href={`/cost-calculator?type=${data.calculatorType}`} className={`calc-trigger${calcSubOpen ? " expanded" : ""}`} onClick={(e) => {
              if (typeof window !== "undefined" && window.innerWidth <= 1024 && !calcSubOpen) {
                e.preventDefault();
                setCalcSubOpen(true);
                setAristoSubOpen(false);
              } else openCalculator(data.calculatorType, e);
            }}>
              Cost Calculators <i className="fas fa-chevron-down" style={{ fontSize: "8px" }} />
            </a>
            <ul className={`calc-sub-dropdown${calcSubOpen ? " show" : ""}`}>
              <li><a href="/cost-calculator?type=home" onClick={(e) => openCalculator("home", e)}>Home Interior Cost Calculator</a></li>
              <li><a href="/cost-calculator?type=kitchen" onClick={(e) => openCalculator("kitchen", e)}>Modular Kitchen Cost Calculator</a></li>
              <li><a href="/cost-calculator?type=wardrobe" onClick={(e) => openCalculator("wardrobe", e)}>Wardrobe Cost Calculator</a></li>
            </ul>
          </li>
          <li><Link href="/services" className="active" onClick={closeNav}>Services</Link></li>
          <li><Link href="/veracasa" onClick={closeNav}>Veracasa</Link></li>
          <li><Link href="/restly" onClick={closeNav}>Restly</Link></li>
          <li className="aristo-menu-item">
            <Link href="/aristo" className={`aristo-trigger${aristoSubOpen ? " expanded" : ""}`} onClick={(e) => {
              if (typeof window !== "undefined" && window.innerWidth <= 1024 && !aristoSubOpen) {
                e.preventDefault();
                setAristoSubOpen(true);
                setCalcSubOpen(false);
              } else closeNav();
            }}>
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
        <section className="guide-hero">
          <div className="guide-hero-media">
            <img src={data.heroImage} alt={data.heroAlt} width={1344} height={756} loading="eager" decoding="async" fetchPriority="high" />
          </div>
          <div className="guide-hero-scrim" />
          <div className="guide-hero-inner">
            <nav className="guide-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/services">Services</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{data.breadcrumbLabel}</span>
            </nav>
            <p className="guide-hero-eyebrow">{data.eyebrow}</p>
            <h1 className="guide-hero-title">{data.title}</h1>
            <p className="guide-hero-subtitle">{data.subtitle}</p>
            <div className="guide-hero-actions">
              <button type="button" className="guide-btn-gold" onClick={openConsultation}>
                {data.ctaButton} <i className="fas fa-arrow-right" />
              </button>
              <a href={`/cost-calculator?type=${data.calculatorType}`} className="guide-btn-outline" onClick={(e) => openCalculator(data.calculatorType, e)}>
                Estimate Project Cost
              </a>
            </div>
          </div>
        </section>

        <section className="partner-section" style={{ paddingTop: "38px", paddingBottom: "28px" }}>
          <div className="partner-facts-grid">
            {data.facts.map((fact) => (
              <div key={fact.label} className="partner-fact-card">
                <span className="partner-fact-label">{fact.label}</span>
                <div className="partner-fact-value">{fact.value}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="partner-section">
          <div className="partner-container partner-intro-grid">
            <div className="partner-intro-copy">
              <p className="partner-eyebrow">{data.introEyebrow}</p>
              <h2 className="partner-h2">{data.introTitle}</h2>
              {data.directAnswer && (
                <div className="seo-note-callout" role="region" aria-label={data.directAnswer.label}>
                  <strong>{data.directAnswer.label}: </strong>
                  {data.directAnswer.answer}
                </div>
              )}
              {data.introParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <button type="button" className="partner-cta-primary" onClick={openConsultation} style={{ marginTop: "8px" }}>
                Schedule Whitefield Studio Visit <i className="fas fa-arrow-right" />
              </button>
            </div>
            <div className="partner-intro-media">
              <img src={data.introImage} alt={data.introAlt} width={1152} height={864} loading="lazy" decoding="async" />
            </div>
          </div>
        </section>

        <section className="partner-section partner-section-dark">
          <div className="partner-container">
            <p className="partner-eyebrow">Scope &amp; Execution</p>
            <h2 className="partner-h2">{data.modulesHeading}</h2>
            <p className="partner-lead">{data.modulesSubtitle}</p>
            <div className="partner-features-grid">
              {data.modules.map((m) => (
                <div key={m.num} className="partner-feature-card">
                  <span className="partner-feature-num">{m.num}</span>
                  <h3>{m.title}</h3>
                  <p>{m.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {data.comparisonSection && (
          <section className="partner-section" id="comparison">
            <div className="partner-container">
              <p className="partner-eyebrow">{data.comparisonSection.eyebrow}</p>
              <h2 className="partner-h2">{data.comparisonSection.heading}</h2>
              <p className="partner-lead">{data.comparisonSection.intro}</p>
              <div className="seo-table-wrap">
                <table className="seo-table">
                  <caption>{data.comparisonSection.caption}</caption>
                  <thead>
                    <tr>
                      {data.comparisonSection.headers.map((header) => (
                        <th key={header} scope="col">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {data.comparisonSection.rows.map((row) => (
                      <tr key={row.label}>
                        <th scope="row">{row.label}</th>
                        {row.cells.map((cell, ci) => (
                          <td key={ci}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {data.orderedStepsSection && (
                <div style={{ marginTop: "36px" }}>
                  <p className="partner-eyebrow">{data.orderedStepsSection.eyebrow}</p>
                  <h2 className="partner-h2" style={{ fontSize: "clamp(22px, 2.4vw, 30px)" }}>
                    {data.orderedStepsSection.heading}
                  </h2>
                  <p className="partner-lead">{data.orderedStepsSection.intro}</p>
                  <ol className="seo-ordered-list">
                    {data.orderedStepsSection.steps.map((step) => (
                      <li key={step.title}>
                        <strong>{step.title}: </strong>
                        {step.detail}
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          </section>
        )}

        <section className="partner-section partner-section-alt">
          <div className="partner-container">
            <p className="partner-eyebrow">Explore Related Collections &amp; Locations</p>
            <h2 className="partner-h2">{data.linksHeading}</h2>
            <div className="partner-switcher">
              {data.relatedLinks.map((rl) => (
                <Link key={rl.href} href={rl.href} className="partner-switch-card">
                  <div>
                    <span className="partner-switch-label">{rl.label}</span>
                    <strong>{rl.title}</strong>
                    <span className="partner-switch-origin">{rl.note}</span>
                  </div>
                  <i className="fas fa-arrow-right" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="partner-section">
          <div className="partner-container">
            <p className="partner-eyebrow">Frequently Asked Questions</p>
            <h2 className="partner-h2">Common Questions</h2>
            <div className="guide-faq-list" style={{ marginTop: "24px", maxWidth: "900px" }}>
              {data.faqs.map((faq) => (
                <details key={faq.question} className="guide-faq-item">
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="partner-section" style={{ paddingTop: 0 }}>
          <div className="partner-container">
            <div className="partner-cta-band">
              <h2>{data.ctaTitle}</h2>
              <p>{data.ctaSubtitle}</p>
              <div className="partner-cta-actions">
                <button type="button" className="partner-cta-primary" onClick={openConsultation}>
                  {data.ctaButton} <i className="fas fa-arrow-right" />
                </button>
                <a href={buildWhatsAppUrl(data.whatsappMsg)} target="_blank" rel="noopener noreferrer" className="partner-cta-secondary" data-track-location={`${data.slug}_cta`}>
                  <i className="fab fa-whatsapp" /> WhatsApp Studio
                </a>
                <a href={`tel:${PRIMARY_PHONE_TEL}`} className="partner-cta-secondary" data-track-location={`${data.slug}_cta`}>
                  <i className="fas fa-phone-alt" /> {PRIMARY_PHONE_DISPLAY}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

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
              <h2 className="footer-col-title">Services &amp; Locations</h2>
              <Link href="/3bhk-interior-designers-bangalore">3BHK Interiors</Link>
              <Link href="/turnkey-interior-designers-bangalore">Turnkey Interiors</Link>
              <Link href="/interior-designers-in-whitefield">Whitefield</Link>
              <Link href="/interior-designers-in-sarjapur-road">Sarjapur Road</Link>
              <Link href="/luxury-villa-interiors-bangalore">Luxury Villas</Link>
            </div>
            <div className="footer-col">
              <h2 className="footer-col-title">Cost &amp; Design Guides</h2>
              <Link href="/2bhk-interior-design-cost">2BHK Interior Cost</Link>
              <Link href="/3bhk-interior-design-cost">3BHK Interior Cost</Link>
              <Link href="/modular-kitchen-design-and-pricing">Kitchen Pricing</Link>
              <Link href="/modular-kitchens-bangalore">Modular Kitchens</Link>
              <Link href="/wardrobes-bangalore">Walk-in Wardrobes</Link>
            </div>
          </div>
          <div className="footer-copy">&copy; 2026 Insignia Living. All rights reserved.</div>
        </div>
      </footer>

      <a href={buildWhatsAppUrl(data.whatsappMsg)} target="_blank" rel="noopener noreferrer" className="whatsapp-float" aria-label="Chat with Insignia Living on WhatsApp" data-track-location={`${data.slug}_floating`}>
        <i className="fab fa-whatsapp" />
      </a>
    </div>
  );
}
