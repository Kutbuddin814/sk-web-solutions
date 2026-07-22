import { Helmet } from "react-helmet-async";

function SEO({
  title,
  description,
  keywords,
  image = "https://skwebsolutions.co.in/preview.png",
  url = "https://skwebsolutions.co.in",
}) {
  return (
    <Helmet>
      <html lang="en" />

      <title>{title}</title>

      <meta charSet="UTF-8" />

      <meta name="viewport" content="width=device-width, initial-scale=1.0" />

      <meta name="description" content={description} />

      <meta name="keywords" content={keywords} />

      <meta name="author" content="SK Web Solutions" />

      <meta name="robots" content="index, follow" />

      <link rel="canonical" href={url} />

      {/* Open Graph */}

      <meta property="og:type" content="website" />

      <meta property="og:title" content={title} />

      <meta property="og:description" content={description} />

      <meta property="og:image" content={image} />

      <meta property="og:url" content={url} />

      <meta property="og:site_name" content="SK Web Solutions" />

      {/* Twitter */}

      <meta name="twitter:card" content="summary_large_image" />

      <meta name="twitter:title" content={title} />

      <meta name="twitter:description" content={description} />

      <meta name="twitter:image" content={image} />
    </Helmet>
  );
}

export default SEO;