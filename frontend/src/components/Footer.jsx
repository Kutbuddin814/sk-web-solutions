import React from "react";
import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
  FaHeart,
} from "react-icons/fa";

import "../styles/Footer.css";

// Structural viewport entrance animation configurations
const containerVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1], // Smooth custom ease out
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: "spring", stiffness: 120, damping: 18 }
  },
};

/**
 * Creates an ongoing circular popup loop.
 * Total loop duration: 6 seconds.
 * 0s to 1s: Performs pop animation (scale 1 -> 0 -> 1.25 -> 1)
 * 1s to 6s: Remains stable at scale 1 (5 seconds resting duration)
 */
const dynamicPopLoop = (staggerDelay) => ({
  scale: [1, 0, 1.28, 1, 1],
  transition: {
    duration: 6, 
    repeat: Infinity,
    ease: "easeInOut",
    delay: staggerDelay,
    times: [0, 0.05, 0.12, 0.16, 1], 
  }
});

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      className="footer"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
    >
      {/* Dynamic Ambient Background Blobs */}
      <motion.div
        className="blob blob-footer-1"
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="blob blob-footer-2"
        animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="footerGrid">
        {/* Brand Information Column */}
        <motion.div variants={itemVariants} className="footerBrand">
          <h2 className="shine-text-footer">SK Web Solutions</h2>
          <p>
            Building high-performance, modern websites that help businesses grow and stand out online.
          </p>
        </motion.div>

        {/* Quick Nav Links Column */}
        <motion.div variants={itemVariants} className="footerLinks">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#testimonials">Testimonials</a>
          <a href="#about">About</a>
          <a href="#industries">Industries</a>
          <a href="#why-choose-us">Why Choose Us</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#contact">Contact</a>
        </motion.div>

        {/* Contact Credentials Column */}
        <motion.div variants={itemVariants} className="footerContact">
          <h3>Get In Touch</h3>
          <p>Goa, India</p>
          <a href="mailto:kutbuddinshaikh814@gmail.com" className="footerEmail">
            kutbuddinshaikh814@gmail.com
          </a>
          <a href="tel:+919175869470" className="footerPhone">
            +91 91758 69470
          </a>
        </motion.div>

        {/* Dynamic Social Connector Blocks */}
        <motion.div variants={itemVariants} className="footerSocialSection">
          <h3>Follow Us</h3>
          <div className="socials">
            <motion.a
              href="https://www.facebook.com/profile.php?id=61592141585669"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              animate={dynamicPopLoop(0)}
              whileHover={{ scale: 1.12, y: -4, backgroundColor: "#2563eb", borderColor: "#2563eb", color: "#ffffff" }}
              whileTap={{ scale: 0.95 }}
            >
              <FaFacebookF />
            </motion.a>
            <motion.a
              href="https://www.instagram.com/skwebsolutions8"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              animate={dynamicPopLoop(0.12)}
              whileHover={{ scale: 1.12, y: -4, backgroundColor: "#e1306c", borderColor: "#e1306c", color: "#ffffff" }}
              whileTap={{ scale: 0.95 }}
            >
              <FaInstagram />
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/kutbuddin-shaikh"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              animate={dynamicPopLoop(0.24)}
              whileHover={{ scale: 1.12, y: -4, backgroundColor: "#0077b5", borderColor: "#0077b5", color: "#ffffff" }}
              whileTap={{ scale: 0.95 }}
            >
              <FaLinkedinIn />
            </motion.a>
            <motion.a
              href="https://github.com/kutbuddin814"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              animate={dynamicPopLoop(0.36)}
              whileHover={{ scale: 1.12, y: -4, backgroundColor: "#24292e", borderColor: "#24292e", color: "#ffffff" }}
              whileTap={{ scale: 0.95 }}
            >
              <FaGithub />
            </motion.a>
          </div>
        </motion.div>
      </div>

      <hr className="footerDivider" />

      {/* Meta Footer Bar */}
      <motion.div variants={itemVariants} className="footerBottom">
        <p className="copy">
          © {currentYear} SK Web Solutions. All Rights Reserved.
        </p>
        <p className="madeWith">
          Crafted with{" "}
          <motion.span
            animate={{ scale: [1, 1.25, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            style={{ display: "inline-flex", alignItems: "center" }}
          >
            <FaHeart className="heartIcon" />
          </motion.span>{" "}
          in Goa
        </p>
      </motion.div>
    </motion.footer>
  );
}

export default Footer;