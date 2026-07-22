import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";
import { handleButtonMouseMove } from "../utils/trackMouse";
import logoImg from "../assets/logo.png"; 
import "../styles/Navbar.css";

const menuLinks = [
  { id: "home", label: "Home" },
  { id: "services", label: "Services" },
  { id: "portfolio", label: "Portfolio" },
  { id: "contact", label: "Contact" },
];

const sideContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.15,
    },
  },
};

const sideItemVariants = {
  hidden: { opacity: 0, x: 25 },
  visible: { 
    opacity: 1, 
    x: 0, 
    transition: { type: "spring", stiffness: 120, damping: 20 } 
  },
};

const desktopMenuVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const desktopItemVariants = {
  hidden: { opacity: 0, x: 15 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { type: "tween", ease: "easeOut", duration: 0.35 }
  },
};

function Navbar() {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showLinks, setShowLinks] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkDeviceSize = () => {
      setIsMobile(window.innerWidth <= 992);
    };

    checkDeviceSize();
    window.addEventListener("resize", checkDeviceSize);

    const timer = setTimeout(() => {
      setShowLinks(true);
    }, 1000);

    const sections = document.querySelectorAll("section[id]");

    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      let current = "home";
      sections.forEach((section) => {
        const top = section.offsetTop - 140;
        const height = section.offsetHeight;

        if (window.scrollY >= top && window.scrollY < top + height) {
          current = section.getAttribute("id");
        }
      });

      setActive(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", checkDeviceSize);
      clearTimeout(timer);
    };
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <>
      <motion.nav
        className={`navbar ${scrolled ? "scrolled" : ""}`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 120, damping: 20 }}
      >
        <div className="navContainer">
          
          {/* Logo Container System */}
          <motion.div 
            layout={!isMobile}
            transition={{ type: "tween", ease: "easeInOut", duration: 0.55 }}
            className={`logoWrapper ${(!showLinks && !isMobile) ? "is-centered" : "is-left"}`}
          >
            <div className="logo" onClick={() => scrollTo("home")}>
              {/* Text span has been removed here to leave only the graphic asset */}
              <img src={logoImg} alt="Logo" className="logoImg" />
            </div>
          </motion.div>

          {/* Desktop Navigation Panel Wrapper */}
          <div className={`desktopNavWrapper ${showLinks ? "visible" : "hidden"}`}>
            <motion.ul 
              className="navLinks desktopMenu"
              variants={desktopMenuVariants}
              initial="hidden"
              animate={showLinks ? "visible" : "hidden"}
            >
              {menuLinks.map((link) => (
                <motion.li
                  key={link.id}
                  className={active === link.id ? "active" : ""}
                  onClick={() => scrollTo(link.id)}
                  variants={desktopItemVariants}
                >
                  <span className="nav-label-text">{link.label}</span>
                  {active === link.id && (
                    <motion.div
                      layoutId="activePill"
                      className="activeIndicator"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </motion.li>
              ))}
            </motion.ul>

            {/* Desktop Spotlight Conversion CTA Button */}
            <motion.button
              className="btn quoteBtn desktopBtn"
              onClick={() => scrollTo("contact")}
              variants={desktopItemVariants}
              initial="hidden"
              animate={showLinks ? "visible" : "hidden"}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onMouseMove={handleButtonMouseMove}
            >
              <span>Get Free Quote</span>
            </motion.button>
          </div>

          {/* Mobile Menu Open Action Trigger Button */}
          <motion.div 
            className="menuIcon" 
            onClick={() => setMenuOpen(true)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <FaBars />
          </motion.div>
        </div>
      </motion.nav>

      {/* Hardware Accelerated Drawer Overlay System */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="menuOverlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
            />

            <motion.div
              className="mobileMenuContainer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 380, damping: 35 }}
            >
              <div className="drawerCloseIcon" onClick={() => setMenuOpen(false)}>
                <FaTimes />
              </div>

              <motion.ul 
                className="mobileNavLinks"
                variants={sideContainerVariants}
                initial="hidden"
                animate="visible"
              >
                {menuLinks.map((link) => (
                  <motion.li
                    key={link.id}
                    className={active === link.id ? "activeMobile" : ""}
                    onClick={() => scrollTo(link.id)}
                    variants={sideItemVariants}
                    whileTap={{ scale: 0.96 }}
                  >
                    {link.label}
                  </motion.li>
                ))}
                
                <motion.button
                  className="btn quoteBtn mobileBtn"
                  onClick={() => scrollTo("contact")}
                  variants={sideItemVariants}
                  whileTap={{ scale: 0.96 }}
                  onMouseMove={handleButtonMouseMove}
                >
                  <span>Get Free Quote</span>
                </motion.button>
              </motion.ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;