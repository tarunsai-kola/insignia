"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

interface PageRendererProps {
  html: string;
  css?: string;
  scripts?: string[];
}

export default function PageRenderer({
  html,
  css,
  scripts = [],
}: PageRendererProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const [pageReady, setPageReady] = useState(false);

  useEffect(() => {
    setPageReady(false);
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;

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
        const t = setTimeout(() => {
          if (!cancelled) setPageReady(true);
        }, 50);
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

      const safetyTimer = setTimeout(() => {
        if (!cancelled) setPageReady(true);
      }, 200);

      Promise.all(criticalImgs.map(waitOne)).then(() => {
        clearTimeout(safetyTimer);
        if (!cancelled) setPageReady(true);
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

    const handleClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest("a");
      if (!anchor) return;
      if (
        anchor.target === "_blank" ||
        anchor.hasAttribute("download") ||
        anchor.classList.contains("glightbox")
      ) {
        return;
      }
      const href = anchor.getAttribute("href");
      if (!href) return;
      if (
        href.startsWith("http://") ||
        href.startsWith("https://") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        href.startsWith("javascript:")
      ) {
        return;
      }
      if (href.startsWith("#")) {
        const el = document.querySelector(href);
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: "smooth" });
        }
        return;
      }
      if (anchor.classList.contains("calc-trigger") && window.innerWidth <= 1024) {
        const sub = anchor.nextElementSibling;
        if (sub && !sub.classList.contains("show")) {
          e.preventDefault();
          sub.classList.add("show");
          anchor.classList.add("expanded");
          return;
        }
      }
      if (href.startsWith("/cost-calculator")) {
        e.preventDefault();
        document.body.style.overflow = "";
        const navLinksEl = document.getElementById("navLinks");
        const navToggleEl = document.getElementById("navToggle");
        navLinksEl?.classList.remove("open");
        const icon = navToggleEl?.querySelector("i");
        if (icon) {
          icon.classList.add("fa-bars");
          icon.classList.remove("fa-times");
        }
        document.querySelectorAll(".calc-sub-dropdown").forEach((el) => el.classList.remove("show"));
        const q = href.split("?")[1] || "";
        const typeParam = new URLSearchParams(q).get("type") || "home";
        window.dispatchEvent(
          new CustomEvent("open-cost-calculator", { detail: { type: typeParam } })
        );
        return;
      }
      if (href.startsWith("/")) {
        e.preventDefault();
        document.body.style.overflow = "";
        router.push(href);
      }
    };

    container.addEventListener("click", handleClick);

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

      const syncVisibility = () => {
        const navEl = document.getElementById("mainNav");
        if (navEl) {
          if (window.scrollY > 80) navEl.classList.add("scrolled");
          else navEl.classList.remove("scrolled");
        }
        const vh = window.innerHeight || 900;
        document
          .querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-scale")
          .forEach((el) => {
            const r = el.getBoundingClientRect();
            if (r.top < vh + 350) el.classList.add("visible");
          });
        document.querySelectorAll(".why-frame").forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.top < vh + 350) el.classList.add("is-visible");
        });
      };

      syncVisibility();
      origWinAdd("scroll", syncVisibility, { passive: true });
      trackedWindowListeners.push(["scroll", syncVisibility, { passive: true }]);
    };

    let retryTimer: ReturnType<typeof setTimeout> | null = null;
    const tryRun = (attempt = 0) => {
      const w = window as unknown as Record<string, unknown>;
      if ((w.Swiper && w.GLightbox) || attempt >= 15) {
        runScripts();
      } else {
        retryTimer = setTimeout(() => tryRun(attempt + 1), 40);
      }
    };
    tryRun();

    return () => {
      cancelled = true;
      cancelWait?.();
      if (retryTimer) clearTimeout(retryTimer);
      container.removeEventListener("click", handleClick);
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
        className={`page-ready-curtain${pageReady ? " is-ready" : ""}`}
        aria-hidden={pageReady}
      >
        <img src="/images/blacklogo.png" alt="Insignia Living" className="curtain-logo" />
        <div className="curtain-bar">
          <span />
        </div>
      </div>
      {css ? (
        <style
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: css }}
        />
      ) : null}
      <div
        ref={containerRef}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </>
  );
}
