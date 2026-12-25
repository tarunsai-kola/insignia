"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { buildWhatsAppUrl, PRIMARY_PHONE_TEL } from "@/lib/leadConfig";

export default function MobileStickyBar() {
  const pathname = usePathname();
  if (pathname === "/thank-you") return null;

  return (
    <div className="mobile-sticky-cta" role="region" aria-label="Quick contact actions">
      <a
        href={`tel:${PRIMARY_PHONE_TEL}`}
        className="mobile-sticky-btn mobile-sticky-call"
        data-track-location="mobile_sticky_bar"
      >
        <i className="fas fa-phone-alt" aria-hidden="true" />
        <span>Call</span>
      </a>
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="mobile-sticky-btn mobile-sticky-wa"
        data-track-location="mobile_sticky_bar"
      >
        <i className="fab fa-whatsapp" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
      <button
        type="button"
        className="mobile-sticky-btn mobile-sticky-book"
        onClick={() => window.dispatchEvent(new CustomEvent("open-book-consultation"))}
      >
        <i className="fas fa-calendar-check" aria-hidden="true" />
        <span>Book Consultation</span>
      </button>
    </div>
  );
}
