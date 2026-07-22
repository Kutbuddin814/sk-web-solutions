import React from "react";

import SEO from "../components/SEO";
import seoConfig from "../config/seoConfig";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Services from "../components/Services";
import Industries from "../components/Industries";
import WhyChooseUs from "../components/WhyChooseUs";
import Portfolio from "../components/Portfolio";
import Testimonials from "../components/Testimonials";
import CTA from "../components/CTA";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import LocalBusinessSchema from "../components/LocalBusinessSchema";

function Home() {
  return (
    <>
      <SEO config={seoConfig.home} />
      <LocalBusinessSchema />

      <Navbar />

      <Hero />

      <About />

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