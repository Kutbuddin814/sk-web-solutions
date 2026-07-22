import React from "react";
import { Helmet } from "react-helmet-async";

function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",

    name: "SK Web Solutions",

    url: "https://skwebsolutions.co.in",

    logo: "https://skwebsolutions.co.in/logo.png",

    image: "https://skwebsolutions.co.in/preview.png",

    description:
      "SK Web Solutions is a website development company in Goa providing professional website design, web development, e-commerce websites, React development, SEO-friendly websites and digital solutions.",

    telephone: "+91-9175869470",

    email: "kutbuddinshaikh814@gmail.com",

    address: {
      "@type": "PostalAddress",
      addressLocality: "Vasco da Gama",
      addressRegion: "Goa",
      postalCode: "403802",
      addressCountry: "IN",
    },

    areaServed: [
      {
        "@type": "State",
        name: "Goa",
      },
      {
        "@type": "Country",
        name: "India",
      },
    ],

    sameAs: [
      "https://github.com/Kutbuddin814",
      "https://www.linkedin.com/",
      "https://www.instagram.com/",
    ],

    priceRange: "₹₹",

    serviceType: [
      "Website Development",
      "Website Design",
      "Web Application Development",
      "React Development",
      "E-commerce Website Development",
      "Business Website Development",
      "Landing Page Development",
      "Portfolio Website Development",
      "Website Maintenance",
      "SEO Friendly Websites",
    ],
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
}

export default LocalBusinessSchema;