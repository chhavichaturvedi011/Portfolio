import React from "react";
import {
  FaAngular,
  FaCss3Alt,
  FaNodeJs,
} from "react-icons/fa";
import {
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiReact,
  SiTailwindcss,
} from "react-icons/si";

import anime from "../../assets/Anime/chhavi1 (1).png";
import "./about.css";

const floatingSkills = [
  { label: "React", Icon: SiReact, className: "about-tech about-tech--react" },
  { label: "Tailwind CSS", Icon: SiTailwindcss, className: "about-tech about-tech--tailwind" },
  { label: "JavaScript", Icon: SiJavascript, className: "about-tech about-tech--javascript" },
  { label: "Angular", Icon: FaAngular, className: "about-tech about-tech--angular" },
  { label: "CSS3", Icon: FaCss3Alt, className: "about-tech about-tech--css" },
  { label: "HTML5", Icon: SiHtml5, className: "about-tech about-tech--html" },
  { label: "Node.js", Icon: FaNodeJs, className: "about-tech about-tech--node" },
  { label: "MongoDB", Icon: SiMongodb, className: "about-tech about-tech--mongo" },
];

function About() {
  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="about-section" aria-labelledby="about-title">
      <div className="about-section__grid" aria-hidden="true" />
      <div className="about-section__glow about-section__glow--one" aria-hidden="true" />
      <div className="about-section__glow about-section__glow--two" aria-hidden="true" />

      <div className="about-copy">
        <p className="about-copy__eyebrow">A LITTLE ABOUT ME</p>

        <h2 id="about-title" className="about-copy__title">
          About <span>Me</span>
        </h2>

        <span className="about-copy__role">WEB DEVELOPER / DESIGNER</span>

        <p className="about-copy__description">
          {/* I build modern, responsive, and user-friendly web applications. I enjoy
          turning ideas into clean interfaces and practical full-stack solutions
          with a strong focus on usability, performance and maintainable code. */}
          I specialize in building complete full-stack solutions—from intuitive
frontend experiences and responsive interfaces to robust backend systems,
REST APIs, database architecture and third-party integrations.

I believe great software is a balance of clean engineering, thoughtful
design and real-world performance. I focus on writing maintainable code,
building scalable systems and transforming ideas into reliable digital
products.
        </p>

        <div className="about-skills" aria-label="Core skills">
          {["React", "JavaScript", "Tailwind", "Node.js", "MongoDB", "HTML/CSS"].map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>

        <div className="about-actions">
          <button type="button" className="about-actions__primary" onClick={() => go("Project")}>
            VIEW PROJECTS <span>↗</span>
          </button>
          <button type="button" className="about-actions__secondary" onClick={() => go("Contact")}>
            HIRE ME
          </button>
        </div>
      </div>

      <div className="about-visual" aria-label="Technology stack around portrait">
        {/* <span className="about-visual__orbit about-visual__orbit--solid" aria-hidden="true" /> */}
        <span className="about-visual__orbit about-visual__orbit--dashed" aria-hidden="true" />
        <span className="about-visual__star about-visual__star--one" aria-hidden="true" />
        <span className="about-visual__star about-visual__star--two" aria-hidden="true" />

        <div className="about-visual__portrait">
          <img src={anime} alt="Chhavi Chaturvedi" />
        </div>

        {floatingSkills.map(({ label, Icon, className }) => (
          <div className={className} key={label} title={label} aria-label={label}>
            <Icon aria-hidden="true" />
            <span>{label}</span>
          </div>
        ))}

        <div className="about-experience-card">
          <strong>2.5+</strong>
          <span>Years Experience</span>
        </div>
      </div>
    </section>
  );
}

export default About;
