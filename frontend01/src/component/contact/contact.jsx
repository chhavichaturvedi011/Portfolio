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

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState({ type: "idle", message: "" });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status.type === "loading") return;

    setStatus({ type: "loading", message: "Sending your enquiry..." });

    try {
      await sendProjectEnquiry(form);

      setStatus({
        type: "success",
        message:
          "Thank you! Your complete project enquiry has been sent successfully.",
      });
      setForm(INITIAL_FORM);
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
              <span>
                <FaEnvelope />
              </span>
              <div>
                <small>Email</small>
                <strong>chhavichaturvedi011@gmail.com</strong>
              </div>
              <FaArrowRight />
            </a>
            <a href="tel:+919785322270">
              <span>
                <FaPhoneAlt />
              </span>
              <div>
                <small>Phone</small>
                <strong>+91 97853 22270</strong>
              </div>
              <FaArrowRight />
            </a>
            <div>
              <span>
                <FaMapMarkerAlt />
              </span>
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
                autoComplete="name"
                placeholder="Your full name"
              />
            </label>
            <label>
              <span>Email address *</span>
              <input
                required
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                autoComplete="email"
                placeholder="you@company.com"
              />
            </label>
          </div>

          <div className="contact-form__row">
            <label>
              <span>Project type</span>
              <select
                name="projectType"
                value={form.projectType}
                onChange={handleChange}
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
            </label>

            <label>
              <span>
                Phone <i>optional</i>
              </span>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                autoComplete="tel"
                placeholder="+91 00000 00000"
              />
            </label>
          </div>

          <label>
            <span>Preferred timeline</span>
            <select
              name="timeline"
              value={form.timeline}
              onChange={handleChange}
            >
              <option value="">Select timeline</option>
              <option>ASAP / Urgent</option>
              <option>1–2 weeks</option>
              <option>3–4 weeks</option>
              <option>1–2 months</option>
              <option>2–3 months</option>
              <option>Flexible / Let’s discuss</option>
            </select>
          </label>

          <label>
            <span>Project details *</span>
            <textarea
              required
              name="message"
              value={form.message}
              onChange={handleChange}
              rows="5"
              placeholder="Tell me about the project, required features, goals and anything important I should know..."
            />
          </label>

          <button type="submit" disabled={status.type === "loading"}>
            <span>
              {status.type === "loading"
                ? "Sending enquiry..."
                : "Send project enquiry"}
            </span>
            <FaPaperPlane />
          </button>

          {status.type !== "idle" ? (
            <p
              className={`contact-form__status is-${status.type}`}
              role="status"
            >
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
