import React, { useEffect, useState } from "react";
import { FaArrowRight, FaCheckCircle, FaEnvelope, FaTimes } from "react-icons/fa";
import { sendQuickLead } from "../../services/portfolioApi";
import "./leadCapture.css";

const DISMISSED_KEY = "portfolio_lead_popup_dismissed_at";
const CAPTURED_KEY = "portfolio_lead_email_captured";
const THREE_DAYS = 3 * 24 * 60 * 60 * 1000;

function EmailLeadForm({ source, compact = false, onSuccess }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState({ type: "idle", message: "" });

  const submit = async (event) => {
    event.preventDefault();
    if (status.type === "loading") return;

    const trimmed = email.trim().toLowerCase();
    if (!trimmed) {
      setStatus({ type: "error", message: "Please enter your email address." });
      return;
    }

    setStatus({ type: "loading", message: "Saving your email..." });
    try {
      const result = await sendQuickLead(trimmed, source);
      localStorage.setItem(CAPTURED_KEY, "1");
      setStatus({ type: "success", message: result.message || "Thanks! I’ll get back to you soon." });
      setEmail("");
      window.setTimeout(() => onSuccess?.(), 1300);
    } catch (error) {
      setStatus({ type: "error", message: error.message || "Something went wrong. Please try again." });
    }
  };

  return (
    <div className={`lead-form-wrap ${compact ? "is-compact" : ""}`}>
      <form className="lead-email-form" onSubmit={submit} noValidate>
        <label className="lead-email-field">
          <FaEnvelope aria-hidden="true" />
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Your email address"
            autoComplete="email"
            aria-label="Your email address"
          />
        </label>
        <button type="submit" disabled={status.type === "loading"}>
          <span>{status.type === "loading" ? "Sending..." : "Let’s Connect"}</span>
          <FaArrowRight />
        </button>
      </form>

      {status.type !== "idle" && (
        <p className={`lead-form-status is-${status.type}`} role="status">
          {status.type === "success" && <FaCheckCircle />}
          {status.message}
        </p>
      )}
    </div>
  );
}

export function ProjectLeadCta() {
  const [captured, setCaptured] = useState(() => localStorage.getItem(CAPTURED_KEY) === "1");

  return (
    <section className="project-lead-cta" aria-label="Project enquiry quick contact">
      <div className="project-lead-cta__noise" aria-hidden="true" />
      <div className="project-lead-cta__inner">
        <div className="project-lead-cta__copy">
          <span className="project-lead-cta__eyebrow"><i /> Like what you see?</span>
          <h2>Want a similar <em>project?</em></h2>
          <p>
            Drop your email — I’ll reach out to understand what you want to build and how I can help.
          </p>
        </div>

        <div className="project-lead-cta__form">
          {captured ? (
            <div className="project-lead-cta__success">
              <FaCheckCircle />
              <div>
                <strong>You’re on my list.</strong>
                <span>I’ll get back to you soon.</span>
              </div>
            </div>
          ) : (
            <EmailLeadForm source="project-cta" compact onSuccess={() => setCaptured(true)} />
          )}
          <small>No spam. Just a direct project conversation.</small>
        </div>
      </div>
    </section>
  );
}

export function LeadPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (localStorage.getItem(CAPTURED_KEY) === "1") return undefined;

    const dismissedAt = Number(localStorage.getItem(DISMISSED_KEY) || 0);
    if (dismissedAt && Date.now() - dismissedAt < THREE_DAYS) return undefined;

    const timer = window.setTimeout(() => setOpen(true), 8000);
    return () => window.clearTimeout(timer);
  }, []);

  const close = () => {
    localStorage.setItem(DISMISSED_KEY, String(Date.now()));
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div className="lead-popup-shell" role="dialog" aria-modal="true" aria-labelledby="lead-popup-title">
      <button className="lead-popup-backdrop" onClick={close} aria-label="Close contact popup" />
      <div className="lead-popup-card">
        <button className="lead-popup-close" onClick={close} aria-label="Close popup">
          <FaTimes />
        </button>

        <div className="lead-popup-mark" aria-hidden="true">CC</div>
        <span className="lead-popup-kicker">Open for selected projects</span>
        <h2 id="lead-popup-title">Interested in <em>working together?</em></h2>
        <p>Leave your email and I’ll get back to you directly.</p>

        <EmailLeadForm source="popup" onSuccess={() => setOpen(false)} />

        <small className="lead-popup-privacy">By submitting, you’re choosing to share your email so I can contact you about project work.</small>
      </div>
    </div>
  );
}
