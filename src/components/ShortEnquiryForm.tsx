"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import {
  LEAD_ACK_STORAGE_KEY,
  POPULAR_LOCATIONS,
  SERVICE_OPTIONS,
  normalizeIndianPhone,
  type LeadAckData,
} from "@/lib/leadConfig";
import { getAttributedPageUrl, trackEvent, trackLeadSubmission } from "@/lib/analytics";

export function ShortEnquiryForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [service, setService] = useState("");
  const [website, setWebsite] = useState("");
  const [confirmEmail, setConfirmEmail] = useState("");
  const [error, setError] = useState("");
  const [invalidField, setInvalidField] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [started, setStarted] = useState(false);

  const focusInvalid = (id: string, msg: string) => {
    setInvalidField(id);
    setError(msg);
    setTimeout(() => document.getElementById(id)?.focus(), 0);
  };

  const handleFocus = () => {
    if (started) return;
    setStarted(true);
    trackEvent("consultation_start", {
      source: "inline_form",
      form_variant: "short_4",
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    const isHoneypot = Boolean(website.trim() || confirmEmail.trim());

    if (name.trim().length < 2) {
      focusInvalid("shortName", "Please enter your full name (minimum 2 characters).");
      return;
    }
    const normalizedPhone = normalizeIndianPhone(phone);
    if (!normalizedPhone) {
      focusInvalid(
        "shortPhone",
        "Please enter a valid 10-digit Indian mobile number starting with 6–9."
      );
      return;
    }
    if (location.trim().length < 2) {
      focusInvalid("shortLocation", "Please enter your Bengaluru project location.");
      return;
    }
    if (!service) {
      focusInvalid("shortService", "Please select the interior service required.");
      return;
    }

    setInvalidField("");
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "enquiry_form",
          formVariant: "short_4",
          name: name.trim(),
          phone: normalizedPhone,
          location: location.trim(),
          service,
          website,
          _confirm_email: confirmEmail,
          pageUrl: getAttributedPageUrl() || window.location.href,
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
        source: "enquiry_form",
        name: name.trim(),
        location: location.trim(),
        propertyType: "Quick Enquiry (Unspecified)",
        service,
        budget: "Not decided",
        startDate: "Flexible / Planning",
        submittedAt: new Date().toISOString(),
      };
      try {
        sessionStorage.setItem(LEAD_ACK_STORAGE_KEY, JSON.stringify(ack));
      } catch {}

      if (!isHoneypot) {
        trackLeadSubmission({
          leadSource: "enquiry_form",
          formVariant: "short_4",
          leadRef,
          propertyType: "Quick Enquiry (Unspecified)",
          serviceRequired: service,
          budgetRange: "Not decided",
          startTimeline: "Flexible / Planning",
          location: location.trim(),
        });
      }

      router.push("/thank-you");
    } catch {
      setError("Network error while submitting. Please try again or call +91 9900091907.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      className="contact-form contact-form-qualify"
      id="shortConsultationForm"
      data-form-variant="short_4"
      onFocus={handleFocus}
      onSubmit={handleSubmit}
      noValidate
    >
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
      <input
        type="text"
        name="_confirm_email"
        value={confirmEmail}
        onChange={(e) => setConfirmEmail(e.target.value)}
        style={{ display: "none" }}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <p className="section-label" style={{ marginBottom: "18px" }}>
        Quick Studio Callback (4-Field Test Variant)
      </p>

      <div className="form-row-2">
        <div className="form-group">
          <label className="form-field-label" htmlFor="shortName">
            Name *
          </label>
          <input
            id="shortName"
            name="name"
            type="text"
            placeholder="Your full name"
            autoComplete="name"
            value={name}
            aria-invalid={invalidField === "shortName"}
            aria-describedby={invalidField === "shortName" ? "shortFormError" : undefined}
            onChange={(e) => {
              setName(e.target.value);
              setError("");
              setInvalidField("");
            }}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-field-label" htmlFor="shortPhone">
            Phone Number *
          </label>
          <input
            id="shortPhone"
            name="phone"
            type="tel"
            placeholder="+91 98765 43210"
            autoComplete="tel"
            value={phone}
            aria-invalid={invalidField === "shortPhone"}
            aria-describedby={invalidField === "shortPhone" ? "shortFormError" : undefined}
            onChange={(e) => {
              setPhone(e.target.value);
              setError("");
              setInvalidField("");
            }}
            required
          />
        </div>
      </div>

      <div className="form-row-2">
        <div className="form-group">
          <label className="form-field-label" htmlFor="shortLocation">
            Project Location *
          </label>
          <input
            id="shortLocation"
            name="location"
            type="text"
            placeholder="e.g. Whitefield, Sarjapur Road"
            autoComplete="street-address"
            list="shortLocationsList"
            value={location}
            aria-invalid={invalidField === "shortLocation"}
            aria-describedby={invalidField === "shortLocation" ? "shortFormError" : undefined}
            onChange={(e) => {
              setLocation(e.target.value);
              setError("");
              setInvalidField("");
            }}
            required
          />
          <datalist id="shortLocationsList">
            {POPULAR_LOCATIONS.map((loc) => (
              <option key={loc} value={loc} />
            ))}
          </datalist>
        </div>

        <div className="form-group">
          <label className="form-field-label" htmlFor="shortService">
            Service Required *
          </label>
          <select
            id="shortService"
            name="service"
            value={service}
            aria-invalid={invalidField === "shortService"}
            aria-describedby={invalidField === "shortService" ? "shortFormError" : undefined}
            onChange={(e) => {
              setService(e.target.value);
              setError("");
              setInvalidField("");
            }}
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

      {error ? (
        <p id="shortFormError" className="form-feedback" role="alert">
          {error}
        </p>
      ) : null}

      <div className="form-group" style={{ marginBottom: 0 }}>
        <button
          type="submit"
          className="btn-primary"
          disabled={submitting}
          style={{ width: "100%", justifyContent: "center" }}
        >
          {submitting ? "Submitting..." : "Request Quick Callback"}
          {!submitting ? <i className="fas fa-arrow-right" /> : null}
        </button>
      </div>
    </form>
  );
}

export default function ShortFormTestMount() {
  const [mountNode, setMountNode] = useState<HTMLElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("variant") !== "short") return;

    const stdForm = document.getElementById("consultationForm");
    if (!stdForm || !stdForm.parentElement) return;
    stdForm.style.display = "none";

    const host = document.createElement("div");
    host.id = "shortConsultationMount";
    stdForm.parentElement.insertBefore(host, stdForm);
    setMountNode(host);

    return () => {
      stdForm.style.display = "";
      host.remove();
    };
  }, []);

  return mountNode ? createPortal(<ShortEnquiryForm />, mountNode) : null;
}
