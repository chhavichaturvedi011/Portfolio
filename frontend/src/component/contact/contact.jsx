import React, { useState } from "react";
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaPaperPlane,
  FaArrowRight,
  FaCheckCircle,
  FaExclamationCircle,
} from "react-icons/fa";
import "./contact.css";
import { sendProjectEnquiry } from "../../services/portfolioApi";

const INITIAL_FORM = {
  name: "",
  email: "",
  projectType: "",
  timeline: "",
  phone: "",
  message: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(form) {
  const errors = {};

  if (!form.name.trim()) errors.name = "Please enter your name.";
  if (!form.email.trim()) errors.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(form.email.trim())) errors.email = "Please enter a valid email address.";

  if (!form.projectType) errors.projectType = "Please select a project type.";
  if (!/^\d{10}$/.test(form.phone)) errors.phone = "Phone number must be exactly 10 digits.";
  if (!form.timeline) errors.timeline = "Please select a preferred timeline.";
  if (!form.message.trim()) errors.message = "Please enter your project details.";

  return errors;
}

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", message: "" });

  const handleChange = (event) => {
    const { name } = event.target;
    let { value } = event.target;

    if (name === "phone") {
      value = value.replace(/\D/g, "").slice(0, 10);
    }

    setForm((current) => ({ ...current, [name]: value }));

    if (errors[name]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[name];
        return next;
      });
    }

    if (status.type === "error") {
      setStatus({ type: "idle", message: "" });
    }
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    const fieldErrors = validateForm(form);
    setErrors((current) => {
      const next = { ...current };
      if (fieldErrors[name]) next[name] = fieldErrors[name];
      else delete next[name];
      return next;
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status.type === "loading") return;

    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      setStatus({
        type: "error",
        message: "Please complete all required fields correctly before submitting.",
      });
      return;
    }

    setErrors({});
    setStatus({ type: "loading", message: "Sending your enquiry..." });

    try {
      const result = await sendProjectEnquiry({
        ...form,
        name: form.name.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
      });

      setForm(INITIAL_FORM);

      if (result.emailSent === false) {
        setStatus({
          type: "error",
          message:
            result.message ||
            "Your enquiry was saved, but the email notification could not be sent.",
        });
        return;
      }

      setStatus({
        type: "success",
        message: result.message || "Thank you! Your project enquiry has been sent successfully.",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Something went wrong. Please try again.",
      });
    }
  };

  return (
    <section className="contact-studio" aria-labelledby="contact-title">
      <div className="contact-studio__grid" aria-hidden="true" />
      <div className="contact-studio__inner">
        <div className="contact-copy">
          <span className="contact-copy__eyebrow">
            <i /> Hire me / Start a project
          </span>
          <h2 id="contact-title">
            Let’s turn your idea into a <em>clean digital product.</em>
          </h2>
          <p>
            Have an idea in mind? Share your vision, goals, and requirements, and
            let’s turn them into a clean, modern, and impactful digital experience —
            from websites and mobile apps to dashboards and full-stack solutions.
          </p>

          <div className="contact-copy__availability">
            <span /> Available for freelance & remote projects
          </div>

          <div className="contact-details">
            <a href="mailto:chhavichaturvedi011@gmail.com">
              <span><FaEnvelope /></span>
              <div>
                <small>Email</small>
                <strong>chhavichaturvedi011@gmail.com</strong>
              </div>
              <FaArrowRight />
            </a>
            <a href="tel:+919785322270">
              <span><FaPhoneAlt /></span>
              <div>
                <small>Phone</small>
                <strong>+91 97853 22270</strong>
              </div>
              <FaArrowRight />
            </a>
            <div>
              <span><FaMapMarkerAlt /></span>
              <div>
                <small>Work mode</small>
                <strong>Remote collaboration</strong>
              </div>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="contact-form__head">
            <div>
              <span>Project enquiry</span>
              <h3>Tell me what you need.</h3>
            </div>
            <b>01</b>
          </div>

          <div className="contact-form__row">
            <label>
              <span>Your name *</span>
              <input
                required
                name="name"
                value={form.name}
                onChange={handleChange}
                onBlur={handleBlur}
                autoComplete="name"
                placeholder="Your full name"
                aria-invalid={Boolean(errors.name)}
              />
              {errors.name && <small className="contact-form__field-error">{errors.name}</small>}
            </label>

            <label>
              <span>Email address *</span>
              <input
                required
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                onBlur={handleBlur}
                autoComplete="email"
                placeholder="you@company.com"
                aria-invalid={Boolean(errors.email)}
              />
              {errors.email && <small className="contact-form__field-error">{errors.email}</small>}
            </label>
          </div>

          <div className="contact-form__row">
            <label>
              <span>Project type *</span>
              <select
                required
                name="projectType"
                value={form.projectType}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.projectType)}
              >
                <option value="">Select project type</option>
                <option>Website</option>
                <option>Web Application</option>
                <option>Mobile Application</option>
                <option>Admin Dashboard</option>
                <option>Backend / API</option>
                <option>Existing Project Support</option>
                <option>E-commerce</option>
                <option>Other</option>
              </select>
              {errors.projectType && <small className="contact-form__field-error">{errors.projectType}</small>}
            </label>

            <label>
              <span>Phone number *</span>
              <input
                required
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                autoComplete="tel"
                inputMode="numeric"
                maxLength={10}
                pattern="[0-9]{10}"
                placeholder="10-digit phone number"
                aria-invalid={Boolean(errors.phone)}
              />
              {errors.phone && <small className="contact-form__field-error">{errors.phone}</small>}
            </label>
          </div>

          <label>
            <span>Preferred timeline *</span>
            <select
              required
              name="timeline"
              value={form.timeline}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.timeline)}
            >
              <option value="">Select timeline</option>
              <option>ASAP / Urgent</option>
              <option>1–2 weeks</option>
              <option>3–4 weeks</option>
              <option>1–2 months</option>
              <option>2–3 months</option>
              <option>Flexible / Let’s discuss</option>
            </select>
            {errors.timeline && <small className="contact-form__field-error">{errors.timeline}</small>}
          </label>

          <label>
            <span>Project details *</span>
            <textarea
              required
              name="message"
              value={form.message}
              onChange={handleChange}
              onBlur={handleBlur}
              rows="5"
              placeholder="Tell me about the project, required features, goals and anything important I should know..."
              aria-invalid={Boolean(errors.message)}
            />
            {errors.message && <small className="contact-form__field-error">{errors.message}</small>}
          </label>

          <button type="submit" disabled={status.type === "loading"}>
            <span>{status.type === "loading" ? "Sending enquiry..." : "Send project enquiry"}</span>
            <FaPaperPlane />
          </button>

          {status.type !== "idle" ? (
            <p className={`contact-form__status is-${status.type}`} role="status">
              {status.type === "success" ? (
                <FaCheckCircle />
              ) : status.type === "error" ? (
                <FaExclamationCircle />
              ) : (
                <span className="contact-form__spinner" />
              )}
              {status.message}
            </p>
          ) : (
            <p className="contact-form__note">
              <span /> Your enquiry will be sent directly to my portfolio inbox.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
