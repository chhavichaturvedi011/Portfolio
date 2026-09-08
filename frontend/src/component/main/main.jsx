import React, { useEffect, useRef, useState } from "react";
import {
  FaHome,
  FaUser,
  FaBriefcase,
  FaEnvelope,
  FaPaperPlane,
} from "react-icons/fa";
import anime from "../../assets/Anime/chhavi1 (2).png";
import { gsap } from "gsap";
import Crosshair from "../crosshair/crosshair";
import "./main.css";

function Main() {
  const imgRef = useRef(null);
  const textRef = useRef(null);
  const typingRef = useRef(null);
  const containerRef = useRef(null);

  const [showCrosshair, setShowCrosshair] = useState(false);
  const [isHover, setIsHover] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    )?.matches;
    if (reduceMotion) return undefined;

    const tl = gsap.timeline();
    tl.fromTo(
      imgRef.current,
      { x: -90, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: "power3.out" },
    );
    tl.fromTo(
      textRef.current,
      { y: 34, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.85 },
      "-=0.45",
    );

    return () => tl.kill();
  }, []);

  useEffect(() => {
    const text = "HI THERE!";
    let index = 0;
    let timer;

    if (typingRef.current) typingRef.current.textContent = "";

    const type = () => {
      if (!typingRef.current || index >= text.length) return;
      typingRef.current.textContent += text[index];
      index += 1;
      timer = window.setTimeout(type, 80);
    };

    timer = window.setTimeout(type, 650);
    return () => window.clearTimeout(timer);
  }, []);

  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={containerRef}
      className="hero-studio"
      aria-labelledby="hero-title"
    >
      <div className="hero-studio__grid" aria-hidden="true" />
      <div
        className="hero-studio__orb hero-studio__orb--one"
        aria-hidden="true"
      />
      <div
        className="hero-studio__orb hero-studio__orb--two"
        aria-hidden="true"
      />

      {showCrosshair && <Crosshair containerRef={containerRef} color="#000" />}

      <div ref={imgRef} className="hero-studio__visual">
        {/* <span className="hero-studio__visual-number">01</span> */}
        <div className="hero-studio__portrait">
          <img src={anime} alt="Chhavi Chaturvedi" />
        </div>
        <span className="hero-studio__availability">
          <i /> Available for projects
        </span>
      </div>

      <div ref={textRef} className="hero-studio__copy">
        <p ref={typingRef} className="typing hero-studio__hello" />

        <h1 id="hero-title">
          I'M <span>CHHAVI CHATURVEDI</span>
        </h1>

        <button
          type="button"
          className="hero-studio__role"
          onMouseEnter={() => {
            setIsHover(true);
            setShowCrosshair(true);
          }}
          onMouseLeave={() => {
            setIsHover(false);
            setShowCrosshair(false);
          }}
          onFocus={() => setIsHover(true)}
          onBlur={() => setIsHover(false)}
        >
          {isHover ? "MEAN / MERN STACK DEVELOPER" : "SOFTWARE DEVELOPER"}
        </button>

        <p className="hero-studio__description">
          I engineer scalable, high-performance web applications using MERN and
          MEAN, combining robust backend architecture, clean frontend systems,
          and modern user experiences to deliver reliable, production-ready
          digital solutions.
        </p>

        <div className="hero-studio__actions">
          <button
            type="button"
            className="hero-studio__secondary"
            onClick={() => go("About")}
          >
            More about me <span>↗</span>
          </button>
          <button
            type="button"
            className="hero-studio__primary"
            onClick={() => go("Project")}
          >
            View projects
          </button>
        </div>
      </div>

      <nav className="hero-nav" aria-label="Portfolio navigation">
        {[
          ["Main", FaHome, "Home"],
          ["About", FaUser, "About"],
          ["Project", FaBriefcase, "Projects"],
          ["Experience", FaEnvelope, "Experience"],
          ["Contact", FaPaperPlane, "Contact"],
        ].map(([id, Icon, label]) => (
          <button
            key={label}
            type="button"
            title={label}
            aria-label={label}
            onClick={() => go(id)}
          >
            <Icon />
          </button>
        ))}
      </nav>
    </section>
  );
}

export default Main;
