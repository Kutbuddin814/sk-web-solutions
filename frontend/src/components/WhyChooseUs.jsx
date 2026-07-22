import React from "react";
import { motion } from "framer-motion";
import {
  FaBolt,
  FaMobileAlt,
  FaSearch,
  FaHeadset,
  FaPalette,
  FaShieldAlt,
} from "react-icons/fa";
import "../styles/WhyChooseUs.css";

const features = [
  {
    icon: <FaBolt />,
    title: "Fast Performance",
    desc: "Optimized architectures that load instantly, maximizing user retention and minimizing bounce rates.",
    colorClass: "bolt",
  },
  {
    icon: <FaMobileAlt />,
    title: "Fully Responsive",
    desc: "Fluid layout adaptations crafted to display perfectly on desktops, tablets, and mobile devices.",
    colorClass: "responsive",
  },
  {
    icon: <FaSearch />,
    title: "SEO Friendly",
    desc: "Engineered with modern semantic markup and indexing best practices to stand out on search engines.",
    colorClass: "seo",
  },
  {
    icon: <FaPalette />,
    title: "Modern Design",
    desc: "Bespoke, high-end interfaces carefully curated to match your company's absolute brand identity.",
    colorClass: "design",
  },
  {
    icon: <FaHeadset />,
    title: "After-Sales Support",
    desc: "We stand by our deployment. Enjoy ongoing post-launch maintenance, troubleshooting, and direct updates.",
    colorClass: "support",
  },
  {
    icon: <FaShieldAlt />,
    title: "Reliable & Secure",
    desc: "Hardened, stable web structures deploying security frameworks to keep corporate databases safe.",
    colorClass: "secure",
  },
];

// Parent container layout variants
const gridContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardItemVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 90, damping: 15 },
  },
};

function WhyChooseUs() {
  return (
    <section className="whySection">
      {/* Background Ambient Blooms matching global styles */}
      <motion.div
        className="blob blob-why-1"
        animate={{ x: [0, 30, 0], y: [0, -40, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="blob blob-why-2"
        animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Structural Heading Block */}
      <motion.div
        className="whyHeader"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <span className="whyTag">OUR VALUE PROPOSITION</span>
        <h2 className="shine-text-why">Why Choose SK Web Solutions?</h2>
        <p className="whySubtitle">
          We strip away complexity to build secure, ultra-fast websites focused purely on expanding your business scale.
        </p>
      </motion.div>

      {/* Grid Interface System */}
      <motion.div
        className="whyGrid"
        variants={gridContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        {features.map((item, index) => (
          <motion.div
            className="shimmer-card whyCard"
            key={index}
            variants={cardItemVariants}
            whileHover={{ y: -8 }}
            whileTap={{ scale: 0.99 }}
          >
            <div className="card-inner-why">
              {/* Interactive Internal Glow Sheet */}
              <div className="card-dock-glow" />

              <motion.div 
                className={`whyIcon ${item.colorClass}`}
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 400, damping: 12 }}
              >
                {item.icon}
              </motion.div>
              
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

export default WhyChooseUs;