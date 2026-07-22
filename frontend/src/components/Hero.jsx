import React from "react";
import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaCheckCircle,
  FaRocket,
  FaGlobe,
  FaWhatsapp,
} from "react-icons/fa";
import { handleButtonMouseMove } from "../utils/trackMouse";
import ImageSlider from "./ImageSlider"; 
import "../styles/Hero.css";

// Parent Container Orchestration
const textContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const textItemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 90, damping: 15 },
  },
};

// Continuous subtle floating loop configuration
const floatAnimation = (yOffset, duration) => ({
  animate: {
    y: [0, yOffset, 0],
    transition: {
      duration: duration,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
});

function Hero() {
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <section id="home" className="hero">
      {/* Background Radial Ambient Blobs */}
      <div className="heroBlur blurOne"></div>
      <div className="heroBlur blurTwo"></div>

      {/* LEFT CONTENT LAYOUT */}
      <motion.div
        className="heroLeft"
        variants={textContainerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="shimmer-card hero-left-shimmer">
          <div className="card-inner-hero">
            <div className="card-dock-glow" />

            <motion.div className="heroTag" variants={textItemVariants}>
              🚀 Premium Web Design & Development
            </motion.div>

            <motion.h1 variants={textItemVariants}>
              We Build <span className="shine-text-hero">High-Converting Websites</span> That Drive Business Growth.
            </motion.h1>

            <motion.p className="heroDesc" variants={textItemVariants}>
              We design modern, lighting-fast, and SEO-friendly web architectures tailored 
              for local businesses, global agencies, and startups. Built to turn casual 
              visitors into loyal customers.
            </motion.p>

            {/* FEATURES BADGES */}
            <motion.div className="heroFeatures" variants={textItemVariants}>
              <motion.div whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.98 }}>
                <FaCheckCircle /> Responsive Layouts
              </motion.div>
              <motion.div whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.98 }}>
                <FaCheckCircle /> SEO Architecture
              </motion.div>
              <motion.div whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.98 }}>
                <FaCheckCircle /> Blazing Fast Speed
              </motion.div>
            </motion.div>

            {/* INTERACTIVE CALL-TO-ACTIONS */}
            <motion.div className="heroButtons" variants={textItemVariants}>
              <motion.button
                className="btn primaryBtn"
                onClick={() => scrollToSection("contact")}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                onMouseMove={handleButtonMouseMove}
              >
                <span>Get Free Quote</span>
                <FaArrowRight className="btnArrow" style={{ zIndex: 3 }} />
              </motion.button>

              <motion.button
                className="btn secondaryBtn"
                onClick={() => scrollToSection("portfolio")}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>View Our Work</span>
                <FaArrowRight className="btnArrow" />
              </motion.button>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* RIGHT PREVIEW ILLUSTRATION */}
      <motion.div
        className="heroRight"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, cubicBezier: [0.16, 1, 0.3, 1], delay: 0.2 }}
      >
        <div className="interactiveWrapper">
          
          {/* Top Floating Metric Badge */}
          <motion.div
            className="floatingWrapper topPosition"
            variants={floatAnimation(-14, 4)}
            animate="animate"
          >
            <motion.div 
              className="shimmer-card floatingCard"
              whileHover={{ scale: 1.06, y: -4 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="card-inner-floating">
                <FaRocket className="cardIcon rocket" />
                <div>
                  <h4>5+</h4>
                  <span>Projects Live</span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Bottom Floating Metric Badge */}
          <motion.div
            className="floatingWrapper bottomPosition"
            variants={floatAnimation(14, 4.5)}
            animate="animate"
          >
            <motion.div 
              className="shimmer-card floatingCard"
              whileHover={{ scale: 1.06, y: -4 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="card-inner-floating">
                <FaGlobe className="cardIcon globe" />
                <div>
                  <h4>100%</h4>
                  <span>Responsive</span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Premium Mac / Safari App Shell Wrapper */}
          <motion.div 
            className="shimmer-card browser"
            variants={floatAnimation(-8, 6)}
            animate="animate"
          >
            <div className="card-inner-browser">
              <div className="browserBar">
                <div className="macWindowDots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <div className="safariAddressField">
                  <span className="secureLock">🔒</span> www.agencyportfolio.com
                </div>
              </div>

              <div className="browserContent">
                <div className="browserMainDisplay">
                  
                  {/* Embedded interactive custom split slider container */}
                  <div className="showcaseHeroScreen">
                    <ImageSlider />
                    
                    {/* Overlaid Brand Metadata */}
                    <div className="projectOverlayBrand">
                      <h4>Javid Tours & Travels</h4>
                      <span>Premium Transport in Goa</span>
                    </div>
                  </div>
                  
                  {/* Case Study Spec Sheets */}
                  <div className="projectMetaStats">
                    <h6>Case Study</h6>
                    <p className="metaField"><strong>Industry:</strong> Travel & Logistics</p>
                    <p className="metaField"><strong>Tech:</strong> React / Custom CSS</p>
                    <div className="metricBadgeGrowth">
                      Fleet Booking Engine
                    </div>
                  </div>
                </div>

                {/* Lower Navigation Thumbnails */}
                <div className="browserCards">
                  <div className="portfolioMiniThumb activeThumb">
                    <h6>Travel Platform</h6>
                    <span>Goa transport booking</span>
                  </div>
                  <div className="portfolioMiniThumb">
                    <h6>Business Portal</h6>
                    <span>Custom corporate UI</span>
                  </div>
                  <div className="portfolioMiniThumb">
                    <h6>Portfolio Grids</h6>
                    <span>Creative layouts</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Floating WhatsApp Action Trigger */}
          <motion.a
            href="https://wa.me/919175869470"
            target="_blank"
            rel="noreferrer"
            className="chatBadge"
            variants={floatAnimation(-6, 3.5)}
            animate="animate"
            whileHover={{ scale: 1.05, y: -4, boxShadow: "0 20px 40px rgba(34, 197, 94, 0.4)" }}
            whileTap={{ scale: 0.95 }}
          >
            <FaWhatsapp />
            <span>Chat Live Now</span>
          </motion.a>

        </div>
      </motion.div>
    </section>
  );
}

export default Hero;