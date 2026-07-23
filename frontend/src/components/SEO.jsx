import React from "react";
import { Helmet } from "react-helmet-async";

function SEO({ config }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "SK Web Solutions",
    url: "https://skwebsolutions.co.in",
    logo: "https://skwebsolutions.co.in/favicon.ico",
    image: "https://skwebsolutions.co.in/preview.png",
    description:
      "SK Web Solutions provides professional web design, MERN stack development, React websites, business websites, SEO optimization, and modern web solutions.",
    telephone: "+91-9175869470",
    email: "skwebsolutions8@gmail.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Vasco da Gama",
      addressRegion: "Goa",
      addressCountry: "IN",
    },
    areaServed: "India",
    priceRange: "₹₹",
    sameAs: [
      "https://github.com/Kutbuddin814"
    ],
  };

  return (
    <Helmet>
      {/* Basic SEO */}
      <title>{config.title}</title>

      <meta charSet="UTF-8" />

      <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0"
      />

      <meta
        name="description"
        content={config.description}
      />

      <meta
        name="keywords"
        content={config.keywords}
      />

      <meta
        name="author"
        content="SK Web Solutions"
      />

      <meta
        name="robots"
        content="index, follow"
      />

      <meta
        name="theme-color"
        content="#2563eb"
      />

      <link
        rel="canonical"
        href={config.url}
      />

      <link
        rel="icon"
        href="/favicon.ico"
      />

      {/* Open Graph */}
      <meta
        property="og:type"
        content="website"
      />

      <meta
        property="og:title"
        content={config.title}
      />

      <meta
        property="og:description"
        content={config.description}
      />

      <meta
        property="og:url"
        content={config.url}
      />

      <meta
        property="og:site_name"
        content="SK Web Solutions"
      />

      <meta
        property="og:image"
        content="https://skwebsolutions.co.in/preview.png"
      />

      <meta
        property="og:image:alt"
        content="SK Web Solutions"
      />

      {/* Twitter */}
      <meta
        name="twitter:card"
        content="summary_large_image"
      />

      <meta
        name="twitter:title"
        content={config.title}
      />

      <meta
        name="twitter:description"
        content={config.description}
      />

      <meta
        name="twitter:image"
        content="https://skwebsolutions.co.in/preview.png"
      />

      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
}

export default SEO;