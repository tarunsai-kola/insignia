"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  LEAD_ACK_STORAGE_KEY,
  PRIMARY_PHONE_DISPLAY,
  PRIMARY_PHONE_TEL,
  buildWhatsAppUrl,
  type LeadAckData,
} from "@/lib/leadConfig";
import { trackEvent } from "@/lib/analytics";

export default function ThankYouClient() {
  const [ack, setAck] = useState<LeadAckData | null>(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(LEAD_ACK_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as LeadAckData;
        setAck(parsed);
        const flagKey = `insignia_ty_tracked_${parsed.leadRef}`;
        if (!sessionStorage.getItem(flagKey)) {
          trackEvent("thank_you_page_view", {
            lead_source: parsed.source,
            lead_ref: parsed.leadRef,
            property_type: parsed.propertyType,
            service_required: parsed.service,
            budget_range: parsed.budget,
          });
          sessionStorage.setItem(flagKey, "1");
        }
      }
    } catch {}
  }, []);

  const waMessage = ack
    ? [
        `Hi Insignia Living, I just submitted an enquiry (Ref: ${ack.leadRef}).`,
        ack.propertyType ? `Property: ${ack.propertyType}` : "",
        ack.service ? `Service: ${ack.service}` : "",
        ack.location ? `Location: ${ack.location}` : "",
        ack.budget ? `Budget Range: ${ack.budget}` : "",
        ack.startDate ? `Timeline: ${ack.startDate}` : "",
      ]
        .filter(Boolean)
        .join("\n")
    : undefined;

  return (
    <main id="main-content" className="ty-page">
      <div className="ty-topbar">
        <Link href="/" className="ty-logo-link" aria-label="Insignia Living Home">
          <img
            src="/images/blacklogo.webp"
            alt="Insignia Living"
            width={142}
            height={40}
          />
        </Link>
        <Link href="/" className="ty-back-link">
          &larr; Back to Home
        </Link>
      </div>

      <section className="ty-card">
        <div className="ty-check-circle" aria-hidden="true">
          <i className="fas fa-check" />
        </div>
        <p className="ty-eyebrow">Enquiry Received &bull; Automatic Acknowledgement</p>
        <h1 className="ty-title">
          Thank you{ack?.name ? `, ${ack.name}` : ""}
        </h1>
        <p className="ty-subtitle">
          Your project brief has been received by our Whitefield design studio.
          A senior design partner will connect with you within <strong>6 business hours</strong>.
        </p>

        {ack ? (
          <div className="ty-summary">
            <div className="ty-ref-row">
              <span>Reference ID</span>
              <strong>{ack.leadRef}</strong>
            </div>

            {ack.estimate ? (
              <div className="ty-estimate-box">
                <span className="ty-est-label">Indicative Estimate Range</span>
                <div className="ty-est-val">{ack.estimate}</div>
              </div>
            ) : null}

            <dl className="ty-details-grid">
              {ack.location ? (
                <div>
                  <dt>Project Location</dt>
                  <dd>{ack.location}</dd>
                </div>
              ) : null}
              {ack.propertyType ? (
                <div>
                  <dt>Property Type</dt>
                  <dd>{ack.propertyType}</dd>
                </div>
              ) : null}
              {ack.service ? (
                <div>
                  <dt>Service Required</dt>
                  <dd>{ack.service}</dd>
                </div>
              ) : null}
              {ack.budget ? (
                <div>
                  <dt>Budget Range</dt>
                  <dd>{ack.budget}</dd>
                </div>
              ) : null}
              {ack.startDate ? (
                <div>
                  <dt>Expected Start</dt>
                  <dd>{ack.startDate}</dd>
                </div>
              ) : null}
            </dl>
          </div>
        ) : null}

        <div className="ty-steps">
          <h2>What happens next</h2>
          <ol>
            <li><strong>Studio review:</strong> Our design lead reviews your brief and floor-plan requirements.</li>
            <li><strong>Discovery call:</strong> We call to align on design language, scope, and visit timing.</li>
            <li><strong>Studio walkthrough:</strong> Experience Veracasa, Aristo &amp; Restly finishes at Palm Meadows, Whitefield.</li>
          </ol>
        </div>

        <div className="ty-actions">
          <a
            href={buildWhatsAppUrl(waMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="ty-btn ty-btn-wa"
            data-track-location="thank_you_page"
          >
            <i className="fab fa-whatsapp" /> Share Floor Plan on WhatsApp
          </a>
          <a
            href={`tel:${PRIMARY_PHONE_TEL}`}
            className="ty-btn ty-btn-outline"
            data-track-location="thank_you_page"
          >
            <i className="fas fa-phone-alt" /> Call {PRIMARY_PHONE_DISPLAY}
          </a>
        </div>

        <div className="ty-links">
          <Link href="/portfolio">Explore Portfolio &rarr;</Link>
          <Link href="/services">View Services &rarr;</Link>
        </div>
      </section>
    </main>
  );
}
