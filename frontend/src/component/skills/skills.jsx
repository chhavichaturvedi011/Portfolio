import React, { useMemo, useState } from "react";
import {
  FaAngular,
  FaBootstrap,
  FaCss3Alt,
  FaGitAlt,
  FaHtml5,
  FaNodeJs,
  FaReact,
} from "react-icons/fa";
import {
  SiExpress,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiPostgresql,
  SiPostman,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { MdSearch } from "react-icons/md";
import { HiArrowUpRight } from "react-icons/hi2";
import "./skills.css";

const SKILLS = [
  { name: "React", category: "Frontend", icon: FaReact, level: 94, copy: "Reusable component systems, dashboards and production SPAs." },
  { name: "Next.js", category: "Frontend", icon: SiNextdotjs, level: 90, copy: "SEO-friendly web apps, routing and production-ready rendering." },
  { name: "Angular", category: "Frontend", icon: FaAngular, level: 84, copy: "Structured interfaces for larger, module-driven applications." },
  { name: "JavaScript", category: "Frontend", icon: SiJavascript, level: 95, copy: "Modern ES6+, async flows, DOM and frontend architecture." },
  { name: "TypeScript", category: "Frontend", icon: SiTypescript, level: 86, copy: "Typed interfaces and maintainable application code." },
  { name: "HTML5", category: "UI", icon: FaHtml5, level: 96, copy: "Semantic, accessible and SEO-aware page structures." },
  { name: "CSS3", category: "UI", icon: FaCss3Alt, level: 95, copy: "Responsive layouts, animation and polished interaction design." },
  { name: "Tailwind CSS", category: "UI", icon: SiTailwindcss, level: 95, copy: "Fast, consistent design systems and responsive interfaces." },
  { name: "Bootstrap", category: "UI", icon: FaBootstrap, level: 90, copy: "Responsive layouts and practical production components." },
  { name: "SEO", category: "Growth", icon: MdSearch, level: 88, copy: "On-page SEO, technical foundations, metadata and performance." },
  { name: "Node.js", category: "Backend", icon: FaNodeJs, level: 91, copy: "Server-side application logic, services and integrations." },
  { name: "Express.js", category: "Backend", icon: SiExpress, level: 91, copy: "REST APIs, middleware, authentication and backend workflows." },
  { name: "MongoDB", category: "Database", icon: SiMongodb, level: 93, copy: "Data modelling, aggregation, CRUD and scalable collections." },
  { name: "SQL", category: "Database", icon: SiMysql, level: 87, copy: "Relational querying, joins, schemas and reporting workflows." },
  { name: "PostgreSQL", category: "Database", icon: SiPostgresql, level: 84, copy: "Reliable relational data layers and application queries." },
  { name: "MySQL", category: "Database", icon: SiMysql, level: 88, copy: "Schema design, queries and backend integrations." },
  { name: "Postman", category: "Tools", icon: SiPostman, level: 92, copy: "API testing, collections, debugging and documentation." },
  { name: "Git", category: "Tools", icon: FaGitAlt, level: 93, copy: "Branching, collaboration and production delivery workflows." },
];

const FILTERS = ["All", "Frontend", "UI", "Backend", "Database", "Growth", "Tools"];

export default function Skills() {
  const [filter, setFilter] = useState("All");
  const [activeSkill, setActiveSkill] = useState(SKILLS[0]);

  const visibleSkills = useMemo(
    () => filter === "All" ? SKILLS : SKILLS.filter((item) => item.category === filter),
    [filter]
  );

  const ActiveIcon = activeSkill.icon;

  return (
    <section className="skill-studio" aria-labelledby="skills-title">
      <div className="skill-studio__grid" aria-hidden="true" />
      <div className="skill-studio__glow" aria-hidden="true" />

      <div className="skill-studio__inner">
        <header className="skill-studio__header">
          <div className="skill-studio__headline">
            <span className="skill-kicker"><i /> My technical stack</span>
            <h2 id="skills-title">Tools I use to turn <span>ideas into products.</span></h2>
          </div>
          <div className="skill-studio__intro">
            <span className="skill-studio__count">18</span>
            <p>Frontend, backend, databases, SEO and delivery tools — organised as a practical production stack.</p>
          </div>
        </header>

        <div className="skill-studio__filterbar" role="tablist" aria-label="Skill categories">
          {FILTERS.map((item) => (
            <button
              key={item}
              className={filter === item ? "is-active" : ""}
              onClick={() => {
                setFilter(item);
                const first = item === "All" ? SKILLS[0] : SKILLS.find((skill) => skill.category === item);
                if (first) setActiveSkill(first);
              }}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="skill-studio__workspace">
          <div className="skill-studio__matrix">
            {visibleSkills.map((skill, index) => {
              const Icon = skill.icon;
              const selected = activeSkill.name === skill.name;
              return (
                <button
                  className={`skill-tile${selected ? " is-selected" : ""}`}
                  key={skill.name}
                  onClick={() => setActiveSkill(skill)}
                  style={{ "--tile-delay": `${index * 45}ms` }}
                >
                  <span className="skill-tile__number">{String(SKILLS.indexOf(skill) + 1).padStart(2, "0")}</span>
                  <span className="skill-tile__icon"><Icon /></span>
                  <span className="skill-tile__name">{skill.name}</span>
                  <span className="skill-tile__category">{skill.category}</span>
                  <span className="skill-tile__arrow"><HiArrowUpRight /></span>
                </button>
              );
            })}
          </div>

          <aside className="skill-inspector">
            <div className="skill-inspector__eyebrow">
              <span className="skill-inspector__dot" /> Selected capability
            </div>
            <div className="skill-inspector__hero">
              <span className="skill-inspector__icon"><ActiveIcon /></span>
              <div>
                <small>{activeSkill.category}</small>
                <h3>{activeSkill.name}</h3>
              </div>
            </div>
            <p>{activeSkill.copy}</p>

            <div className="skill-inspector__meter-head">
              <span>Working confidence</span>
              <strong>{activeSkill.level}%</strong>
            </div>
            <div className="skill-inspector__meter">
              <i style={{ width: `${activeSkill.level}%` }} />
            </div>

            <div className="skill-inspector__stack">
              <span>Best paired with</span>
              <div>
                {SKILLS.filter((skill) => skill.name !== activeSkill.name).slice(0, 4).map((skill) => (
                  <button key={skill.name} onClick={() => setActiveSkill(skill)}>{skill.name}</button>
                ))}
              </div>
            </div>

            <div className="skill-inspector__footer">
              <span>Production focused</span>
              <span>Responsive first</span>
            </div>
          </aside>
        </div>

        <div className="skill-studio__ticker" aria-hidden="true">
          <div>
            {[...SKILLS, ...SKILLS].map((skill, index) => (
              <span key={`${skill.name}-${index}`}>{skill.name}<i>✦</i></span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
