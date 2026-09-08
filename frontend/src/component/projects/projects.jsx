
import React, { useEffect, useRef, useState } from "react";
import { FaExternalLinkAlt, FaLock } from "react-icons/fa";
import { HiArrowUpRight } from "react-icons/hi2";

import skilllink from "../../assets/Projects/skilllink_1.png";
import wayfinder from "../../assets/Projects/Wayfinder_logo.png";
import meetify from "../../assets/Projects/Meetify.png";
import voxora from "../../assets/Projects/Voxora.png";
import brijwasi from "../../assets/Projects/BrijWasi.png";
import bloodlink from "../../assets/Projects/BloodLink.png";

import Diginiwas from "../../assets/Anime/Diginiwas.png";
import Brooches from "../../assets/Anime/Brooches.png";
import Varelissaa from "../../assets/Anime/Varlissaa.png";

import "./projects.css";

const PROJECTS = [
  {
    id: "diginiwas",
    title: "DigiNiwas",
    category: "Real Estate",
    projectType: "Web Application & Mobile App ",
    label: "Buyer · Agent · Partner Ecosystem",
    description:
      "A multi-role real estate platform connecting buyers, agents and partners through property discovery, verification workflows and role-based dashboards.",
    shortDescription:
      "A complete real-estate ecosystem built around discovery, partner workflows and role-specific experiences.",
    tech: ["React", "Node.js", "MongoDB", "Express.js", "REST APIs", "Tailwind CSS" , "Flutter" , "AI APIs"],
    role: "Full Stack Development",
    link: "https://www.diginiwas.com/",
    accent: "#274255",
    cover: Diginiwas,
    live: true,
    review: "Love the Ui and Overall Work",
  },
  {
    id: "brooches",
    title: "Brooches",
    category: "E-commerce",
    projectType: "E-commerce Website",
    label: "Badges & Brooches Store",
    description:
      "A retail-first shopping experience for badges and brooch products with focused discovery, premium product presentation and responsive buying journeys.",
    shortDescription:
      "A refined storefront focused on premium product presentation and a clean buying journey.",
    tech: ["React", "Responsive UI", "SEO", "Web Development", "Node.js", "MongoDB", "Express.js", "REST APIs", "Tailwind CSS"],
    role: "Full Stack Development",
    link: "https://brooches.co.in/",
    accent: "#ef7f64",
    cover: Brooches,
    live: true,
    review: "Add your verified Brooches client feedback here.",
  },
  {
    id: "varelissaa",
    title: "Varelissaa",
    category: "E-commerce",
    projectType: "Fashion E-commerce",
    label: "Women's Lingerie Store",
    description:
      "An elegant lingerie storefront designed around premium product presentation, mobile-first shopping and smooth customer journeys.",
    shortDescription:
      "A premium fashion storefront with a soft visual language and mobile-first commerce experience.",
    tech: ["React", "Product UX", "SEO", "E-commerce", "Node.js", "MongoDB", "Express.js", "REST APIs", "Tailwind CSS"],
    role: "Full Stack Development",
    link: "https://varelissaa.com/",
    accent: "#bd8997",
    cover: Varelissaa,
    live: true,
    review: "Add your verified Varelissaa client feedback here.",
  },
  {
  id: "skilllink",

  title: "SkillLink",

  category: "EdTech / Learning",

  projectType: "AI-Powered MERN Application",

  label: "Learn • Exchange • Achieve",

  description:
    "SkillLink is an AI-powered skill learning and exchange platform where users can learn new skills, share their expertise and connect with other learners. The platform includes AI-based courses, interactive quizzes, skill exchange, certifications, achievement badges, user profiles and real-time video communication. It is designed to create an engaging learning ecosystem where users can learn, teach, collaborate and track their progress from one platform.",

  shortDescription:
    "An AI-powered MERN learning platform with skill exchange, courses, quizzes, certifications, badges and real-time video communication.",

  tech: [
    "React.js",
    "JavaScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Tailwind CSS",
    "REST APIs",
    "AI Integration",
    "WebRTC",
    "Socket.io",
    "JWT Authentication",
  ],

  role: "Full Stack Development",

  cover: skilllink,

  accent: "#8b5cf6",

  review: "Add your verified client feedback here.",
},

{
  id: "wayfinder",

  title: "Wayfinder",

  category: "AI Travel",

  projectType: "AI-Powered Travel Planner",

  label: "Plan Smarter • Travel Better",

  description:
    "Wayfinder is an AI-powered trip planning application that creates personalized travel plans based on the user's budget, destination, number of travelers and preferences. It generates complete day-wise itineraries with hotel recommendations, travel options, places to visit, activities, concerts, entertainment and local experiences. Google APIs are integrated for location and destination data, helping users plan an entire trip from one intelligent platform.",

  shortDescription:
    "An AI-powered MERN travel planner that creates personalized trips based on budget, destination, travelers and preferences.",

  tech: [
    "React.js",
    "JavaScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Tailwind CSS",
    "REST APIs",
    "AI Integration",
    "Google Maps API",
    "Google Places API",
    "Location APIs",
  ],

  role: "Full Stack Development",

  cover: wayfinder,

  accent: "#5e7d74",

  review: "Add your verified client feedback here.",
},

{
  id: "meetify",

  title: "Meetify",

  category: "Communication",

  projectType: "Real-Time Video Conferencing Platform",

  label: "Connect • Collaborate • Meet",

  description:
    "Meetify is a real-time video conferencing and communication platform that allows users to create and join online meetings, communicate through live video and audio, and chat instantly during meetings. It includes secure meeting rooms, participant management, real-time messaging and responsive meeting interfaces for seamless communication across devices.",

  shortDescription:
    "A real-time video conferencing platform with live meetings, audio/video communication and instant chat.",

  tech: [
    "React.js",
    "JavaScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "WebRTC",
    "Socket.io",
    "Tailwind CSS",
    "REST APIs",
    "JWT Authentication",
  ],

  role: "Full Stack Development",

  cover: meetify,

  accent: "#536dfe",

  private: true,

  review: "Private client feedback is not displayed publicly.",
},

{
  id: "voxora",

  title: "Voxora",

  category: "Artificial Intelligence",

  projectType: "AI Voice Assistant",

  label: "Talk • Ask • Get Things Done",

  description:
    "Voxora is an AI-powered virtual assistant designed to understand user commands and perform tasks through natural interaction. Users can ask questions, search for information, open websites and applications, check time and date, perform web searches and execute supported actions through voice commands. The assistant combines speech recognition, AI-powered responses and task automation to provide a fast and interactive assistant experience.",

  shortDescription:
    "An AI-powered voice assistant that understands commands, answers questions and performs everyday digital tasks.",

  tech: [
    "JavaScript",
    "HTML5",
    "CSS3",
    "AI Integration",
    "Web Speech API",
    "Speech Recognition",
    "Text-to-Speech",
    "REST APIs",
    "Fetch API",
    "Local Storage",
  ],

  role: "Full Stack Development",

  cover: voxora,

  accent: "#8b5cf6",

  review: "Add your verified client feedback here.",
},

{
  id: "brijwasi",

  title: "BrijWasi Sweets",

  category: "E-Commerce",

  projectType: "MERN E-Commerce Website",

  label: "Tradition • Taste • Convenience",

  description:
    "BrijWasi Sweets is a full-stack MERN e-commerce platform created for an Indian sweets business. Customers can explore sweet collections, browse product details, manage their cart and place orders through a responsive shopping experience. The platform combines traditional brand presentation with modern e-commerce functionality, product management and a mobile-friendly interface.",

  shortDescription:
    "A full-stack MERN e-commerce website for browsing, managing and ordering traditional Indian sweets online.",

  tech: [
    "React.js",
    "JavaScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Tailwind CSS",
    "REST APIs",
    "JWT Authentication",
    "Responsive UI",
    "E-Commerce",
  ],

  role: "Full Stack Development",

  cover: brijwasi,

  accent: "#c9953d",

  review: "Add your verified client feedback here.",
},

{
  id: "bloodlink",

  title: "BloodLink",

  category: "Healthcare",

  projectType: "Multi-Hospital Blood Bank Management System",

  label: "Connect • Donate • Save Lives",

  description:
    "BloodLink is a full-stack blood bank management system designed to manage blood donation operations across multiple hospitals. The platform manages donors, blood requests, blood inventory, blood groups, donation records and hospital-level operations from a centralized system. It helps hospitals track blood availability in real time, manage urgent requests, organize donation activities and connect available donors with patients in need.",

  shortDescription:
    "A multi-hospital MERN blood bank management system for donors, requests, inventory and real-time blood availability.",

  tech: [
    "React.js",
    "JavaScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Tailwind CSS",
    "REST APIs",
    "JWT Authentication",
    "Role-Based Access",
    "Dashboard & Analytics",
  ],

  role: "Full Stack Development",

  cover: bloodlink,

  accent: "#dc2626",

  review: "Add your verified client feedback here.",
},
 
];

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -6% 0px",
      }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

