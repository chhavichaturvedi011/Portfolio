import React, { useEffect, useRef, useState } from "react";
import {
  FaAws,
  FaCloud,
  FaCode,
  FaLaptopCode,
  FaMicrosoft,
  FaNetworkWired,
  FaServer,
  FaUsers,
} from "react-icons/fa";
import {
  SiAngular,
  SiExpress,
  SiLinux,
  SiMongodb,
  SiNodedotjs,
  SiReact,
  SiTailwindcss,
} from "react-icons/si";
import portrait from "../../assets/Anime/jyoti.png";
import azure from "../../assets/Anime/azure1.png";
import Chhavi from "../../assets/Anime/chhavi.png";
import Point from "../../assets/Anime/point.png";
import Think from "../../assets/Anime/think.png";
import demo from "../../assets/Anime/demo.png";
import Cloud from "../../assets/Anime/azure.png";
import "./experience.css";

const experiences = [
  {
    no: "01",
    current: true,
    period: "Jul 2026 — Present · Full-Time",
    company: "Jyoti Weighing Systems",
    role: "Senior Software Engineer",
    // mark: "JW",
    side: "left",
    visual: "senior",
    text: "Currently building scalable software solutions, leading development tasks and contributing to product improvement, architecture and reliable delivery.",
    chips: [
      "Leadership",
      "System Design",
      "Scalable Solutions",
      "Team Collaboration",
    ],
  },
  {
    no: "02",
    period: "Apr 2025 — Jul 2026 · Full-Time",
    company: "Camncloud Technologies",
    role: "Full Stack Developer",
    // mark: "C",
    side: "right",
    visual: "mern",
    text: "Worked as a MERN stack developer, building end-to-end web applications, responsive interfaces, REST APIs and production-ready backend systems.",
    chips: [
      "Angular",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "Tailwind CSS",
    ],
  },
  {
    no: "03",
    period: "Sep 2024 - Mar 2025 · Full-Time",
    company: "Tech Plus",
    role: "Azure Associate",
    // mark: "TP",
    side: "left",
    visual: "azure",
    text: "Worked with Microsoft Azure technologies, cloud services, deployment strategies and infrastructure management while gaining hands-on cloud experience.",
    chips: [
      "Microsoft Azure",
      "Cloud Services",
      "Deployment",
      "Infrastructure",
    ],
  },
  {
    no: "04",
    period: "2024 - 2 Months · Internship",
    company: "Celebal Technologies",
    role: "Cloud Infrastructure Intern",
    // mark: "CT",
    side: "right",
    visual: "cloud",
    text: "Worked on cloud infrastructure, server management and deployment processes while learning cloud architecture and real-time infrastructure operations.",
    chips: ["Cloud Infrastructure", "Linux", "Networking", "AWS"],
  },
  {
    no: "05",
    period: "2024 - 3 Months · Internship",
    company: "AU Ignite",
    role: "Software Development Intern",
    // mark: "AU",
    side: "left",
    visual: "start",
    text: "Started my professional development journey by working on real projects, strengthening problem-solving, teamwork and hands-on software development skills.",
    chips: ["Web Development", "Team Work", "Problem Solving", "Learning"],
  },
];

const icons = {
  "React.js": SiReact,
  "Node.js": SiNodedotjs,
  "Angular": SiAngular,
  "Express.js": SiExpress,
  MongoDB: SiMongodb,
  "Microsoft Azure": FaMicrosoft,
  "Cloud Services": FaCloud,
  Deployment: FaServer,
  Infrastructure: FaNetworkWired,
  "Cloud Infrastructure": FaCloud,
  Linux: SiLinux,
  Networking: FaNetworkWired,
  AWS: FaAws,
  "Web Development": FaCode,
  "Team Work": FaUsers,
  "Problem Solving": FaLaptopCode,
  Learning: FaCode,
  Leadership: FaUsers,
  "System Design": FaCode,
  "Scalable Solutions": FaServer,
  "Team Collaboration": FaUsers,
  "REST APIs": FaCode,
  "Tailwind CSS": SiTailwindcss,
};

