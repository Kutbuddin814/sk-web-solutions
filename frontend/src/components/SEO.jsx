import React from "react";
import { Helmet } from "react-helmet-async";

function SEO({ config }) {
  return (
    <Helmet>
      <title>{config.title}</title>

      <meta charSet="UTF-8" />

      <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0"
      />

      <meta name="description" content={config.description} />

      <meta name="keywords" content={config.keywords} />

      <meta name="author" content="SK Web Solutions" />

      <meta name="robots" content="index,follow" />

      <link rel="canonical" href={config.url} />

      <meta property="og:type" content="website" />

      <meta property="og:title" content={config.title} />

      <meta property="og:description" content={config.description} />

      <meta
        property="og:image"
        content="https://skwebsolutions.co.in/preview.png"
      />

      <meta property="og:url" content={config.url} />

      <meta property="og:site_name" content="SK Web Solutions" />

      <meta
        name="twitter:card"
        content="summary_large_image"
      />

      <meta name="twitter:title" content={config.title} />

      <meta
        name="twitter:description"
        content={config.description}
      />

      <meta
        name="twitter:image"
        content="https://skwebsolutions.co.in/preview.png"
      />
    </Helmet>
  );
}

export default SEO;