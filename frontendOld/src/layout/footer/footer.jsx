import React from "react";
import {
  FaArrowUp,
  FaEnvelope,
  FaGithub,
  FaLinkedinIn,
  FaPhoneAlt,
} from "react-icons/fa";

import anime from "../../assets/Anime/call1.png";
import "./footer.css";

export default function Footer() {
  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <footer className="portfolio-footer">
      <div className="portfolio-footer__glow" aria-hidden="true" />

      <div className="portfolio-footer__inner">
        {/* HERO */}
        <div className="portfolio-footer__hero">
          <div className="portfolio-footer__hero-copy">
            <span className="portfolio-footer__eyebrow">
              <i />
              Available for thoughtful digital work
            </span>

            <h2>
              Have a project in mind?
              <em>Let’s build it clean.</em>
            </h2>

            <p>
              Responsive products, modern interfaces and full-stack web
              experiences built with clarity and purpose.
            </p>
          </div>

          {/* RIGHT CTA SCENE */}
          <div className="footer-cta-scene">
            <button
              type="button"
              className="footer-cta-button"
              onClick={() => go("Contact")}
            >
              <span>Start a conversation</span>

              <span className="footer-cta-arrow">
                ↗
              </span>
            </button>

            <img
              src={anime}
              alt="Chhavi on a call"
              className="footer-cta-person"
            />
          </div>
        </div>

        {/* FOOTER COLUMNS */}
        <div className="portfolio-footer__columns">
          <div className="footer-brand">
            <div className="footer-brand__mark">
              Chhavi Chaturvedi<span>.</span>
            </div>

            <p>
              Web developer focused on modern interfaces, MERN / MEAN
              applications and business-ready digital experiences.
            </p>

            <span className="footer-availability">
              <i />
              Open to freelance & remote work
            </span>
          </div>

          <div className="footer-column">
            <strong>Navigate</strong>

            <button onClick={() => go("Main")}>Home</button>
            <button onClick={() => go("About")}>About</button>
            <button onClick={() => go("Skill")}>Skills</button>
            <button onClick={() => go("Project")}>Projects</button>
            <button onClick={() => go("Contact")}>Contact</button>
          </div>

          <div className="footer-column">
            <strong>Live work</strong>

            <a
              href="https://www.diginiwas.com/"
              target="_blank"
              rel="noreferrer"
            >
              DigiNiwas <span>↗</span>
            </a>

            <a
              href="https://brooches.co.in/"
              target="_blank"
              rel="noreferrer"
            >
              Brooches <span>↗</span>
            </a>

            <a
              href="https://varelissaa.com/"
              target="_blank"
              rel="noreferrer"
            >
              Varelissaa <span>↗</span>
            </a>
          </div>

          <div className="footer-column footer-column--contact">
            <strong>Contact</strong>

            <a href="mailto:chhavichaturvedi011@gmail.com">
              <FaEnvelope />
              chhavichaturvedi011@gmail.com
            </a>

            <a href="tel:+919785322270">
              <FaPhoneAlt />
              +91 97853 22270
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedinIn />
              LinkedIn
            </a>

          </div>
        </div>

        {/* BOTTOM */}
        <div className="portfolio-footer__bottom">
          <span>
            © {new Date().getFullYear()} Chhavi Chaturvedi
          </span>

          <span>
            Software Developer · MERN / MEAN · UI Engineering
          </span>

          <button
            type="button"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
          >
            <FaArrowUp />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}