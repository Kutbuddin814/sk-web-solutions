import React, { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FaQuoteLeft, FaStar } from "react-icons/fa";
import "../styles/Testimonials.css";

const testimonials = [
  {
    name: "Javid Tours & Travels",
    role: "Travel Agency",
    review:
      "The website looks incredibly professional and is effortless for our customers to use. The entire development process was smooth and the final result exceeded our expectations.",
  },
  {
    name: "Portfolio Project",
    role: "Personal Branding",
    review:
      "An exceptionally sleek, high-end developer portfolio engineered with blazing fast speeds, fluid responsive screens, and polished modern scroll animations.",
  },
  {
    name: "Oibre",
    role: "Service Platform",
    review:
      "A clean, production-grade microservice aggregator platform built using modern scalable layers, location logic, and fluid user journey maps.",
  },
];

// Apple-style Stagger Container Variant
const containerVariants = {
  hidden: { opacity: 1 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

// Card Animation Variant
const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.1, 0.25, 1.0],
    },
  },
};

// Device-Adaptive Card Component
function ResponsiveCard({ children, variants, isTouchDevice }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e) => {
    // Disable heavy calculations on mobile / touch devices
    if (isTouchDevice) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = (e.clientX - rect.left) / width - 0.5;
    const mouseY = (e.clientY - rect.top) / height - 0.5;

    x.set(mouseX);
    y.set(mouseY);

    const spotlightX = e.clientX - rect.left;
    const spotlightY = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--x", `${spotlightX}px`);
    e.currentTarget.style.setProperty("--y", `${spotlightY}px`);
  };

  const handleMouseLeave = () => {
    if (isTouchDevice) return;
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      className="shimmer-card testimonialCard"
      variants={variants}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: isTouchDevice ? 0 : rotateX,
        rotateY: isTouchDevice ? 0 : rotateY,
        transformStyle: isTouchDevice ? "flat" : "preserve-3d",
      }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.div>
  );
}

function Testimonials() {
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Detect mobile touch devices or reduced motion preference
    const checkTouch = () => {
      setIsTouchDevice(
        "ontouchstart" in window ||
          navigator.maxTouchPoints > 0 ||
          window.matchMedia("(max-width: 768px)").matches
      );
    };

    checkTouch();
    window.addEventListener("resize", checkTouch);
    return () => window.removeEventListener("resize", checkTouch);
  }, []);

  return (
    <section className="testimonials">
      {/* Dynamic Floating Glass Orbs Backdrop */}
      <div className="glass-orbs-container">
        <motion.div
          className="glass-orb orb-1"
          animate={
            isTouchDevice
              ? {}
              : {
                  x: [0, 40, -20, 0],
                  y: [0, -30, 25, 0],
                  scale: [1, 1.1, 0.95, 1],
                }
          }
          transition={{
            duration: 18,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="glass-orb orb-2"
          animate={
            isTouchDevice
              ? {}
              : {
                  x: [0, -50, 30, 0],
                  y: [0, 40, -20, 0],
                  scale: [1, 0.9, 1.1, 1],
                }
          }
          transition={{
            duration: 22,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="glass-orb orb-3"
          animate={
            isTouchDevice
              ? {}
              : {
                  x: [0, 30, -40, 0],
                  y: [0, -40, 20, 0],
                  scale: [0.95, 1.1, 1, 0.95],
                }
          }
          transition={{
            duration: 26,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Header Block */}
      <motion.div
        className="testimonialsHeader"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        viewport={{ once: true, margin: "-50px" }}
      >
        <span className="testimonialsTag">CLIENT REVIEWS</span>
        <h2 className="shine-text-testimonials">What Our Clients Say</h2>
        <p className="testimonialSub">
          We focus on absolute code quality, blazing production performance, and long-term ecosystem maintenance.
        </p>
      </motion.div>

      {/* Responsive Grid Container */}
      <motion.div
        className="testimonialGrid"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-50px" }}
      >
        {testimonials.map((item, index) => (
          <ResponsiveCard key={index} variants={itemVariants} isTouchDevice={isTouchDevice}>
            <div className="card-inner-testimonials">
              {/* Spotlight Glow Layer (Disabled on Touch) */}
              {!isTouchDevice && <div className="card-spotlight-glow" />}

              <div className="cardTopBar">
                <div className="quoteWrapper float-element-lg">
                  <FaQuoteLeft className="quoteIcon" />
                </div>
                <div className="stars float-element-sm">
                  {[...Array(5)].map((_, idx) => (
                    <FaStar key={idx} />
                  ))}
                </div>
              </div>

              <p className="reviewText float-element-md">"{item.review}"</p>

              <div className="clientProfile float-element-sm">
                <h3>{item.name}</h3>
                <span>{item.role}</span>
              </div>
            </div>
          </ResponsiveCard>
        ))}
      </motion.div>
    </section>
  );
}

export default Testimonials;