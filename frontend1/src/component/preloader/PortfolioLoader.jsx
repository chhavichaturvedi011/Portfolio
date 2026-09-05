import { useEffect, useState } from "react";
import portrait from "../../assets/Anime/chhavi1 (2).png";
import "./portfolioLoader.css";

export default function PortfolioLoader({ onComplete }) {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const leaveDelay = reduceMotion ? 550 : 2850;
    const completeDelay = reduceMotion ? 750 : 3650;

    const leaveTimer = window.setTimeout(() => setLeaving(true), leaveDelay);
    const completeTimer = window.setTimeout(() => onComplete?.(), completeDelay);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(completeTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, [onComplete]);

  return (
    <div
      className={`portfolio-loader ${leaving ? "portfolio-loader--leaving" : ""}`}
      role="status"
      aria-label="Loading Chhavi Chaturvedi portfolio"
    >
      <div className="portfolio-loader__grid" aria-hidden="true" />
      <div className="portfolio-loader__glow portfolio-loader__glow--one" aria-hidden="true" />
      <div className="portfolio-loader__glow portfolio-loader__glow--two" aria-hidden="true" />

      <div className="portfolio-loader__stage">
        <div className="portfolio-loader__eyebrow" aria-hidden="true">
          <span />
          <p>CHHAVI CHATURVEDI</p>
          <span />
        </div>

        <div className="portfolio-loader__wordmark" aria-hidden="true">
          <span className="portfolio-loader__word portfolio-loader__word--port">PORT</span>
          <span className="portfolio-loader__word portfolio-loader__word--folio">FOLIO</span>
        </div>

        <div className="portfolio-loader__portrait-wrap" aria-hidden="true">
          <div className="portfolio-loader__portrait-halo" />
          <img
            className="portfolio-loader__portrait"
            src={portrait}
            alt=""
            draggable="false"
          />
        </div>

        <div className="portfolio-loader__micro portfolio-loader__micro--left" aria-hidden="true">
          WEB<br />DEVELOPER
        </div>
        <div className="portfolio-loader__micro portfolio-loader__micro--right" aria-hidden="true">
          UI • CODE<br />EXPERIENCE
        </div>

        <div className="portfolio-loader__footer" aria-hidden="true">
          <span>CREATIVE DEVELOPER</span>
          <div className="portfolio-loader__progress"><i /></div>
          <span>PORTFOLIO 2026</span>
        </div>
      </div>

      <span className="sr-only">Portfolio is loading.</span>
    </div>
  );
}