function ProjectFlipCard({ project, index, flipped, onFlip }) {
  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onFlip();
    }
  };

  return (
    <article
      className={`editorial-project ${flipped ? "is-flipped" : ""}`}
      style={{
        "--project-accent": project.accent || "#f5a000",
        "--project-delay": `${(index % 3) * 90}ms`,
      }}
    >
      <div
        className="editorial-project__scene"
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={`${flipped ? "Hide" : "Show"} details for ${project.title}`}
        onClick={onFlip}
        onKeyDown={handleKeyDown}
      >
        <div className="editorial-project__card">
          {/* ================= FRONT ================= */}
          <section className="editorial-project__face editorial-project__front">
            <span className="editorial-project__number">
              {String(index + 1).padStart(2, "0")}
            </span>

            <div className="editorial-project__topline">
              <span>{project.category}</span>
              <i />
              <small>{project.projectType}</small>
            </div>

            <div className="editorial-project__image-shell">
              <img
                src={project.cover}
                alt={`${project.title} project preview`}
              />

              <span className="editorial-project__image-label">
                Selected work
              </span>
            </div>

            <div className="editorial-project__front-copy">
              <div className="editorial-project__front-content">
                <div className="editorial-project__title-row">
                  <div>
                    <span className="editorial-project__mini-label">
                      Project / {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3>{project.title}</h3>
                  </div>

                  <span className="editorial-project__role-pill">
                    {project.role}
                  </span>
                </div>

                <p className="editorial-project__label">{project.label}</p>
                <p className="editorial-project__summary">
                  {project.shortDescription}
                </p>

                <div className="editorial-project__tech-preview">
                  {project.tech.slice(0, 3).map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                  {project.tech.length > 3 && (
                    <span>+{project.tech.length - 3}</span>
                  )}
                </div>
              </div>

              <div className="editorial-project__front-actions">
                <span className="editorial-project__flip-copy">
                  Click card for case study
                </span>

                {!project.private && project.link ? (
                  <a
                    className="editorial-project__visit"
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(event) => event.stopPropagation()}
                    onKeyDown={(event) => event.stopPropagation()}
                  >
                    Visit site
                    <HiArrowUpRight />
                  </a>
                ) : project.private ? (
                  <span className="editorial-project__visit editorial-project__visit--private">
                    <FaLock />
                    Private
                  </span>
                ) : (
                  <span className="editorial-project__visit editorial-project__visit--details">
                    View details
                    <HiArrowUpRight />
                  </span>
                )}
              </div>
            </div>
          </section>

          {/* ================= BACK ================= */}
          <section className="editorial-project__face editorial-project__back">
            <div className="editorial-project__back-head">
              <div>
                <span>Project profile</span>
                <h3>{project.title}</h3>
              </div>

              <strong>
                {String(index + 1).padStart(2, "0")}
              </strong>
            </div>

            <div className="editorial-project__back-rule" />

            <div className="editorial-project__meta-grid">
              <div>
                <small>Category</small>
                <strong>{project.category}</strong>
              </div>

              <div>
                <small>Type</small>
                <strong>{project.projectType}</strong>
              </div>

              <div>
                <small>Role</small>
                <strong>{project.role}</strong>
              </div>

              <div>
                <small>Status</small>

                {project.private ? (
                  <strong className="editorial-project__status">
                    <FaLock />
                    Private / NDA
                  </strong>
                ) : project.live ? (
                  <strong className="editorial-project__status editorial-project__status--live">
                    <i />
                    Live
                  </strong>
                ) : (
                  <strong>Case Study</strong>
                )}
              </div>
            </div>

            <div className="editorial-project__description">
              <small>Overview</small>
              <p>{project.description}</p>
            </div>

            <div className="editorial-project__stack">
              <small>Tech stack</small>

              <div>
                {project.tech.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>

            <div className="editorial-project__back-footer">
              <span className="editorial-project__back-hint">
                Click anywhere on the card to go back
              </span>

              {!project.private && project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(event) => event.stopPropagation()}
                  onKeyDown={(event) => event.stopPropagation()}
                >
                  Visit live site
                  <FaExternalLinkAlt />
                </a>
              ) : (
                <span className="editorial-project__private-link">
                  <FaLock />
                  Private project
                </span>
              )}
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const { ref, visible } = useReveal();
  const [flippedId, setFlippedId] = useState(null);
  const [mobileIndex, setMobileIndex] = useState(0);
  const [isMobileCarousel, setIsMobileCarousel] = useState(false);
  const touchStartX = useRef(null);

  const handleFlip = (projectId) => {
    setFlippedId((current) =>
      current === projectId ? null : projectId
    );
  };

  useEffect(() => {
    const media = window.matchMedia("(max-width: 680px)");
    const sync = () => setIsMobileCarousel(media.matches);
    sync();
    media.addEventListener?.("change", sync);
    return () => media.removeEventListener?.("change", sync);
  }, []);

  useEffect(() => {
    if (!isMobileCarousel || flippedId) return undefined;
    const timer = window.setInterval(() => {
      setMobileIndex((current) => (current + 1) % PROJECTS.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [isMobileCarousel, flippedId]);

  useEffect(() => {
    if (isMobileCarousel) setFlippedId(null);
  }, [mobileIndex, isMobileCarousel]);

  const moveMobile = (direction) => {
    setFlippedId(null);
    setMobileIndex((current) =>
      (current + direction + PROJECTS.length) % PROJECTS.length
    );
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches?.[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current == null || flippedId) return;
    const endX = event.changedTouches?.[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 42) return;
    moveMobile(delta < 0 ? 1 : -1);
  };

  return (
    <section
      ref={ref}
      className={`editorial-projects ${visible ? "is-visible" : ""}`}
      aria-labelledby="projects-title"
    >
      <div className="editorial-projects__grain" aria-hidden="true" />

      <div className="editorial-projects__inner">
        <header className="editorial-projects__header">
          <div className="editorial-projects__kicker">
            <span>Selected projects</span>
            <i />
            <small>9 projects</small>
          </div>

          <div className="editorial-projects__heading">
            <h2 id="projects-title">
              Projects built to turn
              <span> ideas into products.</span>
            </h2>

            <p>
              A focused collection of production, commerce and platform work.
              Click any card to flip it and view the project details.
            </p>
          </div>
        </header>

        <div className="editorial-projects__rule">
          <span>Selected work</span>
          <i />
          <small>Click a cover to reveal details</small>
        </div>

        <div
          className={`editorial-projects__grid ${isMobileCarousel ? "is-mobile-carousel" : ""}`}
          style={{ "--mobile-project-index": mobileIndex }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {PROJECTS.map((project, index) => (
            <ProjectFlipCard
              key={project.id}
              project={project}
              index={index}
              flipped={flippedId === project.id}
              onFlip={() => handleFlip(project.id)}
            />
          ))}
        </div>

        <div className="editorial-projects__mobile-controls" aria-label="Project carousel controls">
          <button type="button" onClick={() => moveMobile(-1)} aria-label="Previous project">←</button>
          <div className="editorial-projects__mobile-dots">
            {PROJECTS.map((project, index) => (
              <button
                type="button"
                key={project.id}
                className={index === mobileIndex ? "is-active" : ""}
                onClick={() => { setFlippedId(null); setMobileIndex(index); }}
                aria-label={`Show ${project.title}`}
                aria-current={index === mobileIndex ? "true" : undefined}
              />
            ))}
          </div>
          <button type="button" onClick={() => moveMobile(1)} aria-label="Next project">→</button>
        </div>
        <p className="editorial-projects__mobile-note">Swipe to browse • tap a card to pause & flip</p>
      </div>
    </section>
  );
}
