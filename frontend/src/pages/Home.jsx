import React from "react";
import SEO from "../components/SEO";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Footer from "../components/Footer";
import WhyChooseUs from "../components/WhyChooseUs";
import Portfolio from "../components/Portfolio";
import Industries from "../components/Industries";
import Testimonials from "../components/Testimonials";
import CTA from "../components/CTA";
import Contact from "../components/Contact";

function Home() {
  return (
    <>
      <SEO
        title="SK Web Solutions | Website Design & Development Company in Goa"
        description="SK Web Solutions provides professional website design, web development, e-commerce websites, SEO, and digital solutions for businesses across Goa and India."
        keywords="Website Design Goa, Web Development Goa, React Developer Goa, Website Development Company Goa, E-commerce Website Goa, SEO Services Goa"
      />

      <Navbar />
      <Hero />
      <Services />
      <Industries />
      <WhyChooseUs />
      <Portfolio />
      <Testimonials />
      <CTA />
      <Contact />
      <Footer />
    </>
  );
}

export default Home;