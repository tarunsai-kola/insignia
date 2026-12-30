import React from "react";
import Link from "next/link";
import { CostCalculatorForm } from "@/components/CostCalculatorModal";

export default function CostCalculatorPage() {
  return (
    <main id="main-content" className="cc-standalone-page">
      <div className="cc-standalone-top">
        <nav className="seo-breadcrumb" aria-label="Breadcrumb" style={{ marginBottom: "8px" }}>
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Cost Calculator</span>
        </nav>
        <Link href="/" className="cc-back-home">
          &larr; Back to Insignia Living
        </Link>
      </div>
      <div className="cc-standalone-card">
        <CostCalculatorForm initialType="home" syncTypeFromUrl headingAs="h1" />
      </div>
    </main>
  );
}
