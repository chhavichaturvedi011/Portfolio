import React, { useEffect, useState } from "react";
import Footer from "./layout/footer/footer";
import Main from "./component/main/main";
import About from "./component/about/about";
import Skill from "./component/skills/skills";
import Project from "./component/projects/projects";
import Experience from "./component/experience/experience";
import Contact from "./component/contact/contact";
import PortfolioLoader from "./component/preloader/PortfolioLoader";
import PortfolioAdmin from "./component/admin/PortfolioAdmin";
import { LeadPopup, ProjectLeadCta } from "./component/leadCapture/LeadCapture";
import { trackPortfolioVisit } from "./services/portfolioApi";
import "./App.css";

function App() {
  const isAdmin = window.location.pathname === "/portfolio-admin";
  const [introComplete, setIntroComplete] = useState(isAdmin);

  useEffect(() => {
    if (introComplete && !isAdmin) trackPortfolioVisit();
  }, [introComplete, isAdmin]);

  if (isAdmin) return <PortfolioAdmin />;

  if (!introComplete) {
    return <PortfolioLoader onComplete={() => setIntroComplete(true)} />;
  }

  return (
    <>
      <section id="Main"><Main /></section>
      <section id="About"><About /></section>
      <section id="Skill"><Skill /></section>
      <section id="Project"><Project /></section>
      <ProjectLeadCta />
      <section id="Experience"><Experience /></section>
      <section id="Contact"><Contact /></section>
      <Footer />
      <LeadPopup />
    </>
  );
}

export default App;
