"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  LEAD_ACK_STORAGE_KEY,
  normalizeIndianPhone,
  type LeadAckData,
} from "@/lib/leadConfig";
import { trackLeadSubmission } from "@/lib/analytics";

export type CalcType = "home" | "kitchen" | "wardrobe";

const CALC_LABELS: Record<CalcType, string> = {
  home: "Home Interior Cost Calculator",
  kitchen: "Modular Kitchen Cost Calculator",
  wardrobe: "Wardrobe Cost Calculator",
};

const BHK_OPTIONS = ["1 BHK", "2 BHK", "3 BHK", "4 BHK", "4+ BHK / Villa"];
const TIER_OPTIONS = [
  { id: "essential", label: "Essential", mult: 1 },
  { id: "signature", label: "Signature Luxury", mult: 1.4 },
  { id: "italian", label: "Bespoke Italian", mult: 1.85 },
];
const QUICK_LOCATIONS = [
  "Whitefield",
  "Indiranagar",
  "Koramangala",
  "Sarjapur Road",
  "Jayanagar",
  "Hebbal",
];

function getEstimateRange(type: CalcType, bhk: string, tierId: string): string {
  const bhkIdx = Math.max(0, BHK_OPTIONS.indexOf(bhk));
  const tier = TIER_OPTIONS.find((t) => t.id === tierId) || TIER_OPTIONS[1];

  const baseRanges: Record<CalcType, Array<[number, number]>> = {
    home: [
      [5.5, 8.5],
      [9.5, 14.5],
      [14.0, 22.0],
      [21.0, 34.0],
      [32.0, 55.0],
    ],
    kitchen: [
      [2.2, 3.6],
      [3.2, 5.2],
      [4.5, 7.5],
      [6.5, 10.5],
      [8.5, 14.0],
    ],
    wardrobe: [
      [1.4, 2.4],
      [2.6, 4.2],
      [4.0, 6.8],
      [5.8, 9.5],
      [8.0, 13.5],
    ],
  };

  const [lo, hi] = baseRanges[type][bhkIdx] || baseRanges[type][2];
  const loVal = (lo * tier.mult).toFixed(1).replace(/\.0$/, "");
  const hiVal = (hi * tier.mult).toFixed(1).replace(/\.0$/, "");
  return `₹${loVal}L – ₹${hiVal}L`;
}

