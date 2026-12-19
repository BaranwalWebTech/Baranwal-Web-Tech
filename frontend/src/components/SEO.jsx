import { Helmet } from "react-helmet-async";

const SEO = ({
  title = "Baranwal Web & Tech | Website Design & Development",
  description = "Baranwal Web & Tech provides professional website design, web development, and digital solutions for businesses in Mumbai, India.",
  noIndex = false,
}) => {
  const siteName = "Baranwal Web & Tech";

  return (
    <Helmet>
      <title>{title}</title>

      <meta name="description" content={description} />

      <meta
        name="robots"
        content={noIndex ? "noindex, nofollow" : "index, follow"}
      />

      <meta property="og:title" content={title} />

      <meta property="og:description" content={description} />

      <meta property="og:type" content="website" />

      <meta property="og:site_name" content={siteName} />
    </Helmet>
  );
};

export default SEO;