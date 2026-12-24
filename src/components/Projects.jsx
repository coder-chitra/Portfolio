import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./Projects.css";

const projects = [
  {
    id: 1,
    title: "WedOps",
    description:
      "An Intelligent Wedding Seating Optimization System Using Google OR-Tools and Constraint Programming.",
    tech: ["Python", "Google-OR Tools", "CP-SAT", "AWS"],
    github: "https://github.com/coder-chitra/WedOpt",
    demo: "https://bit.ly/4DcsQUA",
    image: "/wedops.svg",
    date: "2026-12",
  },
  {
    id: 2,
    title: "TravelCostCalculation",
    description: "Cognizant Training Project of Selenium Automation using Java",
    tech: ["Java Selenium", "TestNG", "Cucumber", "POM"],
    github: "https://github.com/coder-chitra/TravelCostCalculation",
    demo: "",
    image: "/booking.svg",
    date: "2026-03",
  },
  {
    id: 3,
    title: "My Spotify",
    description: "Spotify Clone by HTML & CSS",
    tech: ["HTML5", "CSS3"],
    github: "https://github.com/coder-chitra/SpotifyClone",
    demo: "https://coder-chitra.github.io/SpotifyClone/",
    image: "/spotify.svg",
    date: "2024-11",
  },
  {
    id: 4,
    title: "Portfolio Website",
    description:
      "My personal portfolio website showcasing my skills and projects.",
    tech: ["React", "Framer Motion", "CSS"],
    github: "https://github.com/coder-chitra/Portfolio",
    demo: "https://www.csmkdir.duckdns.org/",
    image: "/portfolio.svg",
    date: "2026-12",
  },
].sort((a, b) => new Date(b.date) - new Date(a.date)); // Sort chronologically descending

// react-slick's "responsive" option only reacts to resizes, not the first load,
// so work out the number of cards ourselves.
const getSlides = () =>
  window.innerWidth <= 600 ? 1 : window.innerWidth <= 1024 ? 2 : 3;

const Projects = () => {
  const [slides, setSlides] = useState(getSlides);

  useEffect(() => {
    const onResize = () => setSlides(getSlides());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: slides,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: slides === 3,
  };

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <div className="projects-carousel">
          <Slider key={slides} {...settings}>
            {projects.map((project) => (
              <div key={project.id} className="project-card-wrapper">
                <div className="project-card">
                  <div className="project-image">
                    <img src={project.image} alt={project.title} />
                    <div className="project-links">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="View Code"
                      >
                        <FaGithub size={24} />
                      </a>
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Live Demo"
                        >
                          <FaExternalLinkAlt size={24} />
                        </a>
                      )}
                    </div>
                  </div>
                  <div className="project-content">
                    <h3>{project.title}</h3>
                    <p className="project-date">{project.date}</p>
                    <p className="project-desc">{project.description}</p>
                    <div className="project-tech">
                      {project.tech.map((tech, i) => (
                        <span key={i} className="tech-badge">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
};

export default Projects;
