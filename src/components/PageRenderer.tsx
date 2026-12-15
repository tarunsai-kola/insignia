"use client";

import React, { memo, useEffect, useMemo, useRef } from "react";
import { useRouter } from "next/navigation";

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
  const curtainRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const cssMarkup = useMemo(() => (css ? { __html: css } : null), [css]);
  const htmlMarkup = useMemo(() => ({ __html: html }), [html]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const curtain = curtainRef.current;
    if (curtain) {
      curtain.classList.remove("is-ready");
      curtain.setAttribute("aria-hidden", "false");
    }

    let cancelled = false;

    const markReady = () => {
      if (cancelled) return;
      const el = curtainRef.current;
      if (el) {
        el.classList.add("is-ready");
        el.setAttribute("aria-hidden", "true");
      }
    };

    // Fast readiness check (50ms-150ms max) for critical hero/logo images
    const waitForCriticalImages = () => {
      const criticalImgs = Array.from(
        container.querySelectorAll<HTMLImageElement>('img[data-critical="true"]')
      ).filter((img) => {
        const style = window.getComputedStyle(img);
        if (style.display === "none" || style.visibility === "hidden") return false;
        let p: HTMLElement | null = img.parentElement;
        while (p && p !== container) {
          if (window.getComputedStyle(p).display === "none") return false;
          p = p.parentElement;
        }
        return true;
      });

      if (!criticalImgs.length || criticalImgs.every((img) => img.complete)) {
        const t = setTimeout(markReady, 50);
        return () => clearTimeout(t);
      }

      const waitOne = (img: HTMLImageElement) =>
        new Promise<void>((resolve) => {
          if (img.complete) {
            resolve();
          } else {
            img.addEventListener("load", () => resolve(), { once: true });
            img.addEventListener("error", () => resolve(), { once: true });
          }
        });

      const safetyTimer = setTimeout(markReady, 200);

      Promise.all(criticalImgs.map(waitOne)).then(() => {
        clearTimeout(safetyTimer);
        markReady();
      });

      return () => clearTimeout(safetyTimer);
    };

    const cancelWait = waitForCriticalImages();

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

    container.addEventListener("click", handleClick);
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
      cancelled = true;
      cancelWait?.();
      cancelScrollRaf?.();
      if (retryTimer) clearTimeout(retryTimer);
      container.removeEventListener("click", handleClick);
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
    <>
      <div
        ref={curtainRef}
        className="page-ready-curtain"
        aria-hidden={false}
      >
        <img src="/images/blacklogo.png" alt="Insignia Living" className="curtain-logo" />
        <div className="curtain-bar">
          <span />
        </div>
      </div>
      <StaticPageContent
        containerRef={containerRef}
        cssMarkup={cssMarkup}
        htmlMarkup={htmlMarkup}
      />
    </>
  );
}
