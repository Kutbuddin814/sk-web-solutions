import React from "react";
import { motion } from "framer-motion";
import { FaArrowRight, FaExternalLinkAlt } from "react-icons/fa";
import { handleButtonMouseMove } from "../utils/trackMouse";
import "../styles/Portfolio.css";

const projects = [
  {
    title: "Javid Tours & Travels",
    category: "Travel Agency Website",
    description:
      "A modern travel agency website featuring tour packages, WhatsApp integration, enquiry forms and a responsive design.",
    image: "/travel_javid.png",
    link: "https://www.javidtoursandtravels.co.in",
  },
  {
    title: "Developer Portfolio",
    category: "Personal Portfolio",
    description:
      "A premium developer portfolio built with React, Framer Motion and modern animations to showcase projects and skills.",
    image: "/portfolio.png",
    link: "https://kutbuddin-portfolio.vercel.app",
  },
  {
    title: "Oibre",
    category: "Service Booking Platform",
    description:
      "A location-based service booking platform that connects customers with nearby verified service providers.",
    image: "/oibre1.png",
    link: "https://oibre-customer-frontend.vercel.app/",
  },
  {
    title: "Susegad Supplies",
    category: "E-Commerce Website",
    description:
      "A modern e-commerce platform for local Goan products featuring product browsing, shopping cart, responsive UI and secure checkout flow.",
    image: "/susegad1.png",
    link: "https://susegad-supplies.vercel.app/",
  },
];

// Stagger arrangement setup for project layout stream
const gridContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardItemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 90, damping: 16 },
  },
};

function Portfolio() {
  return (
    <section id="portfolio" className="portfolio">
      {/* Background Radial Ambient Blobs */}
      <motion.div
        className="blob blob-port-1"
        animate={{ x: [0, 30, 0], y: [0, -40, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="blob blob-port-2"
        animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Title Block Header */}
      <motion.div
        className="portfolioHeading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <span className="sectionTag">PORTFOLIO</span>
        <h2 className="shine-text-portfolio">Recent Digital Products</h2>
        <p className="portfolioSubtitle">
          Every website is carefully crafted to look professional, perform fast, and help businesses scale their online conversions.
        </p>
      </motion.div>

      {/* Grid Interface Layout */}
      <motion.div
        className="portfolioGrid"
        variants={gridContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="shimmer-card projectCard"
            variants={cardItemVariants}
            whileHover={{ y: -8 }}
            whileTap={{ scale: 0.99 }}
          >
            <div className="card-inner-portfolio">
              {/* Interactive Radial Glow Tracking Matrix */}
              <div className="card-dock-glow" />

              <div className="imageWrapper">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                />
                <div className="imageOverlay">
                  <motion.a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="overlayBtn"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <FaExternalLinkAlt />
                  </motion.a>
                </div>
              </div>

              <div className="projectContent">
                <span className="projectCategory">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <motion.a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn projectBtn"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onMouseMove={handleButtonMouseMove}
                >
                  <span>Launch Live Site</span>
                  <FaExternalLinkAlt className="btnIcon" style={{ zIndex: 3 }} />
                </motion.a>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Footer System Navigation Block */}
      <motion.div
        className="portfolioFooter"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <motion.a
          href="https://kutbuddin-portfolio.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="btn viewAll"
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.98 }}
          onMouseMove={handleButtonMouseMove}
        >
          <span>Explore All Formats</span>
          <FaArrowRight className="arrowIcon" style={{ zIndex: 3 }} />
        </motion.a>
      </motion.div>
    </section>
  );
}

export default Portfolio;