function RoleVisual({ type }) {
  if (type === "mern")
    return (
      <div className="journey-orbit journey-orbit--mern">
        <img src={demo} alt="Chhavi Chaturvedi" />
        {/* <span className="orb o1">
          <SiAngular />
        </span>
        <span className="orb o2">
          <SiNodedotjs />
        </span>
        <span className="orb o3">
          <SiMongodb />
        </span>
        <span className="orb o4">
          <SiExpress />
        </span> */}
        <b>MEAN STACK</b>
      </div>
    );
  if (type === "azure")
    return (
      <div className="journey-orbit journey-orbit--azure">
        <img src={azure} alt="Chhavi Chaturvedi" />
        <span className="azure-a" aria-hidden="true">AZURE</span>
        <span className="azure-badge">Microsoft Azure</span>
        <span className="cloud c1">
          <FaCloud /> Azure
        </span>
        <span className="cloud c2">
          <FaServer /> Deploy
        </span>
        <span className="cloud c3">
          <FaNetworkWired /> Infra
        </span>
      </div>
    );
  if (type === "cloud")
    return (
      <div className="journey-orbit journey-orbit--cloud">
        {/* <div className="server-art">
          <FaCloud />
          <FaServer />
          <FaCloud />
        </div> */}
        <img src={Cloud} alt="Chhavi Chaturvedi" />
        <span className="cloud-label">
          CLOUD
          <br />
          INFRASTRUCTURE
        </span>
      </div>
    );
  if (type === "start")
    return (
      <div className="journey-orbit journey-orbit--start">
        <img src={Think} alt="Chhavi Chaturvedi" />
        <span className="start-note">
          WHERE IT
          <br />
          ALL BEGAN ↗
        </span>
        <span className="start-code">&lt;/&gt;</span>
      </div>
    );
  return (
    <div className="journey-orbit journey-orbit--senior">
      {/* <div className="screen-stack">
        <span />
        <span />
        <span />
      </div> */}
      <img src={portrait} alt="Chhavi Chaturvedi" />
      <span className="impact-note">
        Turning
        <br />
        Ideas into
        <br />
        <b>Impact ↗</b>
      </span>
    </div>
  );
}

function Experience() {
  const sectionRef = useRef(null);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const items = [...sectionRef.current.querySelectorAll(".journey-step")];
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) =>
          e.target.classList.toggle("is-visible", e.isIntersecting),
        ),
      { threshold: 0.18 },
    );
    items.forEach((i) => io.observe(i));
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      setProgress(
        Math.max(
          0,
          Math.min(
            1,
            (window.innerHeight * 0.55 - r.top) /
              Math.max(1, r.height - window.innerHeight * 0.35),
          ),
        ),
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section
      className="experience-journey"
      ref={sectionRef}
      aria-labelledby="journey-title"
    >
      <div className="journey-grid" aria-hidden="true" />
      <header className="journey-hero">
        <div className="journey-intro">
          <span className="journey-kicker">MY JOURNEY</span>
          <h2 id="journey-title">
            Experience <em>Journey</em>
          </h2>
          <p>
            A story of learning, building and growing — one role, one challenge
            and one meaningful step at a time.
          </p>
          <div className="journey-stats">
            <span>
              <b>5</b> Roles
            </span>
            <span>
              <b>2.10+</b> Years of Experience
            </span>
            <span>
              <b>∞</b> Learning
            </span>
          </div>
        </div>
        <div className="journey-hero-visual">
          <div className="hero-orbit">
            <img src={Point} alt="Chhavi Chaturvedi" />
           {/* <span>Think</span>
<span>Build</span>
<span>Learn</span>
<span>Grow</span> */}
          </div>
          <strong>
            Growth
            <br />
            Never Stops!
          </strong>
        </div>
      </header>

      <div className="journey-body">
        <div className="journey-path" aria-hidden="true">
          <div
            className="journey-path__fill"
            style={{ height: `${progress * 100}%` }}
          />
        </div>
        {experiences.map((x, i) => (
          <article
            className={`journey-step journey-step--${x.side}`}
            key={x.company}
          >
            <span className="journey-number">{x.no}</span>
            <span className="journey-dot" aria-hidden="true" />
            <div className="journey-copy">
              <div className="journey-period">
                {x.current && <b>CURRENT</b>}
                <span>{x.period}</span>
              </div>
              <div className="journey-company">
                {/* <span className="company-mark">{x.mark}</span> */}
                <div>
                  <h3>{x.company}</h3>
                  <h4>{x.role}</h4>
                </div>
              </div>
              <p>{x.text}</p>
              <div className="journey-chips">
                {x.chips.map((c) => {
                  const I = icons[c] || FaCode;
                  return (
                    <span key={c}>
                      <I />
                      {c}
                    </span>
                  );
                })}
              </div>
            </div>
            <RoleVisual type={x.visual} />
          </article>
        ))}
      </div>
    </section>
  );
}
export default Experience;
