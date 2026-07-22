import React, { useState, useEffect } from "react";
import { motion, useTime, useTransform } from "framer-motion";

// Import your 8 scenic images from your assets directory
import i1 from "../assets/i1.png";
import i2 from "../assets/i2.png";
import i3 from "../assets/i3.png";
import i4 from "../assets/i4.png";
import i5 from "../assets/i5.png";
import i6 from "../assets/i6.png";
import i7 from "../assets/i7.png";
import i8 from "../assets/i8.png";

import "../styles/Industries.css";

const industries = [
  { img: i1, title: "Travel Agencies" },
  { img: i2, title: "Hotels & Resorts" },
  { img: i3, title: "Restaurants & Cafes" },
  { img: i4, title: "Retail Stores" },
  { img: i5, title: "Clinics" },
  { img: i6, title: "Gyms & Fitness" },
  { img: i7, title: "Schools & Institutes" },
  { img: i8, title: "Corporate Businesses" },
];

function Industries() {
  const time = useTime();
  const [windowWidth, setWindowWidth] = useState(typeof window !== "undefined" ? window.innerWidth : 1200);

  // Track viewport changes live to resize the orbit path coordinates dynamically
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Compute adaptive radii depending on mobile vs tablet vs desktop breaklines
  let radiusX = 390;
  let radiusY = 120;

  if (windowWidth <= 1024 && windowWidth > 768) {
    // Tablet sizing presets
    radiusX = 280;
    radiusY = 90;
  } else if (windowWidth <= 768) {
    // Mobile fallback tracker sizes
    radiusX = 0;
    radiusY = 0;
  }

  return (
    <section className="industries">
      {/* Background Radial Ambient Blobs */}
      <motion.div
        className="blob blob-ind-1"
        animate={{ x: [0, 30, 0], y: [0, -40, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="blob blob-ind-2"
        animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="industriesHeader">
        <span className="sectionSubtitle">INDUSTRIES WE SERVE</span>
        <h2 className="shine-text-ind">Tailored Digital Architectures</h2>
        <p>
          We build modern, high-conversion web solutions engineered explicitly to 
          meet the strategic demands of diverse industries.
        </p>
      </div>

      {/* DESKTOP & TABLET VIEW: Tilted Orbiting Image Wheel */}
      <div className="wheelWrapper">
        <div className="industryWheel">
          {industries.map((industry, index) => {
            const baseAngle = (index / industries.length) * 360;

            const x = useTransform(time, (t) => {
              const currentAngle = baseAngle - (t * 0.006); // Slowed down slightly for smooth reading
              return radiusX * Math.cos((currentAngle * Math.PI) / 180);
            });

            const y = useTransform(time, (t) => {
              const currentAngle = baseAngle - (t * 0.006);
              return radiusY * Math.sin((currentAngle * Math.PI) / 180);
            });

            const zIndexPriority = useTransform(time, (t) => {
              const currentAngle = baseAngle - (t * 0.006);
              const currentY = radiusY * Math.sin((currentAngle * Math.PI) / 180);
              return Math.round(currentY + radiusY) + 10;
            });

            return (
              <motion.div
                className="wheelCardPositioner"
                key={index}
                style={{
                  x: x,
                  y: y,
                  zIndex: zIndexPriority,
                  left: "50%",
                  top: "50%",
                }}
              >
                <motion.div
                  className="industryCard"
                  style={{ x: "-50%", y: "-50%" }}
                  whileHover={{ scale: 1.06, zIndex: 999 }}
                  whileTap={{ scale: 0.96 }}
                >
                  <div className="card-inner-ind">
                    <div className="card-dock-glow" />
                    <div className="imageContainer">
                      <img src={industry.img} alt={industry.title} className="industryImg" />
                    </div>
                    <h3>{industry.title}</h3>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* MOBILE ONLY VIEW: Touch-optimized Interactive Responsive Grid */}
      <div className="mobileIndustryGrid">
        {industries.map((industry, index) => (
          <motion.div 
            className="industryCard mobileCard" 
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
          >
            <div className="card-inner-ind">
              <div className="imageContainer">
                <img src={industry.img} alt={industry.title} className="industryImg" />
              </div>
              <h3>{industry.title}</h3>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Industries;