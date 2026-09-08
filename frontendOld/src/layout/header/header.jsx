import React from "react";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <h2 className="logo">Chhavi</h2>

      <nav className="nav" >
         <a href="#about">About Me</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>

      <a href="/resume.pdf" className="resume-btn" download>
        Resume
      </a>
    </header>
  );
}



export default Header;