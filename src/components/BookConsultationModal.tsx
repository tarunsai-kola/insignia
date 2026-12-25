"use client";

import React, { useEffect, useState } from "react";

const POPULAR_LOCATIONS = [
  "Whitefield",
  "Indiranagar",
  "Koramangala",
  "Sarjapur Road",
  "Jayanagar",
];

function normalizeIndianPhone(raw: string): string | null {
  let digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith("0")) {
    digits = digits.slice(1);
  }
  if (digits.length !== 10 || !/^[6-9][0-9]{9}$/.test(digits)) {
    return null;
  }
  return `+91 ${digits}`;
}

export default function BookConsultationModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const closeModal = () => {
    setIsOpen(false);
    setSubmitted(false);
    setSubmitting(false);
    setError("");
    setName("");
    setPhone("");
    setLocation("");
  };

  useEffect(() => {
    const onOpen = () => {
      setSubmitted(false);
      setError("");
      setIsOpen(true);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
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

  const handleSubmit = async (e: React.FormEvent) => {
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
    if (!location.trim() || location.trim().length < 2) {
      setError("Please enter or select your property location.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "book_consultation",
          name: name.trim(),
          phone: normalizedPhone,
          location: location.trim(),
          pageUrl: typeof window !== "undefined" ? window.location.href : "",
        }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!res.ok || !data?.ok) {
        setError(data?.error || "Unable to submit right now. Please try again.");
        return;
      }
      setSubmitted(true);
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

      <div className="bc-dialog">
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

          {!submitted ? (
            <>
              <div className="bc-form-header">
                <p className="bc-form-eyebrow">Private Design Studio</p>
                <h3>Book Consultation</h3>
                <p className="bc-form-sub">
                  Share your details and our architectural team will reach out promptly.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="bc-form" noValidate>
                <div className="bc-field">
                  <label htmlFor="bcName">Name</label>
                  <input
                    id="bcName"
                    type="text"
                    placeholder="Your Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoFocus
                    required
                  />
                </div>

                <div className="bc-field">
                  <label htmlFor="bcPhone">Phone Number</label>
                  <input
                    id="bcPhone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>

                <div className="bc-field">
                  <label htmlFor="bcLocation">Location</label>
                  <input
                    id="bcLocation"
                    type="text"
                    placeholder="e.g. Whitefield, Indiranagar, Koramangala"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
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

                {error ? <p className="bc-error">{error}</p> : null}

                <button type="submit" className="bc-enter-btn" disabled={submitting}>
                  <span>{submitting ? "Submitting..." : "Enter"}</span>
                  {!submitting ? <i className="fas fa-arrow-right" /> : null}
                </button>
              </form>
            </>
          ) : (
            <div className="bc-success">
              <div className="bc-success-icon">
                <i className="fas fa-check" />
              </div>
              <p className="bc-form-eyebrow">Consultation Confirmed</p>
              <h3>Thank you{name.trim() ? `, ${name.trim()}` : ""}!</h3>
              <p className="bc-success-headline">
                Our team will connect you in 6 hours.
              </p>
              <div className="bc-success-meta">
                <span>
                  <i className="fas fa-phone-alt" /> {phone}
                </span>
                <span>
                  <i className="fas fa-map-marker-alt" /> {location}
                </span>
              </div>
              <button type="button" className="bc-enter-btn" onClick={closeModal}>
                <span>Done</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
