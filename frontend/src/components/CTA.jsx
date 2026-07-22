import React from "react";
import { motion } from "framer-motion";
import { FaWhatsapp, FaArrowRight, FaCheckCircle, FaRocket } from "react-icons/fa";
import "../styles/CTA.css";

const containerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
      duration: 0.5,
    },
  },
}; // Variants for individual items within the container

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 15 },
  },
};

const features = [
  "Responsive Layouts",
  "Google-Ready SEO",
  "Fast Speed",
  "Custom Design",
  "24/7 Support",
];

const marqueeFeatures = [...features, ...features];

function CTA() {
  const goToContact = () => {
    const section = document.getElementById("contact");
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="cta-section">
      <div className="glow-orb orb-top" />
      <div className="glow-orb orb-bottom" />

      <motion.div
        className="cta-card"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
      >
        <motion.div className="badge-wrapper" variants={itemVariants}>
          <span className="badge">
            <FaRocket className="badge-icon" /> Ready to Grow?
          </span>
        </motion.div>

        <motion.h2 className="headline" variants={itemVariants}>
          Build a Website That Converts Visitors Into Customers
        </motion.h2>

        <motion.p className="subhead" variants={itemVariants}>
          High-performance, SEO-optimized, and beautiful web solutions engineered specifically for modern business growth.
        </motion.p>

        {/* INFINITE MARQUEE ANIMATION */}
        <motion.div className="marquee-wrapper" variants={itemVariants}>
          <motion.div
            className="marquee-track"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              repeat: Infinity,
              ease: "linear",
              duration: 18,
            }}
          >
            {marqueeFeatures.map((feature, idx) => (
              <div key={idx} className="feature-chip">
                <FaCheckCircle className="check-icon" />
                <span>{feature}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* ACTIONS GROUP WITH DIRECT STYLES */}
        <motion.div className="actions-group" variants={itemVariants}>
          {/* Primary Action Button */}
          <motion.button
            type="button"
            className="cta-primary-btn"
            onClick={goToContact}
            whileHover={{ y: -2, backgroundColor: "#1d4ed8" }}
            whileTap={{ scale: 0.98 }}
            style={{
              backgroundColor: "#2563eb",
              color: "#ffffff",
              border: "none",
              padding: "0 28px",
              height: "52px",
              borderRadius: "14px",
              fontSize: "15px",
              fontWeight: "600",
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              boxShadow: "0 8px 20px -4px rgba(37, 99, 235, 0.35)",
            }}
          >
            <span style={{ color: "#ffffff", zIndex: 2 }}>Get Free Quote</span>
            <FaArrowRight style={{ color: "#ffffff", fontSize: "14px", zIndex: 2 }} />
          </motion.button>

          {/* WhatsApp Button */}
          <motion.a
            href="https://wa.me/919175869470"
            target="_blank"
            rel="noreferrer"
            className="cta-whatsapp-btn"
            whileHover={{ y: -2, backgroundColor: "#f0fdf4", borderColor: "#86efac" }}
            whileTap={{ scale: 0.98 }}
            style={{
              backgroundColor: "#ffffff",
              color: "#0f172a",
              border: "1px solid #cbd5e1",
              padding: "0 28px",
              height: "52px",
              borderRadius: "14px",
              fontSize: "15px",
              fontWeight: "600",
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              textDecoration: "none",
              boxShadow: "0 2px 5px rgba(0, 0, 0, 0.04)",
            }}
          >
            <FaWhatsapp style={{ color: "#22c55e", fontSize: "18px", zIndex: 2 }} />
            <span style={{ color: "#0f172a", zIndex: 2 }}>Chat on WhatsApp</span>
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default CTA;