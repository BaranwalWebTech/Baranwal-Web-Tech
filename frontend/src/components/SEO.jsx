import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";

const SEO = ({
  title = "Baranwal Web & Tech | Website Design & Development",
  description = "Baranwal Web & Tech provides professional website design, web development, and digital solutions for businesses in Mumbai, India.",
  noIndex = false,
}) => {
  const siteName = "Baranwal Web & Tech";
  const { pathname } = useLocation();

  const canonicalUrl = `https://baranwal-web-tech.vercel.app${pathname}`;

  return (
    <Helmet>
      <title>{title}</title>

      <meta name="description" content={description} />

      <meta
        name="robots"
        content={noIndex ? "noindex, nofollow" : "index, follow"}
      />

      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:url" content={canonicalUrl} />

      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  );
};

export default SEO;
