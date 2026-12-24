import React from "react";
import {
  FaCode,
  FaUser,
  FaBriefcase,
  FaProjectDiagram,
  FaTrophy,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaInstagram,
} from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import "./Navbar.css";

const Navbar = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-top">
        <div
          className="nav-item"
          onClick={() => scrollToSection("hero")}
          title="Home"
        >
          <FaCode size={24} />
        </div>
        <div
          className="nav-item"
          onClick={() => scrollToSection("about")}
          title="About"
        >
          <FaUser size={24} />
        </div>
        <div
          className="nav-item"
          onClick={() => scrollToSection("experience")}
          title="Experience"
        >
          <FaBriefcase size={24} />
        </div>
        <div
          className="nav-item"
          onClick={() => scrollToSection("projects")}
          title="Projects"
        >
          <FaProjectDiagram size={24} />
        </div>
        <div
          className="nav-item"
          onClick={() => scrollToSection("achievements")}
          title="Achievements"
        >
          <FaTrophy size={24} />
        </div>
        <div
          className="nav-item"
          onClick={() => scrollToSection("contact")}
          title="Contact"
        >
          <FaEnvelope size={24} />
        </div>
      </div>

      <div className="navbar-bottom">
        <a
          href="https://github.com/coder-chitra"
          target="_blank"
          rel="noopener noreferrer"
          className="nav-item social github"
          title="GitHub"
        >
          <FaGithub size={24} />
        </a>
        <a
          href="https://www.linkedin.com/in/shinde-chitra/"
          target="_blank"
          rel="noopener noreferrer"
          className="nav-item social linkedin"
          title="LinkedIn"
        >
          <FaLinkedin size={24} />
        </a>
        <a
          href="https://leetcode.com/u/chitra_shinde/"
          target="_blank"
          rel="noopener noreferrer"
          className="nav-item social leetcode"
          title="LeetCode"
        >
          <SiLeetcode size={24} />
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
