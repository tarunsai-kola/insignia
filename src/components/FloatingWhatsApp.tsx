"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { buildWhatsAppUrl } from "@/lib/leadConfig";

export default function FloatingWhatsApp() {
  const pathname = usePathname();
  if (pathname !== "/cost-calculator" && pathname !== "/thank-you") {
    return null;
  }
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Chat with Insignia Living on WhatsApp"
      data-track-location="floating_button"
    >
      <i className="fab fa-whatsapp" />
    </a>
  );
}
