import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
    return (
        <section id="about" className="about-section">
            <div className="container">
                <h2 className="section-title">About Me</h2>
                <motion.div
                    className="about-content"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                >
                    <div className="terminal-window">
                        <div className="terminal-header">
                            <div className="terminal-buttons">
                                <span className="terminal-btn close"></span>
                                <span className="terminal-btn minimize"></span>
                                <span className="terminal-btn maximize"></span>
                            </div>
                            <div className="terminal-title">about_me.txt</div>
                        </div>
                        <div className="terminal-body">
                            <p className="terminal-text">
                &gt; Hello! I'm a passionate developer who loves building things for the web-backend.
                            </p>
                            <p className="terminal-text">
                &gt; I specialize in creating responsive, user-friendly websites and applications.
                            </p>
                            <p className="terminal-text">
                &gt; My journey started when I wrote my first "Hello World" program, and I've been hooked ever since.
                            </p>
                            <p className="terminal-text">
                &gt; When I'm not coding, you can find me solving LeetCode problems or exploring new technologies.
                            </p>
                            <p className="terminal-text cursor-blink">
                &gt; _
                            </p>
                        </div>
                    </div>

                    <div className="skills-container">
                        <h3>Tech Stack</h3>
                        <div className="skills-grid">
                            <div className="skill-item">Java SpringBoot</div>
                            <div className="skill-item">MERN</div>
                            <div className="skill-item">Selenium Automation</div>
                            <div className="skill-item">AWS</div>
                            <div className="skill-item">Git</div>
                            <div className="skill-item">DSA</div>
                            <div className="skill-item">SQL</div>
                            <div className="skill-item">C++</div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
