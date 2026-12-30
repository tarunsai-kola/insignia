"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  BUDGET_RANGES,
  LEAD_ACK_STORAGE_KEY,
  POPULAR_LOCATIONS,
  PROPERTY_TYPES,
  SERVICE_OPTIONS,
  START_TIMELINES,
  normalizeIndianPhone,
  type LeadAckData,
} from "@/lib/leadConfig";
import { getAttributedPageUrl, trackLeadSubmission } from "@/lib/analytics";

export default function BookConsultationModal() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [service, setService] = useState("");
  const [budget, setBudget] = useState("");
  const [startDate, setStartDate] = useState("");
  const [website, setWebsite] = useState("");
  const [error, setError] = useState("");
  const [invalidField, setInvalidField] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const resetForm = () => {
    setError("");
    setInvalidField("");
    setSubmitting(false);
    setName("");
    setPhone("");
    setLocation("");
    setPropertyType("");
    setService("");
    setBudget("");
    setStartDate("");
    setWebsite("");
  };

  const closeModal = () => {
    setIsOpen(false);
    resetForm();
  };

  useEffect(() => {
    const onOpen = () => {
      window.__pendingConsultOpen = false;
      setError("");
      setIsOpen(true);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    if (window.__pendingConsultOpen) {
      onOpen();
    }
    window.addEventListener("open-book-consultation", onOpen);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("open-book-consultation", onOpen);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  const focusField = (id: string, msg: string) => {
    setInvalidField(id);
    setError(msg);
    setTimeout(() => document.getElementById(id)?.focus(), 0);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    if (!name.trim() || name.trim().length < 2) {
      focusField("bcName", "Please enter your full name (minimum 2 characters).");
      return;
    }
    const normalizedPhone = normalizeIndianPhone(phone);
    if (!normalizedPhone) {
      focusField("bcPhone", "Please enter a valid 10-digit Indian mobile number starting with 6–9.");
      return;
    }
    if (!location.trim() || location.trim().length < 2) {
      focusField("bcLocation", "Please enter or select your Bengaluru project location.");
      return;
    }
    if (!propertyType) {
      focusField("bcPropertyType", "Please select your property type.");
      return;
    }
    if (!service) {
      focusField("bcService", "Please select the interior service required.");
      return;
    }
    if (!budget) {
      focusField("bcBudget", "Please select your approximate project budget.");
      return;
    }
    if (!startDate) {
      focusField("bcStartDate", "Please select your expected project start date.");
      return;
    }

    setInvalidField("");
    setError("");
    setSubmitting(true);
    const isHoneypot = Boolean(website.trim());
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "book_consultation",
          formVariant: "standard_7",
          name: name.trim(),
          phone: normalizedPhone,
          location: location.trim(),
          propertyType,
          service,
          budget,
          startDate,
          website,
          pageUrl: getAttributedPageUrl() || (typeof window !== "undefined" ? window.location.href : ""),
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
        source: "book_consultation",
        name: name.trim(),
        location: location.trim(),
        propertyType,
        service,
        budget,
        startDate,
        submittedAt: new Date().toISOString(),
      };
      try {
        sessionStorage.setItem(LEAD_ACK_STORAGE_KEY, JSON.stringify(ack));
      } catch {}

      if (!isHoneypot) {
        trackLeadSubmission({
          leadSource: "book_consultation",
          formVariant: "standard_7",
          leadRef,
          propertyType,
          serviceRequired: service,
          budgetRange: budget,
          startTimeline: startDate,
          location: location.trim(),
        });
      }

      closeModal();
      router.push("/thank-you");
    } catch {
      setError("Network error while submitting. Please try again or call +91 9900091907.");
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="bc-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Book Consultation"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeModal();
      }}
    >
      <div className="bc-bg-image" aria-hidden="true">
        <img
          src="/images/veracasa-hero-hq.webp"
          alt=""
          loading="eager"
          decoding="async"
        />
      </div>
      <div className="bc-bg-scrim" aria-hidden="true" />

      <div className="bc-dialog bc-dialog-wide">
        <div className="bc-media-pane">
          <img
            src="/images/veracasa-hero-hq.webp"
            alt="Insignia Living Bespoke Interior Studio"
            loading="eager"
            decoding="async"
          />
          <div className="bc-media-overlay" />
          <div className="bc-media-caption">
            <span className="bc-media-eyebrow">Insignia Living &bull; Bangalore</span>
            <h2>Architectural Living, Tailored to You</h2>
            <p>
              Dedicated design partners, European modular systems, and precision 45-day handover.
            </p>
          </div>
        </div>

        <div className="bc-form-pane">
          <button
            type="button"
            className="bc-close-btn"
            aria-label="Close consultation modal"
            onClick={closeModal}
          >
            &times;
          </button>

          <div className="bc-form-header">
            <p className="bc-form-eyebrow">Private Design Studio</p>
            <h3>Book Consultation</h3>
            <p className="bc-form-sub">
              Quick project brief so the right senior designer connects with you within 6 hours.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="bc-form" noValidate>
            <input
              type="text"
              name="website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              style={{ display: "none" }}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            <div className="bc-row-2">
              <div className="bc-field">
                <label htmlFor="bcName">Name *</label>
                <input
                  id="bcName"
                  name="name"
                  type="text"
                  placeholder="Your Full Name"
                  autoComplete="name"
                  value={name}
                  aria-invalid={invalidField === "bcName"}
                  aria-describedby={invalidField === "bcName" ? "bcFormError" : undefined}
                  onChange={(e) => { setName(e.target.value); setError(""); setInvalidField(""); }}
                  autoFocus
                  required
                />
              </div>

              <div className="bc-field">
                <label htmlFor="bcPhone">Phone Number *</label>
                <input
                  id="bcPhone"
                  name="phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                  autoComplete="tel"
                  value={phone}
                  aria-invalid={invalidField === "bcPhone"}
                  aria-describedby={invalidField === "bcPhone" ? "bcFormError" : undefined}
                  onChange={(e) => { setPhone(e.target.value); setError(""); setInvalidField(""); }}
                  required
                />
              </div>
            </div>

            <div className="bc-field">
              <label htmlFor="bcLocation">Project Location *</label>
              <input
                id="bcLocation"
                name="location"
                type="text"
                placeholder="e.g. Whitefield, Indiranagar, Koramangala"
                autoComplete="street-address"
                value={location}
                aria-invalid={invalidField === "bcLocation"}
                aria-describedby={invalidField === "bcLocation" ? "bcFormError" : undefined}
                onChange={(e) => { setLocation(e.target.value); setError(""); setInvalidField(""); }}
                required
              />
              <div className="bc-chips">
                {POPULAR_LOCATIONS.map((loc) => (
                  <button
                    key={loc}
                    type="button"
                    className={`bc-chip${location === loc ? " active" : ""}`}
                    onClick={() => setLocation(loc)}
                  >
                    {loc}
                  </button>
                ))}
              </div>
            </div>

            <div className="bc-row-2">
              <div className="bc-field">
                <label htmlFor="bcPropertyType">Property Type *</label>
                  <select
                  id="bcPropertyType"
                  name="propertyType"
                  value={propertyType}
                  aria-invalid={invalidField === "bcPropertyType"}
                  aria-describedby={invalidField === "bcPropertyType" ? "bcFormError" : undefined}
                  onChange={(e) => { setPropertyType(e.target.value); setError(""); setInvalidField(""); }}
                  required
                >
                  <option value="" disabled>
                    Select property
                  </option>
                  {PROPERTY_TYPES.map((pt) => (
                    <option key={pt} value={pt}>
                      {pt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="bc-field">
                <label htmlFor="bcService">Service Required *</label>
                <select
                  id="bcService"
                  name="service"
                  value={service}
                  aria-invalid={invalidField === "bcService"}
                  aria-describedby={invalidField === "bcService" ? "bcFormError" : undefined}
                  onChange={(e) => { setService(e.target.value); setError(""); setInvalidField(""); }}
                  required
                >
                  <option value="" disabled>
                    Select service
                  </option>
                  {SERVICE_OPTIONS.map((svc) => (
                    <option key={svc} value={svc}>
                      {svc}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="bc-row-2">
              <div className="bc-field">
                <label htmlFor="bcBudget">Project Budget *</label>
                <select
                  id="bcBudget"
                  name="budget"
                  value={budget}
                  aria-invalid={invalidField === "bcBudget"}
                  aria-describedby={invalidField === "bcBudget" ? "bcFormError" : undefined}
                  onChange={(e) => { setBudget(e.target.value); setError(""); setInvalidField(""); }}
                  required
                >
                  <option value="" disabled>
                    Select budget
                  </option>
                  {BUDGET_RANGES.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div className="bc-field">
                <label htmlFor="bcStartDate">Expected Start *</label>
                <select
                  id="bcStartDate"
                  name="startDate"
                  value={startDate}
                  aria-invalid={invalidField === "bcStartDate"}
                  aria-describedby={invalidField === "bcStartDate" ? "bcFormError" : undefined}
                  onChange={(e) => { setStartDate(e.target.value); setError(""); setInvalidField(""); }}
                  required
                >
                  <option value="" disabled>
                    Select timeline
                  </option>
                  {START_TIMELINES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <p className="bc-note">
              Budget selections are qualification ranges only — tailored quotes follow your site study.
            </p>

            {error ? <p id="bcFormError" className="bc-error" role="alert">{error}</p> : null}

            <button type="submit" className="bc-enter-btn" disabled={submitting}>
              <span>{submitting ? "Submitting..." : "Book Private Consultation"}</span>
              {!submitting ? <i className="fas fa-arrow-right" /> : null}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
