"use client";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
    __insigniaConsent?: boolean;
    google_tag_data?: {
      ics?: {
        entries?: Record<string, { default?: string; update?: string }>;
      };
    };
  }
}

export interface AttributionContext {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  gclid?: string;
  fbclid?: string;
  landing_page?: string;
  landing_path?: string;
  referrer_host?: string;
}

const ATTR_STORAGE_KEY = "insignia_attr_v1";
const CONSENT_STORAGE_KEY = "insignia_analytics_consent";
const firedSessionEvents = new Set<string>();

const PII_KEYS = new Set([
  "name",
  "full_name",
  "user_name",
  "customer_name",
  "phone",
  "user_phone",
  "mobile",
  "phone_number",
  "email",
  "user_email",
]);

export function hasAnalyticsConsent(): boolean {
  if (typeof window === "undefined") return false;
  if (window.__insigniaConsent === false) return false;
  try {
    const stored = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (stored === "denied" || stored === "false") return false;
  } catch {}
  try {
    const analyticsConsent = window.google_tag_data?.ics?.entries?.analytics_storage;
    if (
      analyticsConsent &&
      (analyticsConsent.update === "denied" ||
        (!analyticsConsent.update && analyticsConsent.default === "denied"))
    ) {
      return false;
    }
  } catch {}
  return true;
}

export function captureAttribution(): AttributionContext {
  if (typeof window === "undefined") return {};

  let stored: AttributionContext = {};
  try {
    const raw = window.sessionStorage.getItem(ATTR_STORAGE_KEY);
    if (raw) stored = JSON.parse(raw) as AttributionContext;
  } catch {}

  const search = new URLSearchParams(window.location.search);
  const utmKeys = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_term",
    "utm_content",
    "gclid",
    "fbclid",
  ] as const;

  const updated: AttributionContext = { ...stored };
  if (!updated.landing_page) {
    updated.landing_path = window.location.pathname || "/";
    updated.landing_page = `${window.location.pathname || "/"}${window.location.search || ""}`;
  }
  if (!updated.referrer_host && document.referrer) {
    try {
      const refUrl = new URL(document.referrer);
      if (refUrl.hostname !== window.location.hostname) {
        updated.referrer_host = refUrl.hostname;
      }
    } catch {}
  }

  for (const key of utmKeys) {
    const val = search.get(key)?.trim();
    if (val) {
      updated[key] = val.slice(0, 120);
    }
  }

  try {
    window.sessionStorage.setItem(ATTR_STORAGE_KEY, JSON.stringify(updated));
  } catch {}

  return updated;
}

export function getAttributionContext(): AttributionContext {
  return captureAttribution();
}

export function getAttributedPageUrl(): string {
  if (typeof window === "undefined") return "";
  const attr = captureAttribution();
  const url = new URL(window.location.href);
  const utmKeys = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_term",
    "utm_content",
    "gclid",
    "fbclid",
  ] as const;
  for (const k of utmKeys) {
    const val = attr[k];
    if (val && !url.searchParams.has(k)) {
      url.searchParams.set(k, val);
    }
  }
  return url.toString();
}

function sanitizeParams(
  params: Record<string, string | number | boolean | undefined>
): Record<string, string | number | boolean> {
  const cleanParams: Record<string, string | number | boolean> = {};
  for (const [k, v] of Object.entries(params)) {
    if (v === undefined || v === "") continue;
    const lowerKey = k.toLowerCase();
    if (PII_KEYS.has(lowerKey)) continue;
    if (typeof v === "string") {
      // Never send email strings or potential mobile numbers unless explicitly our own studio_phone field
      if (/@/.test(v) && lowerKey !== "page_url") continue;
      if (
        lowerKey !== "studio_phone" &&
        lowerKey !== "lead_ref" &&
        /\b[6-9]\d{9}\b/.test(v.replace(/\D/g, ""))
      ) {
        continue;
      }
    }
    cleanParams[k] = v;
  }
  return cleanParams;
}

export function trackEvent(
  eventName: string,
  params: Record<string, string | number | boolean | undefined> = {}
) {
  if (typeof window === "undefined") return;
  if (!hasAnalyticsConsent()) return;

  const attr = captureAttribution();
  const merged = sanitizeParams({
    page_path: window.location.pathname || "/",
    landing_page: attr.landing_path,
    utm_source: attr.utm_source,
    utm_medium: attr.utm_medium,
    utm_campaign: attr.utm_campaign,
    utm_term: attr.utm_term,
    utm_content: attr.utm_content,
    ...params,
  });

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...merged,
  });
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, merged);
  }
}

export function trackSessionOnce(
  dedupeKey: string,
  eventName: string,
  params: Record<string, string | number | boolean | undefined> = {}
) {
  if (typeof window === "undefined") return;
  if (!hasAnalyticsConsent()) return;
  const fullKey = `insignia_evt_${dedupeKey}`;
  if (firedSessionEvents.has(fullKey)) return;
  try {
    if (window.sessionStorage.getItem(fullKey) === "1") {
      firedSessionEvents.add(fullKey);
      return;
    }
    window.sessionStorage.setItem(fullKey, "1");
  } catch {}
  firedSessionEvents.add(fullKey);
  trackEvent(eventName, params);
}

export function trackLeadSubmission(params: {
  leadSource: "enquiry_form" | "book_consultation" | "cost_calculator";
  leadRef: string;
  formVariant?: "standard_7" | "short_4" | "calculator_2step";
  propertyType?: string;
  serviceRequired?: string;
  budgetRange?: string;
  startTimeline?: string;
  location?: string;
  calculatorType?: string;
  estimateRange?: string;
}) {
  if (typeof window === "undefined" || !params.leadRef) return;
  const convKey = `insignia_conv_${params.leadRef}`;
  if (firedSessionEvents.has(convKey)) return;
  try {
    if (window.sessionStorage.getItem(convKey) === "1") {
      firedSessionEvents.add(convKey);
      return;
    }
    window.sessionStorage.setItem(convKey, "1");
  } catch {}
  firedSessionEvents.add(convKey);

  // Zero PII (no name, phone, email) is sent to GA4 / GTM / Pixels
  const eventPayload = {
    lead_source: params.leadSource,
    form_variant:
      params.formVariant ||
      (params.leadSource === "cost_calculator" ? "calculator_2step" : "standard_7"),
    lead_ref: params.leadRef,
    property_type: params.propertyType,
    service_required: params.serviceRequired,
    budget_range: params.budgetRange,
    start_timeline: params.startTimeline,
    project_area: params.location,
    calculator_type: params.calculatorType,
    estimate_range: params.estimateRange,
  };

  trackEvent("generate_lead", eventPayload);
  trackEvent("form_submit_success", eventPayload);
}

export function trackCalculatorComplete(params: {
  leadRef: string;
  calculatorType: string;
  bhk: string;
  tier: string;
  estimateRange: string;
  location?: string;
}) {
  if (typeof window === "undefined" || !params.leadRef) return;
  trackSessionOnce(`calc_done_${params.leadRef}`, "calculator_complete", {
    lead_ref: params.leadRef,
    calculator_type: params.calculatorType,
    property_type: params.bhk,
    finish_tier: params.tier,
    estimate_range: params.estimateRange,
    project_area: params.location,
  });
}
