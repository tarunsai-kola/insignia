"use client";

import React, { memo, useEffect, useMemo, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  LEAD_ACK_STORAGE_KEY,
  normalizeIndianPhone,
  type LeadAckData,
} from "@/lib/leadConfig";
import { trackLeadSubmission } from "@/lib/analytics";

interface PageRendererProps {
  html: string;
  css?: string;
  scripts?: string[];
}

interface StaticPageContentProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
  cssMarkup: { __html: string } | null;
  htmlMarkup: { __html: string };
}

const StaticPageContent = memo(function StaticPageContent({
  containerRef,
  cssMarkup,
  htmlMarkup,
}: StaticPageContentProps) {
  return (
    <>
      {cssMarkup ? (
        <style
          suppressHydrationWarning
          dangerouslySetInnerHTML={cssMarkup}
        />
      ) : null}
      <div
        ref={containerRef}
        suppressHydrationWarning
        dangerouslySetInnerHTML={htmlMarkup}
      />
    </>
  );
});

export default function PageRenderer({
  html,
  css,
  scripts = [],
}: PageRendererProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const cssMarkup = useMemo(() => (css ? { __html: css } : null), [css]);
  const htmlMarkup = useMemo(() => ({ __html: html }), [html]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Ensure all lazy images remain visible immediately as the browser loads them
    container
      .querySelectorAll<HTMLImageElement>('img[data-lazy-img="true"]')
      .forEach((img) => {
        img.setAttribute("data-loaded", "true");
      });

    // Handle hash scroll or scroll to top on navigation
    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      window.scrollTo(0, 0);
    }

    const closeMobileNav = () => {
      document.body.style.overflow = "";
      const navLinksEl = document.getElementById("navLinks");
      const navToggleEl = document.getElementById("navToggle");
      navLinksEl?.classList.remove("open");
      navToggleEl?.setAttribute("aria-expanded", "false");
      const icon = navToggleEl?.querySelector("i");
      if (icon) {
        icon.classList.add("fa-bars");
        icon.classList.remove("fa-times");
      }
      document
        .querySelectorAll(".calc-sub-dropdown, .aristo-sub-dropdown")
        .forEach((el) => el.classList.remove("show"));
      document
        .querySelectorAll(".calc-trigger, .aristo-trigger")
        .forEach((el) => el.classList.remove("expanded"));
    };

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const navToggleBtn = target.closest("#navToggle");
      if (navToggleBtn) {
        e.preventDefault();
        const navLinksEl = document.getElementById("navLinks");
        const isOpen = navLinksEl?.classList.toggle("open") ?? false;
        navToggleBtn.setAttribute("aria-expanded", String(isOpen));
        const icon = navToggleBtn.querySelector("i");
        if (icon) {
          icon.classList.toggle("fa-bars", !isOpen);
          icon.classList.toggle("fa-times", isOpen);
        }
        if (!isOpen) {
          document
            .querySelectorAll(".calc-sub-dropdown, .aristo-sub-dropdown")
            .forEach((el) => el.classList.remove("show"));
          document
            .querySelectorAll(".calc-trigger, .aristo-trigger")
            .forEach((el) => el.classList.remove("expanded"));
        }
        return;
      }

      if (target.closest("#navBackdrop")) {
        e.preventDefault();
        closeMobileNav();
        return;
      }

      const anchor = target.closest("a");
      if (!anchor) return;
      if (
        anchor.target === "_blank" ||
        anchor.hasAttribute("download") ||
        anchor.classList.contains("glightbox")
      ) {
        if (anchor.closest("#navLinks")) closeMobileNav();
        return;
      }
      const href = anchor.getAttribute("href");
      if (!href) return;
      if (href.startsWith("http://") || href.startsWith("https://") || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("javascript:")) {
        if (anchor.closest("#navLinks")) closeMobileNav();
        return;
      }
      const isBookConsultation =
        anchor.classList.contains("nav-cta") ||
        anchor.classList.contains("hero-editorial-cta") ||
        anchor.classList.contains("split-btn-primary") ||
        ((href === "/contact" || href === "#contactForm") &&
          /book\s*consultation/i.test(anchor.textContent || ""));
      if (isBookConsultation) {
        e.preventDefault();
        closeMobileNav();
        window.dispatchEvent(new CustomEvent("open-book-consultation"));
        return;
      }
      if (href.startsWith("#")) {
        if (anchor.closest("#navLinks")) closeMobileNav();
        const el = document.querySelector(href);
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: "smooth" });
        }
        return;
      }
      if (
        (anchor.classList.contains("calc-trigger") ||
          anchor.classList.contains("aristo-trigger")) &&
        window.innerWidth <= 1024
      ) {
        const sub = anchor.nextElementSibling;
        if (sub && !sub.classList.contains("show")) {
          e.preventDefault();
          document
            .querySelectorAll(".calc-sub-dropdown, .aristo-sub-dropdown")
            .forEach((el) => {
              if (el !== sub) el.classList.remove("show");
            });
          document
            .querySelectorAll(".calc-trigger, .aristo-trigger")
            .forEach((el) => {
              if (el !== anchor) el.classList.remove("expanded");
            });
          sub.classList.add("show");
          anchor.classList.add("expanded");
          return;
        }
      }
      if (href.startsWith("/cost-calculator")) {
        e.preventDefault();
        closeMobileNav();
        const q = href.split("?")[1] || "";
        const typeParam = new URLSearchParams(q).get("type") || "home";
        window.dispatchEvent(
          new CustomEvent("open-cost-calculator", { detail: { type: typeParam } })
        );
        return;
      }
      if (href.startsWith("/")) {
        e.preventDefault();
        closeMobileNav();
        router.push(href);
      }
    };

    const handleDocClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (!target.closest(".aristo-menu-item")) {
        document
          .querySelectorAll(".aristo-sub-dropdown")
          .forEach((el) => el.classList.remove("show"));
        document
          .querySelectorAll(".aristo-trigger")
          .forEach((el) => el.classList.remove("expanded"));
      }
      if (!target.closest(".calc-menu-item")) {
        document
          .querySelectorAll(".calc-sub-dropdown")
          .forEach((el) => el.classList.remove("show"));
        document
          .querySelectorAll(".calc-trigger")
          .forEach((el) => el.classList.remove("expanded"));
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeMobileNav();
      }
    };

    const handleFormSubmit = async (e: SubmitEvent) => {
      const form = e.target as HTMLFormElement | null;
      if (!form || form.id !== "consultationForm") return;
      e.preventDefault();

      const submitBtn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
      const feedbackEl = form.querySelector<HTMLElement>("#formFeedback");
      const setFeedback = (msg: string) => {
        if (feedbackEl) {
          feedbackEl.textContent = msg;
          feedbackEl.hidden = !msg;
        }
      };

      const fd = new FormData(form);
      const name = String(fd.get("name") || "").trim();
      const rawPhone = String(fd.get("phone") || "").trim();
      const location = String(fd.get("location") || "").trim();
      const propertyType = String(fd.get("propertyType") || "").trim();
      const service = String(fd.get("service") || "").trim();
      const budget = String(fd.get("budget") || "").trim();
      const startDate = String(fd.get("startDate") || "").trim();
      const website = String(fd.get("website") || "").trim();
      const confirmEmail = String(fd.get("_confirm_email") || "").trim();

      if (name.length < 2) {
        setFeedback("Please enter your full name.");
        return;
      }
      const normalizedPhone = normalizeIndianPhone(rawPhone);
      if (!normalizedPhone) {
        setFeedback("Please enter a valid 10-digit Indian mobile number.");
        return;
      }
      if (location.length < 2) {
        setFeedback("Please enter your project location.");
        return;
      }
      if (!propertyType) {
        setFeedback("Please select your property type.");
        return;
      }
      if (!service) {
        setFeedback("Please select the service required.");
        return;
      }
      if (!budget) {
        setFeedback("Please select your approximate project budget.");
        return;
      }
      if (!startDate) {
        setFeedback("Please select your expected project start date.");
        return;
      }

      if (submitBtn?.dataset.submitting === "true") return;
      const origHtml = submitBtn?.innerHTML || "";
      if (submitBtn) {
        submitBtn.dataset.submitting = "true";
        submitBtn.disabled = true;
        submitBtn.textContent = "Submitting...";
      }
      setFeedback("");

      try {
        const res = await fetch("/api/lead", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            source: "enquiry_form",
            name,
            phone: normalizedPhone,
            location,
            propertyType,
            service,
            budget,
            startDate,
            website,
            _confirm_email: confirmEmail,
            pageUrl: window.location.href,
          }),
        });
        const data = (await res.json().catch(() => null)) as {
          ok?: boolean;
          leadRef?: string;
          error?: string;
        } | null;

        if (!res.ok || !data?.ok) {
          setFeedback(data?.error || "Unable to submit right now. Please try again.");
          return;
        }

        const leadRef =
          data.leadRef || `INL-${Date.now().toString(36).toUpperCase().slice(-6)}`;
        const ack: LeadAckData = {
          leadRef,
          source: "enquiry_form",
          name,
          location,
          propertyType,
          service,
          budget,
          startDate,
          submittedAt: new Date().toISOString(),
        };
        try {
          sessionStorage.setItem(LEAD_ACK_STORAGE_KEY, JSON.stringify(ack));
        } catch {}

        trackLeadSubmission({
          leadSource: "enquiry_form",
          leadRef,
          propertyType,
          serviceRequired: service,
          budgetRange: budget,
          startTimeline: startDate,
          location,
        });

        form.reset();
        router.push("/thank-you");
      } catch {
        setFeedback(
          "Network error while submitting. Please try again or call +91 9900091907."
        );
      } finally {
        if (submitBtn) {
          delete submitBtn.dataset.submitting;
          submitBtn.disabled = false;
          submitBtn.innerHTML = origHtml;
        }
      }
    };

    container.addEventListener("click", handleClick);
    container.addEventListener("submit", handleFormSubmit);
    document.addEventListener("click", handleDocClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    const trackedWindowListeners: Array<
      [string, EventListenerOrEventListenerObject, boolean | AddEventListenerOptions | undefined]
    > = [];
    const trackedDocListeners: Array<
      [string, EventListenerOrEventListenerObject, boolean | AddEventListenerOptions | undefined]
    > = [];

    const origWinAdd = window.addEventListener.bind(window);
    const origDocAdd = document.addEventListener.bind(document);

    const runScripts = () => {
      window.addEventListener = function (
        type: string,
        listener: EventListenerOrEventListenerObject,
        options?: boolean | AddEventListenerOptions
      ) {
        if (type === "load") {
          if (typeof listener === "function") {
            setTimeout(() => listener(new Event("load")), 0);
          }
          return;
        }
        trackedWindowListeners.push([type, listener, options]);
        return origWinAdd(type, listener, options);
      } as typeof window.addEventListener;

      document.addEventListener = function (
        type: string,
        listener: EventListenerOrEventListenerObject,
        options?: boolean | AddEventListenerOptions
      ) {
        if (type === "DOMContentLoaded" && document.readyState !== "loading") {
          if (typeof listener === "function") {
            setTimeout(() => listener(new Event("DOMContentLoaded")), 0);
          }
          return;
        }
        trackedDocListeners.push([type, listener, options]);
        return origDocAdd(type, listener, options);
      } as typeof document.addEventListener;

      try {
        for (const code of scripts) {
          try {
            const fn = new Function(code);
            fn();
          } catch (err) {
            console.error("Page script error:", err);
          }
        }
      } finally {
        window.addEventListener = origWinAdd;
        document.addEventListener = origDocAdd;
      }

      let lastScrolled = window.scrollY > 80;
      const navElInit = document.getElementById("mainNav");
      if (navElInit) {
        navElInit.classList.toggle("scrolled", lastScrolled);
      }

      let rafId = 0;
      let ticking = false;

      const syncVisibility = () => {
        ticking = false;
        const isScrolled = window.scrollY > 80;
        if (isScrolled !== lastScrolled) {
          lastScrolled = isScrolled;
          const navEl = document.getElementById("mainNav");
          if (navEl) navEl.classList.toggle("scrolled", isScrolled);
        }

        const vh = window.innerHeight || 900;
        const pendingReveals = document.querySelectorAll(
          ".reveal:not(.visible), .reveal-left:not(.visible), .reveal-right:not(.visible), .reveal-scale:not(.visible)"
        );
        pendingReveals.forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.top < vh + 320) el.classList.add("visible");
        });

        const pendingFrames = document.querySelectorAll(".why-frame:not(.is-visible)");
        pendingFrames.forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.top < vh + 320) el.classList.add("is-visible");
        });
      };

      const onScroll = () => {
        if (ticking) return;
        ticking = true;
        rafId = window.requestAnimationFrame(syncVisibility);
      };

      syncVisibility();
      origWinAdd("scroll", onScroll, { passive: true });
      trackedWindowListeners.push(["scroll", onScroll, { passive: true }]);
      return () => {
        if (rafId) window.cancelAnimationFrame(rafId);
      };
    };

    let cancelScrollRaf: (() => void) | undefined;
    let retryTimer: ReturnType<typeof setTimeout> | null = null;
    const tryRun = (attempt = 0) => {
      const w = window as unknown as Record<string, unknown>;
      if ((w.Swiper && w.GLightbox) || attempt >= 15) {
        cancelScrollRaf = runScripts();
      } else {
        retryTimer = setTimeout(() => tryRun(attempt + 1), 40);
      }
    };
    tryRun();

    return () => {
      cancelScrollRaf?.();
      if (retryTimer) clearTimeout(retryTimer);
      container.removeEventListener("click", handleClick);
      container.removeEventListener("submit", handleFormSubmit);
      document.removeEventListener("click", handleDocClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
      window.addEventListener = origWinAdd;
      document.addEventListener = origDocAdd;
      for (const [type, listener, options] of trackedWindowListeners) {
        window.removeEventListener(type, listener, options);
      }
      for (const [type, listener, options] of trackedDocListeners) {
        document.removeEventListener(type, listener, options);
      }
      document.body.style.overflow = "";
    };
  }, [html, scripts, router]);

  return (
    <StaticPageContent
      containerRef={containerRef}
      cssMarkup={cssMarkup}
      htmlMarkup={htmlMarkup}
    />
  );
}
