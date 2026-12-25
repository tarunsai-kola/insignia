"use client";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(
  eventName: string,
  params: Record<string, string | number | boolean | undefined> = {}
) {
  if (typeof window === "undefined") return;
  const cleanParams: Record<string, string | number | boolean> = {};
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== "") {
      cleanParams[k] = v;
    }
  }
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...cleanParams,
  });
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, cleanParams);
  }
}

export function trackLeadSubmission(params: {
  leadSource: "enquiry_form" | "book_consultation" | "cost_calculator";
  leadRef: string;
  propertyType?: string;
  serviceRequired?: string;
  budgetRange?: string;
  startTimeline?: string;
  location?: string;
  calculatorType?: string;
}) {
  // Never pass PII (name, phone, email) to Google Analytics / dataLayer
  trackEvent("generate_lead", {
    lead_source: params.leadSource,
    lead_ref: params.leadRef,
    property_type: params.propertyType,
    service_required: params.serviceRequired,
    budget_range: params.budgetRange,
    start_timeline: params.startTimeline,
    project_location: params.location,
    calculator_type: params.calculatorType,
    page_path: typeof window !== "undefined" ? window.location.pathname : "",
  });
}