export function CostCalculatorForm({
  initialType = "home",
  onClose,
}: {
  initialType?: CalcType;
  onClose?: () => void;
}) {
  const router = useRouter();
  const [calcType, setCalcType] = useState<CalcType>(initialType);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [bhk, setBhk] = useState<string>("3 BHK");
  const [tier, setTier] = useState<string>("signature");
  const [location, setLocation] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [submitting, setSubmitting] = useState<boolean>(false);

  useEffect(() => {
    setCalcType(initialType);
  }, [initialType]);

  const handleStep1Next = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bhk) {
      setError("Please select your BHK configuration.");
      return;
    }
    if (!location.trim() || location.trim().length < 2) {
      setError("Please enter or select your property location.");
      return;
    }
    setError("");
    setStep(2);
  };

  const handleStep2Submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    if (!name.trim() || name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    const normalizedPhone = normalizeIndianPhone(phone);
    if (!normalizedPhone) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      const calcTypeLabel =
        calcType === "home"
          ? "Home Interior"
          : calcType === "kitchen"
          ? "Modular Kitchen"
          : "Wardrobe";
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "cost_calculator",
          calculatorType: calcTypeLabel,
          bhk,
          tier: tierLabel,
          location: location.trim(),
          name: name.trim(),
          phone: normalizedPhone,
          estimate,
          pageUrl: typeof window !== "undefined" ? window.location.href : "",
        }),
      });
      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        leadRef?: string;
        error?: string;
      } | null;
      if (!res.ok || !data?.ok) {
        setError(data?.error || "Unable to submit right now. Please try again.");
        return;
      }
      const leadRef = data.leadRef || `INL-${Date.now().toString(36).toUpperCase().slice(-6)}`;
      const ack: LeadAckData = {
        leadRef,
        source: "cost_calculator",
        name: name.trim(),
        location: location.trim(),
        propertyType: bhk,
        service: calcTypeLabel,
        calculatorType: calcTypeLabel,
        estimate,
        submittedAt: new Date().toISOString(),
      };
      try {
        sessionStorage.setItem(LEAD_ACK_STORAGE_KEY, JSON.stringify(ack));
      } catch {}
      trackLeadSubmission({
        leadSource: "cost_calculator",
        leadRef,
        propertyType: bhk,
        serviceRequired: calcTypeLabel,
        location: location.trim(),
        calculatorType: calcTypeLabel,
      });
      onClose?.();
      router.push("/thank-you");
    } catch {
      setError("Network error while submitting. Please try again or call +91 9900091907.");
    } finally {
      setSubmitting(false);
    }
  };

  const resetAll = () => {
    setStep(1);
    setError("");
  };

  const estimate = getEstimateRange(calcType, bhk, tier);
  const tierLabel = TIER_OPTIONS.find((t) => t.id === tier)?.label || "Signature Luxury";

  return (
    <div className="cc-box">
      <div className="cc-header">
        <div>
          <span className="cc-eyebrow">Insignia Living Estimator</span>
          <h2 className="cc-title">{CALC_LABELS[calcType]}</h2>
        </div>
        {onClose ? (
          <button
            type="button"
            className="cc-close"
            onClick={onClose}
            aria-label="Close calculator"
          >
            &times;
          </button>
        ) : null}
      </div>

      {/* Calculator Type Tabs */}
      {step !== 3 && (
        <div className="cc-type-tabs" role="tablist">
          {(["home", "kitchen", "wardrobe"] as CalcType[]).map((t) => (
            <button
              key={t}
              type="button"
              className={`cc-type-tab${calcType === t ? " active" : ""}`}
              onClick={() => setCalcType(t)}
            >
              {t === "home"
                ? "Home Interior"
                : t === "kitchen"
                ? "Modular Kitchen"
                : "Wardrobe"}
            </button>
          ))}
        </div>
      )}

      {/* Progress */}
      <div className="cc-progress">
        <span className={step >= 1 ? "active" : ""}>1. BHK &amp; Location</span>
        <span className={step >= 2 ? "active" : ""}>2. Contact Number</span>
        <span className={step >= 3 ? "active" : ""}>3. Estimate</span>
      </div>

      {step === 1 && (
        <form onSubmit={handleStep1Next} className="cc-form">
          <div className="cc-field">
            <label className="cc-label">Select Your BHK / Residence Type</label>
            <div className="cc-chips">
              {BHK_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  className={`cc-chip${bhk === opt ? " active" : ""}`}
                  onClick={() => setBhk(opt)}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div className="cc-field">
            <label className="cc-label">Finish &amp; Material Tier</label>
            <div className="cc-chips">
              {TIER_OPTIONS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`cc-chip${tier === t.id ? " active" : ""}`}
                  onClick={() => setTier(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="cc-field">
            <label className="cc-label" htmlFor="ccLocationInput">
              Property Location
            </label>
            <input
              id="ccLocationInput"
              type="text"
              className="cc-input"
              placeholder="e.g., Whitefield, Bengaluru"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
            <div className="cc-quick-locs">
              {QUICK_LOCATIONS.map((loc) => (
                <button
                  key={loc}
                  type="button"
                  className={`cc-mini-chip${location === loc ? " active" : ""}`}
                  onClick={() => setLocation(loc)}
                >
                  {loc}
                </button>
              ))}
            </div>
          </div>

          {error ? <p className="cc-error">{error}</p> : null}

          <button type="submit" className="cc-submit-btn">
            Next &rarr;
          </button>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={handleStep2Submit} className="cc-form">
          <div className="cc-summary-pill">
            <span>
              <strong>{bhk}</strong> &bull; {location} &bull; {tierLabel}
            </span>
            <button
              type="button"
              className="cc-back-link"
              onClick={() => {
                setError("");
                setStep(1);
              }}
            >
              Edit
            </button>
          </div>

          <div className="cc-field">
            <label className="cc-label" htmlFor="ccNameInput">
              Your Name
            </label>
            <input
              id="ccNameInput"
              type="text"
              className="cc-input"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              autoFocus
            />
          </div>

          <div className="cc-field">
            <label className="cc-label" htmlFor="ccPhoneInput">
              Phone Number (+91)
            </label>
            <input
              id="ccPhoneInput"
              type="tel"
              className="cc-input"
              placeholder="Enter 10-digit mobile number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>

          {error ? <p className="cc-error">{error}</p> : null}

          <div className="cc-step2-actions">
            <button
              type="button"
              className="cc-secondary-btn"
              disabled={submitting}
              onClick={() => {
                setError("");
                setStep(1);
              }}
            >
              &larr; Back
            </button>
            <button type="submit" className="cc-submit-btn" disabled={submitting}>
              {submitting ? "Submitting..." : "Get Estimate & Submit"}
            </button>
          </div>
        </form>
      )}

      {step === 3 && (
        <div className="cc-success">
          <div className="cc-success-icon">
            <i className="fas fa-check" />
          </div>
          <h3>Thank you{name.trim() ? `, ${name.trim()}` : ""}!</h3>
          <p className="cc-success-msg">
            Our design &amp; estimation team will get back to you shortly on{" "}
            <strong>{phone}</strong>.
          </p>

          <div className="cc-estimate-card">
            <span className="cc-est-label">
              Indicative {tierLabel} Range ({bhk} &bull; {location})
            </span>
            <div className="cc-est-value">{estimate}</div>
          </div>

          <div className="cc-success-actions">
            {onClose ? (
              <button type="button" className="cc-submit-btn" onClick={onClose}>
                Done
              </button>
            ) : (
              <Link href="/portfolio" className="cc-submit-btn">
                Explore Portfolio
              </Link>
            )}
            <button type="button" className="cc-secondary-btn" onClick={resetAll}>
              Recalculate
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function CostCalculatorModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [calcType, setCalcType] = useState<CalcType>("home");

  useEffect(() => {
    const onOpen = (e: Event) => {
      const detail = (e as CustomEvent<{ type?: CalcType }>).detail;
      if (detail?.type) setCalcType(detail.type);
      setIsOpen(true);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("open-cost-calculator", onOpen);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("open-cost-calculator", onOpen);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  if (!isOpen) return null;

  return (
    <div
      className="cc-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Cost Calculator"
      onClick={(e) => {
        if (e.target === e.currentTarget) setIsOpen(false);
      }}
    >
      <div className="cc-modal-wrap">
        <CostCalculatorForm
          initialType={calcType}
          onClose={() => setIsOpen(false)}
        />
      </div>
    </div>
  );
}
