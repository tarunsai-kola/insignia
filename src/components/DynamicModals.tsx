"use client";

import dynamic from "next/dynamic";
import React, { useEffect, useState } from "react";

const LazyBookConsultationModal = dynamic(
  () => import("@/components/BookConsultationModal"),
  { ssr: false }
);

const LazyCostCalculatorModal = dynamic(
  () => import("@/components/CostCalculatorModal"),
  { ssr: false }
);

declare global {
  interface Window {
    __pendingConsultOpen?: boolean;
    __pendingCalcOpen?: { type?: string; bhk?: string } | null;
  }
}

export default function DynamicModals() {
  const [loadBook, setLoadBook] = useState(false);
  const [loadCalc, setLoadCalc] = useState(false);

  useEffect(() => {
    const triggerBook = () => {
      window.__pendingConsultOpen = true;
      setLoadBook(true);
    };
    const triggerCalc = (e: Event) => {
      const detail = (e as CustomEvent<{ type?: string; bhk?: string }>).detail || {};
      window.__pendingCalcOpen = detail;
      setLoadCalc(true);
    };

    window.addEventListener("open-book-consultation", triggerBook);
    window.addEventListener("open-cost-calculator", triggerCalc);

    // Preload gently on idle after FCP/LCP so opening modal feels instantaneous
    const w = window as unknown as {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    };
    let tId: ReturnType<typeof setTimeout> | null = null;
    if (typeof w.requestIdleCallback === "function") {
      w.requestIdleCallback(
        () => {
          setLoadBook(true);
          setLoadCalc(true);
        },
        { timeout: 3500 }
      );
    } else {
      tId = setTimeout(() => {
        setLoadBook(true);
        setLoadCalc(true);
      }, 2800);
    }

    return () => {
      window.removeEventListener("open-book-consultation", triggerBook);
      window.removeEventListener("open-cost-calculator", triggerCalc);
      if (tId) clearTimeout(tId);
    };
  }, []);

  return (
    <>
      {loadBook ? <LazyBookConsultationModal /> : null}
      {loadCalc ? <LazyCostCalculatorModal /> : null}
    </>
  );
}
