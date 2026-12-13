"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CostCalculatorForm, type CalcType } from "@/components/CostCalculatorModal";

function CostCalculatorPageInner() {
  const searchParams = useSearchParams();
  const rawType = searchParams.get("type");
  const initialType: CalcType =
    rawType === "kitchen" || rawType === "wardrobe" ? rawType : "home";

  return (
    <main className="cc-standalone-page">
      <div className="cc-standalone-top">
        <Link href="/" className="cc-back-home">
          &larr; Back to Insignia Living
        </Link>
      </div>
      <div className="cc-standalone-card">
        <CostCalculatorForm initialType={initialType} />
      </div>
    </main>
  );
}

export default function CostCalculatorPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "#f5efe6" }} />}>
      <CostCalculatorPageInner />
    </Suspense>
  );
}
