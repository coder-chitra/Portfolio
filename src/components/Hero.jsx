import React from 'react';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
    return (
        <section id="hero" className="hero-section">
            <div className="container hero-container">
                <motion.div
                    className="hero-content"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="hero-title">
                        <span className="keyword">const</span> <span className="variable">developer</span> = <span className="object">{'{'}</span>
                    </h1>
                    <div className="hero-code-block">
                        <div className="code-line">
                            <span className="property">name:</span> <span className="string">"Chitra Shinde (CS)"</span>,
                        </div>
                        <div className="code-line">
                            <span className="property">role:</span> <span className="string">"Full Stack Developer (Backend Heavy + GenAI)"</span>,
                        </div>
                        <div className="code-line">
                            <span className="property">skills:</span> [<span className="string">"Core + Advanced Java"</span>, <span className="string">"SpringBoot"</span>, <span className="string">"MERN"</span>, <span className="string">"AWS"</span>],
                        </div>
                        <div className="code-line">
                            <span className="property">hardWorker:</span> <span className="boolean">true</span>,
                        </div>
                        <div className="code-line">
                            <span className="property">problemSolver:</span> <span className="boolean">true</span>,
                        </div>
                        <div className="code-line">
                            <span className="function">hireable</span>: <span className="function">function</span>() <span className="object">{'{'}</span>
                        </div>
                        <div className="code-line indent">
                            <span className="keyword">return</span> <span className="boolean">true</span>;
                        </div>
                        <div className="code-line">
                            <span className="object">{'}'}</span>
                        </div>
                    </div>
                    <h1 className="hero-title">
                        <span className="object">{'}'}</span>;
                    </h1>

                    <motion.div
                        className="hero-cta"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1, duration: 0.5 }}
                    >
                        <a href="#contact" className="btn btn-primary">Contact Me</a>
                        <a href="#projects" className="btn btn-secondary">View Projects</a>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
