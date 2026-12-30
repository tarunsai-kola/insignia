"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { captureAttribution, trackEvent, trackSessionOnce } from "@/lib/analytics";

export default function ConversionTracker() {
  const pathname = usePathname();
  const lastConsultStartRef = useRef<number>(0);
  const lastCalcStartRef = useRef<number>(0);
  const startedInlineFormsRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    captureAttribution();
    if (pathname === "/portfolio") {
      trackSessionOnce(`portfolio_view_${pathname}`, "portfolio_view", {
        section: "completed_projects",
      });
    } else if (pathname === "/cost-calculator") {
      const typeParam =
        typeof window !== "undefined"
          ? new URLSearchParams(window.location.search).get("type") || "home"
          : "home";
      trackSessionOnce(`calc_page_${typeParam}`, "calculator_start", {
        calculator_type: typeParam,
        source: "standalone_page",
      });
    }
    startedInlineFormsRef.current.clear();
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      // 1. Portfolio / Guide / Gallery photo open
      const pgTrigger = target.closest<HTMLElement>("[data-pg-open]");
      if (pgTrigger) {
        const slug = pgTrigger.getAttribute("data-pg-open") || "unknown";
        const idx = pgTrigger.getAttribute("data-pg-idx") || "0";
        const cardTitle =
          pgTrigger.closest("article")?.querySelector(".pg-project-title")?.textContent?.trim() ||
          slug;
        trackEvent("project_gallery_open", {
          project_slug: slug,
          project_title: cardTitle,
          photo_index: Number(idx) || 0,
        });
        return;
      }

      const guideProjWrap = target.closest<HTMLElement>(
        ".guide-project-img-wrap, .partner-gallery-card, .partner-gallery-item, .gallery-item"
      );
      if (guideProjWrap) {
        const titleEl = guideProjWrap
          .closest("article, div")
          ?.querySelector(".guide-project-title, h3, strong");
        const title = titleEl?.textContent?.trim() || "Showcase Gallery";
        trackEvent("project_gallery_open", {
          project_title: title.slice(0, 80),
          source_component: guideProjWrap.className.split(" ")[0],
        });
      }

      // 2. Link & Button interactions
      const anchor = target.closest("a");
      const button = target.closest("button");

      if (anchor) {
        const href = anchor.getAttribute("href") || "";
        const linkText = (anchor.textContent || anchor.getAttribute("aria-label") || "")
          .replace(/\s+/g, " ")
          .trim()
          .slice(0, 80);

        if (href.startsWith("tel:")) {
          trackEvent("phone_click", {
            studio_phone: href.replace("tel:", "").trim(),
            link_location: anchor.dataset.trackLocation || window.location.pathname,
            cta_text: linkText,
          });
          return;
        }

        if (href.includes("wa.me/")) {
          trackEvent("whatsapp_click", {
            link_location:
              anchor.dataset.trackLocation ||
              (anchor.classList.contains("whatsapp-float")
                ? "floating_button"
                : window.location.pathname),
            cta_text: linkText,
          });
          return;
        }

        if (href.includes("google.com/maps") || href.includes("maps.google.com")) {
          trackEvent("directions_click", {
            link_location: anchor.dataset.trackLocation || window.location.pathname,
            destination: "Palm Meadows Whitefield Studio",
            cta_text: linkText,
          });
          return;
        }

        if (
          href.includes("#studio-visit") ||
          /studio\s*visit|visit\s+(?:our|whitefield)\s+studio/i.test(linkText)
        ) {
          trackEvent("studio_visit_click", {
            link_location: anchor.dataset.trackLocation || window.location.pathname,
            cta_text: linkText,
          });
          return;
        }
      } else if (button) {
        const btnText = (button.textContent || button.getAttribute("aria-label") || "")
          .replace(/\s+/g, " ")
          .trim()
          .slice(0, 80);
        if (/studio\s*visit|visit\s+(?:our|whitefield)\s+studio/i.test(btnText)) {
          trackEvent("studio_visit_click", {
            link_location: window.location.pathname,
            cta_text: btnText,
          });
        }
      }
    };

    const onFocusIn = (e: FocusEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const form = target.closest<HTMLFormElement>("#consultationForm");
      if (!form) return;
      const formKey = `${window.location.pathname}_consultationForm`;
      if (startedInlineFormsRef.current.has(formKey)) return;
      startedInlineFormsRef.current.add(formKey);
      trackEvent("consultation_start", {
        source: "inline_form",
        form_variant: form.dataset.formVariant || "standard_7",
      });
    };

    const onOpenConsult = () => {
      const now = Date.now();
      if (now - lastConsultStartRef.current < 400) return;
      lastConsultStartRef.current = now;
      trackEvent("consultation_start", {
        source: "modal",
        form_variant: "standard_7",
      });
    };

    const onOpenCalc = (e: Event) => {
      const detail = (e as CustomEvent<{ type?: string }>).detail;
      const now = Date.now();
      if (now - lastCalcStartRef.current < 400) return;
      lastCalcStartRef.current = now;
      trackEvent("calculator_start", {
        calculator_type: detail?.type || "home",
        source: "modal",
      });
    };

    document.addEventListener("click", onClick, true);
    document.addEventListener("focusin", onFocusIn, true);
    window.addEventListener("open-book-consultation", onOpenConsult);
    window.addEventListener("open-cost-calculator", onOpenCalc);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("focusin", onFocusIn, true);
      window.removeEventListener("open-book-consultation", onOpenConsult);
      window.removeEventListener("open-cost-calculator", onOpenCalc);
    };
  }, []);

  return null;
}
