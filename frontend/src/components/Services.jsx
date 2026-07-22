import React from "react";
import {
  FaLaptopCode,
  FaShoppingCart,
  FaPaintBrush,
  FaMobileAlt,
  FaSearch,
  FaTools,
} from "react-icons/fa";
import { motion } from "framer-motion";
import "../styles/Services.css";

const services = [
  {
    icon: <FaLaptopCode />,
    title: "Business Websites",
    desc: "Professional websites custom engineered for brands to capture market authority and build a strong online presence.",
  },
  {
    icon: <FaShoppingCart />,
    title: "E-Commerce Stores",
    desc: "Sell your products effortlessly online with high-conversion checkout flows and completely secure responsive payment states.",
  },
  {
    icon: <FaPaintBrush />,
    title: "Website Redesign",
    desc: "Transform outdated legacy applications into clean, highly responsive modern web interfaces built to retain customer traffic.",
  },
  {
    icon: <FaMobileAlt />,
    title: "Responsive Layouts",
    desc: "Fluid, device-agnostic rendering optimization architectures ensuring look and performance stay perfect across every screen size.",
  },
  {
    icon: <FaSearch />,
    title: "SEO Architecture",
    desc: "Semantic code structures and indexing optimizations deployed from the ground up to rank prominently on top searches.",
  },
  {
    icon: <FaTools />,
    title: "Maintenance & Support",
    desc: "Proactive version patching, rigorous speed tuning, security sweeps, and ongoing dedicated technical priority care.",
  },
];

// Structural Entrance Orchestration Preconfigurations
const layoutGridVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const layoutItemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 90, damping: 15 },
  },
};

function Services() {
  return (
    <section className="services" id="services">
      {/* Background Ambient Blooms matching global styles */}
      <motion.div
        className="blob blob-srv-1"
        animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="blob blob-srv-2"
        animate={{ x: [0, -30, 0], y: [0, 40, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Structural Heading Token */}
      <motion.div
        className="servicesHeader"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <span className="servicesTag">OUR EXPERTISE</span>
        <h2 className="shine-text-services">High-Performance Solutions</h2>
        <p className="serviceSubtitle">
          We engineer high-quality, modern digital products designed purposefully to turn visitors into brand customers.
        </p>
      </motion.div>

      {/* Grid Layout Container */}
      <motion.div
        className="serviceGrid"
        variants={layoutGridVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
      >
        {services.map((service, index) => (
          <motion.div
            className="shimmer-card serviceCard"
            key={index}
            variants={layoutItemVariants}
            whileHover={{ y: -8 }}
            whileTap={{ scale: 0.99 }}
          >
            <div className="card-inner-services">
              {/* Interactive Radial Glow Tracking Sheet */}
              <div className="card-dock-glow" />

              <motion.div 
                className="serviceIcon"
                whileHover={{ scale: 1.08, rotate: -3 }}
                transition={{ type: "spring", stiffness: 300, damping: 12 }}
              >
                {service.icon}
              </motion.div>

              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

export default Services;