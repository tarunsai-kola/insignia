"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

export default function ConversionTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";

      if (href.startsWith("tel:")) {
        trackEvent("click_to_call", {
          phone_number: href.replace("tel:", "").trim(),
          link_location: anchor.dataset.trackLocation || window.location.pathname,
        });
      } else if (href.includes("wa.me/")) {
        trackEvent("whatsapp_click", {
          link_location: anchor.dataset.trackLocation || (anchor.classList.contains("whatsapp-float") ? "floating_button" : window.location.pathname),
        });
      }
    };

    const onOpenConsult = () => {
      trackEvent("book_consultation_open", {
        page_path: window.location.pathname,
      });
    };

    const onOpenCalc = (e: Event) => {
      const detail = (e as CustomEvent<{ type?: string }>).detail;
      trackEvent("calculator_open", {
        calculator_type: detail?.type || "home",
        page_path: window.location.pathname,
      });
    };

    document.addEventListener("click", onClick, true);
    window.addEventListener("open-book-consultation", onOpenConsult);
    window.addEventListener("open-cost-calculator", onOpenCalc);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("open-book-consultation", onOpenConsult);
      window.removeEventListener("open-cost-calculator", onOpenCalc);
    };
  }, []);

  return null;
}
