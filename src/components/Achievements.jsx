import React from "react";
import { motion } from "framer-motion";
import { FaTrophy, FaMedal, FaCertificate, FaStar } from "react-icons/fa";
import "./Achievements.css";

const achievements = [
  {
    id: 1,
    title: "wCode Clan 4.0 Contest For Techie Divas",
    organization: "Amdocs",
    date: "May 2025",
    description:
      "Got into Top 50 in National Level Contest and Achieved the Certificate of Excellence with goodies!",
    icon: <FaTrophy />,
  },
  {
    id: 2,
    title: "Naukri Campus Young Turks 2026",
    organization: "Naukri",
    date: "Oct 2026",
    description:
      "Certificate of Merit in Naukri Campus Young Turks 2026, for Scoring 95.06 percentile in Naukri Campus Young Turks 2026",
    icon: <FaCertificate />,
  },
  {
    id: 3,
    title: "C Programming Competition",
    organization: "Modern College of Shivajinagar Pune",
    date: "2024 and 2025",
    description:
      "Gold Medalist Holder for 2 Year under Kartikeya Rindhani Inter College Competition.",
    icon: <FaStar />,
  },
  {
    id: 4,
    title: "Web Master & Web Guru",
    organization: "Desai College Pune",
    date: "2024 and 2025",
    description:
      "2nd Runner up in Web Master in 2024 and Winner of Web Guru in 2025, Inter College Contests Organized by Desai College Pune",
    icon: <FaMedal />,
  },
];

const Achievements = () => {
  return (
    <section id="achievements" className="achievements-section">
      <div className="container">
        <h2 className="section-title">Achievements</h2>
        <div className="achievements-grid">
          {achievements.map((item, index) => (
            <motion.div
              key={item.id}
              className="achievement-card"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              viewport={{ once: true }}
            >
              <div className="achievement-icon">{item.icon}</div>
              <div className="achievement-content">
                <h3>{item.title}</h3>
                <div className="achievement-meta">
                  <span className="org">{item.organization}</span>
                  <span className="date">{item.date}</span>
                </div>
                <p>{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
