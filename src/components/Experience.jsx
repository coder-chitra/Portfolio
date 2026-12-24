import React from "react";
import { motion } from "framer-motion";
import { FaBriefcase, FaCalendar } from "react-icons/fa";
import "./Experience.css";

const experiences = [
  {
    id: 1,
    role: "Analyst Trainee (QEA - MLEU)",
    company: "Cognizant",
    location: "Chennai - Tamil Nadu",
    duration: "Jan 2026 - Aug 2026",
    description: (
      <ul>
        <li>Learned selenium automation using Java</li>
        <li>Data Driven Development - TestNG </li>
        <li>BDD Framework - Cucumber</li>
        <li>
          Basics of Postman, REST API, Docker and Jenkins, Log4j, Allure Report
        </li>
        <li>Introduction to GenAI - GitHub Copilot, RAG</li>
      </ul>
    ),
    tech: [
      "Core Java",
      "Selenium",
      "TestNG",
      "Cucumber",
      "Docker",
      "GenAI",
      "Postman",
      "SQL - MySQL",
    ],
  },
  {
    id: 2,
    role: "Frontend Intern",
    company: "MyNextHire (Smaclify Technologies)",
    location: "Pune - Maharashtra",
    duration: "Oct-2024 - Dec-2024",
    description: (
      <ul>
        <li>
          Developed responsive UI components using HTML, CSS, and
          Bootstrap.{" "}
        </li>
        <li>Optimized web pages for better performance and user experience.</li>
        <li>
          Collaborated with a team using Git and GitHub for version control |
          BrowserStack Testing
        </li>
      </ul>
    ),
    tech: ["HTML5", "CSS3", "BootStrap5", "JavaScript", "NextJS"],
  },
  // {
  //     id: 3,
  //     role: 'Junior Developer',
  //     company: 'Web Solutions',
  //     duration: '2019 - 2021',
  //     description: 'Collaborated with designers to implement responsive UI components. Fixed bugs and optimized legacy code.',
  //     tech: ['HTML', 'CSS', 'JavaScript', 'jQuery']
  // }
];

const Experience = () => {
  return (
    <section id="experience" className="experience-section">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <div className="timeline">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              className="timeline-item"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <h3>{exp.role}</h3>
                  <span className="company">
                    @ {exp.company} | {exp.location}
                  </span>
                </div>
                <div className="timeline-date">
                  <FaCalendar size={14} />
                  <span>{exp.duration}</span>
                </div>
                <div className="timeline-desc">{exp.description}</div>
                <div className="timeline-tech">
                  {exp.tech.map((tech, i) => (
                    <span key={i} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
