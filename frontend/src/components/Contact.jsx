import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaWhatsapp,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaArrowRight,
} from "react-icons/fa";
import { handleButtonMouseMove } from "../utils/trackMouse";

import "../styles/Contact.css";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: "spring", stiffness: 120, damping: 20 }
  },
};

function Contact() {
  const [isOpenMobile, setIsOpenMobile] = useState(false);
  const userEmail = "kutbuddinshaikh814@gmail.com";

  // Toggle card open state on touch for mobile devices
  const handleCardTouch = () => {
    setIsOpenMobile((prev) => !prev);
  };

  // Helper function to ensure Gmail Web opens on desktop if mailto fails
  const handleEmailClick = (e) => {
    e.stopPropagation();
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

    if (!isMobile) {
      e.preventDefault();
      const gmailWebUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${userEmail}`;
      window.open(gmailWebUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section id="contact" className="contact">
      {/* Background Animated Dynamic Blobs */}
      <motion.div
        className="blob blob1"
        animate={{ x: [0, 35, 0], y: [0, -25, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="blob blob2"
        animate={{ x: [0, -25, 0], y: [0, 35, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* LEFT SECTION: RESPONSIVE ARMOR CARD WITH TAP/HOVER TOGGLE */}
      <motion.div
        className={`contactLeft singleArmorCard ${isOpenMobile ? "is-open" : ""}`}
        onClick={handleCardTouch}
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="boxshadow" />
        
        {/* Armor Flaps */}
        <div className="top-flap" />
        <div className="left-flap side-flap" />
        <div className="right-flap side-flap" />

        {/* Closed Label */}
        <div className="closed-label">
          TAP / HOVER TO REVEAL<br />CONTACT
        </div>

        {/* Revealed Contact Cards Area */}
        <div className="card-inner">
          <span className="subtitle">GET IN TOUCH</span>
          <h2>Let's Build Your Website 🚀</h2>

          <p>
            Have an idea or need a professional website? Contact{" "}
            <strong>SK Web Solutions</strong> today and let's turn your vision into a reality.
          </p>

          <motion.div 
            className="contactInfo"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* 1. PHONE CARD */}
            <motion.div 
              className="infoBox"
              variants={itemVariants}
            >
              <div className="iconWrapper phone">
                <FaPhoneAlt />
              </div>
              <div className="infoDetails">
                <h4>Call Us Direct</h4>
                <a 
                  href="tel:+919175869470" 
                  className="linkText"
                  onClick={(e) => e.stopPropagation()}
                >
                  +91 91758 69470
                </a>
              </div>
            </motion.div>

            {/* 2. EMAIL CARD */}
            <motion.div
              className="infoBox"
              variants={itemVariants}
            >
              <div className="iconWrapper email">
                <FaEnvelope />
              </div>
              <div className="infoDetails">
                <h4>Email Us</h4>
                <a
                  href={`mailto:${userEmail}`}
                  onClick={handleEmailClick}
                  className="linkText"
                >
                  {userEmail}
                </a>
              </div>
            </motion.div>

            {/* 3. WHATSAPP CARD */}
            <motion.div
              className="infoBox"
              variants={itemVariants}
            >
              <div className="iconWrapper whatsapp">
                <FaWhatsapp />
              </div>
              <div className="infoDetails">
                <h4>WhatsApp Chat</h4>
                <a
                  href="https://wa.me/919175869470"
                  target="_blank"
                  rel="noreferrer"
                  className="linkText statusOnline"
                  onClick={(e) => e.stopPropagation()}
                >
                  Available 24/7 • Tap to chat
                </a>
              </div>
            </motion.div>

            {/* 4. LOCATION CARD (VASCO DA GAMA, GOA) */}
            <motion.div 
              className="infoBox"
              variants={itemVariants}
            >
              <div className="iconWrapper location">
                <FaMapMarkerAlt />
              </div>
              <div className="infoDetails">
                <h4>Location</h4>
                <a 
                  href="https://www.google.com/maps/search/?api=1&query=Vasco+da+Gama,+Goa,+India"
                  target="_blank"
                  rel="noreferrer"
                  className="linkText"
                  onClick={(e) => e.stopPropagation()}
                >
                  Vasco da Gama, Goa, India
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

            {/* RIGHT SECTION CARD */}
      <motion.div
        className="contactCard"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="card-inner layout-card-right">
          <span className="subtitle">OUR PROCESS</span>
          <h3>How We'll Build Your Website</h3>

          <p className="processIntro">
            From your first idea to the final launch, every project follows a
            simple, transparent process so you always know what's happening.
          </p>

          <motion.div
            className="featureList"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div
              className="feature"
              variants={itemVariants}
              whileHover={{ x: 4 }}
            >
              <div className="iconWrapper phone">
                <span>01</span>
              </div>

              <div>
                <h5>Free Consultation</h5>
                <p>
                  We discuss your business, goals, target audience, and the
                  features you need.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="feature"
              variants={itemVariants}
              whileHover={{ x: 4 }}
            >
              <div className="iconWrapper email">
                <span>02</span>
              </div>

              <div>
                <h5>Design & Planning</h5>
                <p>
                  A clean, modern design is created to match your brand and give
                  visitors the best experience.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="feature"
              variants={itemVariants}
              whileHover={{ x: 4 }}
            >
              <div className="iconWrapper whatsapp">
                <span>03</span>
              </div>

              <div>
                <h5>Development</h5>
                <p>
                  Your website is built using modern technologies with speed,
                  responsiveness, and SEO in mind.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="feature"
              variants={itemVariants}
              whileHover={{ x: 4 }}
            >
              <div className="iconWrapper location">
                <span>04</span>
              </div>

              <div>
                <h5>Launch & Support</h5>
                <p>
                  After testing, your website goes live and ongoing support is
                  available whenever you need updates.
                </p>
              </div>
            </motion.div>
          </motion.div>

          <motion.a
            href="https://wa.me/919175869470"
            target="_blank"
            rel="noreferrer"
            className="btn ctaButton"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onMouseMove={handleButtonMouseMove}
          >
            <span>Let's Build Something Amazing</span>
            <FaArrowRight style={{ zIndex: 3 }} />
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}

export default Contact;