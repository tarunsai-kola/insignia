import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found | Insignia Living",
  description: "The requested page could not be found on Insignia Living.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main className="ty-page">
      <div className="ty-topbar">
        <Link href="/" className="ty-logo-link" aria-label="Insignia Living Home">
          <img
            src="/images/blacklogo.webp"
            alt="Insignia Living"
            width={142}
            height={40}
          />
        </Link>
        <Link href="/" className="ty-back-link">
          &larr; Back to Home
        </Link>
      </div>

      <section className="ty-card">
        <p className="ty-eyebrow">404 &bull; Page Not Found</p>
        <h1 className="ty-title">This page could not be found</h1>
        <p className="ty-subtitle">
          The page you are looking for may have moved or no longer exists. Explore
          our Bengaluru interior design services, completed projects, or budget
          calculator below.
        </p>

        <div className="ty-actions">
          <Link href="/" className="ty-btn-primary">
            Return Home
          </Link>
          <Link href="/portfolio" className="ty-btn-secondary">
            View Portfolio
          </Link>
          <Link href="/services" className="ty-btn-secondary">
            Explore Services
          </Link>
          <Link href="/cost-calculator" className="ty-btn-secondary">
            Cost Calculator
          </Link>
          <Link href="/contact" className="ty-btn-secondary">
            Contact Studio
          </Link>
        </div>
      </section>
    </main>
  );
}
