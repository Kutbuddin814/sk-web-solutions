import React from "react";
import { motion } from "framer-motion";
import { FaLaptopCode, FaRocket, FaUsers, FaCheckCircle } from "react-icons/fa";
import "../styles/About.css";

function About() {
  const techStack = ["React", "Node.js", "Express", "MongoDB", "JavaScript", "Tailwind"];

  // Framer Motion Variants for Staggered Entrance
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section id="about" className="about">
      <div className="aboutContainer">
        
        {/* Main Split Layout */}
        <div className="aboutHeader">
          <motion.div 
            className="aboutContent"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="sectionTag">About SK Web Solutions</span>
            <h2>Professional Website Development Company in Goa</h2>
            
            <p className="aboutIntro">
              SK Web Solutions helps startups, local businesses, and growing brands establish a 
              strong digital presence through custom, responsive, and high-converting web experiences.
            </p>

            <p className="aboutDescription">
              We specialize in custom web applications, e-commerce platforms, portfolios, and marketing landing pages. Every product we ship is engineered for speed, mobile responsiveness, robust security, and top-tier SEO performance.
            </p>

            {/* Tech Stack Pills */}
            <div className="techStackWrapper">
              <span className="techStackLabel">Core Stack:</span>
              <div className="techPills">
                {techStack.map((tech, index) => (
                  <span key={index} className="techPill">{tech}</span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Quick Highlights Grid / Side Graphic */}
          <motion.div 
            className="aboutHighlightsCard"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3>Why Partner With Us?</h3>
            <ul className="highlightsList">
              <li>
                <FaCheckCircle className="checkIcon" />
                <span>Custom Built (Zero bloated templates)</span>
              </li>
              <li>
                <FaCheckCircle className="checkIcon" />
                <span>Mobile-First & Lightning-Fast Loading</span>
              </li>
              <li>
                <FaCheckCircle className="checkIcon" />
                <span>On-Page SEO & Google Ranking Ready</span>
              </li>
              <li>
                <FaCheckCircle className="checkIcon" />
                <span>Clean, Scalable Modern Architecture</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Feature Cards Grid */}
        <motion.div 
          className="aboutCards"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div className="aboutCard" variants={cardVariants}>
            <div className="iconWrapper">
              <FaLaptopCode />
            </div>
            <h3>Modern Development</h3>
            <p>Fast, scalable websites built with current web standards and modern frameworks.</p>
          </motion.div>

          <motion.div className="aboutCard" variants={cardVariants}>
            <div className="iconWrapper">
              <FaRocket />
            </div>
            <h3>SEO Optimized</h3>
            <p>Engineered to index smoothly, rank better on Google, and drive organic traffic.</p>
          </motion.div>

          <motion.div className="aboutCard" variants={cardVariants}>
            <div className="iconWrapper">
              <FaUsers />
            </div>
            <h3>Business Focused</h3>
            <p>Strategic designs focused on converting visitors into active leads and client trust.</p>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}

export default About;