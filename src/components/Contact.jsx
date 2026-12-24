import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import SnakeGame from "./SnakeGame";
import "./Contact.css";

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <h2 className="section-title">Contact Me</h2>
        <div className="contact-content">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3>Let's Connect</h3>
            <p>
              I'm currently looking for new opportunities. Whether you have a
              question or just want to say hi, I'll try my best to get back to
              you!
            </p>
            <div className="social-links-large">
              <a
                href="https://github.com/coder-chitra"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn github"
              >
                <FaGithub /> <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/shinde-chitra/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn linkedin"
              >
                <FaLinkedin /> <span>LinkedIn</span>
              </a>
              <a
                href="https://leetcode.com/u/chitra_shinde/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn leetcode"
              >
                <SiLeetcode /> <span>LeetCode</span>
              </a>
              <a
                href="mailto:chitra.shinde1220@gmail.com"
                className="social-btn email"
              >
                <FaEnvelope /> <span>Email</span>
              </a>
            </div>
          </motion.div>

          <SnakeGame />
        </div>
      </div>
      <footer className="footer">
        <p>
          Designed & Built by{" "}
          <a href="https://www.linkedin.com/in/shinde-chitra/" target="_blank">
            Chitra Shinde
          </a>
        </p>
      </footer>
    </section>
  );
};

export default Contact;
