
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  Globe,
  ShoppingCart,
  Code,
  ChartNoAxesColumnIncreasing,
  RefreshCw,
  Search,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const services = [
  {
    slug: "website-development",
    icon: Globe,
    title: "Website Development",
    description:
      "Professional, responsive websites that help your business build a strong online presence.",
    features: [
      "Responsive website design",
      "Modern user interfaces",
      "Fast-loading pages",
      "Mobile-friendly development",
    ],
  },
  {
    slug: "ecommerce",
    icon: ShoppingCart,
    title: "E-commerce Solutions",
    description:
      "Powerful online stores that make it easier to showcase products and sell online.",
    features: [
      "Online product catalogues",
      "Shopping cart experience",
      "Order management",
      "Responsive storefronts",
    ],
  },
  {
    slug: "custom-web-applications",
    icon: Code,
    title: "Custom Web Applications",
    description:
      "Tailored web applications built around your unique business workflows and requirements.",
    features: [
      "Custom functionality",
      "User authentication",
      "Database integration",
      "Business workflow solutions",
    ],
  },
  {
    slug: "admin-dashboards",
    icon: ChartNoAxesColumnIncreasing,
    title: "Admin Dashboards & Analytics",
    description:
      "Organized dashboards that help you manage information and understand business activity.",
    features: [
      "Admin panels",
      "Data visualization",
      "Management interfaces",
      "Reporting dashboards",
    ],
  },
  {
    slug: "website-redesign",
    icon: RefreshCw,
    title: "Website Redesign & Maintenance",
    description:
      "Refresh your existing website with a modern appearance and ongoing technical improvements.",
    features: [
      "Modern visual redesign",
      "Responsive improvements",
      "Bug fixes and updates",
      "Website maintenance",
    ],
  },
  {
    slug: "seo",
    icon: Search,
    title: "SEO Services",
    description:
      "Improve your website's search visibility with practical search engine optimization.",
    features: [
      "On-page SEO improvements",
      "Page titles and metadata",
      "Technical SEO checks",
      "Website performance improvements",
    ],
  },
];

const ServicesPage = () => {
  const { slug } = useParams();

  const selectedService = services.find(
    (service) => service.slug === slug
  );

  const seoTitle = selectedService
    ? `${selectedService.title} | Baranwal Web & Tech`
    : "Website Development & Digital Services | Baranwal Web & Tech";

  const seoDescription = selectedService
    ? `${selectedService.description} Contact Baranwal Web & Tech in Mumbai to discuss your project.`
    : "Explore website development, e-commerce solutions, custom web applications, admin dashboards, website redesign, and SEO services by Baranwal Web & Tech in Mumbai.";

  return (
    <>
      <Helmet>
        <title>{seoTitle}</title>
        <meta name="description" content={seoDescription} />
      </Helmet>

      <style>{`
        .bwt-services-page {
          min-height: 100vh;
          padding: 65px 30px 85px;
          color: #ffffff;
          background:
            radial-gradient(
              ellipse at 85% 15%,
              rgba(0, 115, 255, 0.15),
              transparent 35%
            ),
            #030c1d;
        }

        .bwt-services-page-inner {
          max-width: 1360px;
          margin: 0 auto;
        }

        .bwt-services-page-heading {
          max-width: 780px;
          margin-bottom: 48px;
        }

        .bwt-services-eyebrow {
          color: #00aaff;
          font-size: 14px;
          font-weight: 800;
          letter-spacing: 2.5px;
          text-transform: uppercase;
        }

        .bwt-services-page-heading h1 {
          margin: 17px 0;
          color: #ffffff;
          font-size: clamp(38px, 5vw, 64px);
          line-height: 1.08;
          font-weight: 800;
        }

        .bwt-services-page-heading p {
          color: #b8c5d8;
          font-size: 18px;
          line-height: 1.8;
          max-width: 680px;
          margin: 0;
        }

        .bwt-services-page-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
        }

        .bwt-services-page-card {
          min-height: 255px;
          padding: 28px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          background: #071426;
          border: 1px solid #203751;
          border-radius: 18px;
          text-decoration: none;
          transition:
            transform .25s ease,
            border-color .25s ease,
            background .25s ease;
        }

        .bwt-services-page-card:hover {
          transform: translateY(-5px);
          border-color: #009eff;
          background: #0a1b32;
        }

        .bwt-services-page-icon {
          width: 54px;
          height: 54px;
          display: grid;
          place-items: center;
          color: #00aeff;
          background: rgba(0, 158, 255, .10);
          border: 1px solid rgba(0, 158, 255, .20);
          border-radius: 14px;
        }

        .bwt-services-page-icon svg {
          width: 27px;
          height: 27px;
          stroke-width: 1.8;
        }

        .bwt-services-page-card h2 {
          color: #ffffff;
          font-size: 21px;
          margin: 22px 0 10px;
        }

        .bwt-services-page-card p {
          color: #aebdd0;
          font-size: 15px;
          line-height: 1.7;
          margin: 0 0 22px;
        }

        .bwt-services-page-card-link {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          margin-top: auto;
          color: #12aaff;
          font-size: 14px;
          font-weight: 700;
        }

        .bwt-services-page-card-link svg {
          width: 17px;
          height: 17px;
        }

        .bwt-service-detail {
          max-width: 1050px;
        }

        .bwt-service-back {
          display: inline-flex;
          color: #11aaff;
          text-decoration: none;
          font-size: 14px;
          margin-bottom: 35px;
        }

        .bwt-service-detail h1 {
          color: #fff;
          font-size: clamp(38px, 5vw, 64px);
          line-height: 1.1;
          margin: 18px 0;
        }

        .bwt-service-detail-intro {
          max-width: 750px;
          color: #b8c5d8;
          font-size: 18px;
          line-height: 1.8;
        }

        .bwt-service-detail h2 {
          color: #ffffff;
        }

        .bwt-service-features {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
          margin: 40px 0;
        }

        .bwt-service-feature {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 18px;
          color: #e7f0fc;
          background: #071426;
          border: 1px solid #203751;
          border-radius: 12px;
        }

        .bwt-service-feature svg {
          width: 20px;
          height: 20px;
          flex-shrink: 0;
          color: #00aeff;
        }

        .bwt-service-cta {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          padding: 14px 23px;
          color: #ffffff;
          background: #087ee5;
          border-radius: 30px;
          text-decoration: none;
          font-weight: 700;
          transition: background .2s ease;
        }

        .bwt-service-cta:hover {
          background: #0067c8;
        }

        @media (max-width: 900px) {
          .bwt-services-page-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 600px) {
          .bwt-services-page {
            padding: 65px 18px 60px;
          }

          .bwt-services-page-heading {
            margin-bottom: 30px;
          }

          .bwt-services-eyebrow {
            font-size: 12px;
          }

          .bwt-services-page-heading h1 {
            font-size: clamp(36px, 10vw, 48px);
            line-height: 1.12;
            margin: 17px 0;
          }

          .bwt-services-page-heading p,
          .bwt-service-detail-intro {
            font-size: 15px;
            line-height: 1.8;
          }

          .bwt-services-page-grid {
            grid-template-columns: 1fr;
            gap: 14px;
          }

          .bwt-services-page-card {
            min-height: 220px;
            padding: 23px;
          }

          .bwt-services-page-card h2 {
            font-size: 19px;
          }

          .bwt-service-features {
            grid-template-columns: 1fr;
            gap: 10px;
          }

          .bwt-service-back {
            margin-bottom: 25px;
          }
        }
      `}</style>

      <main className="bwt-services-page">
        <div className="bwt-services-page-inner">
          {selectedService ? (
            <article className="bwt-service-detail">
              <Link to="/services" className="bwt-service-back">
                ← Back to all services
              </Link>

              <div className="bwt-services-eyebrow">
                BWT DIGITAL SERVICES
              </div>

              <h1>{selectedService.title}</h1>

              <p className="bwt-service-detail-intro">
                {selectedService.description}
              </p>

              <h2>What We Offer</h2>

              <div className="bwt-service-features">
                {selectedService.features.map((feature) => (
                  <div className="bwt-service-feature" key={feature}>
                    <CheckCircle2 />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <Link to="/contact" className="bwt-service-cta">
                Discuss Your Project <ArrowRight />
              </Link>
            </article>
          ) : (
            <>
              <div className="bwt-services-page-heading">
                <span className="bwt-services-eyebrow">
                  WHAT WE DO
                </span>

                <h1>Digital Solutions Built for Your Business</h1>

                <p>
                  From professional websites to custom web applications,
                  explore the digital services offered by Baranwal Web & Tech.
                </p>
              </div>

              <div className="bwt-services-page-grid">
                {services.map((service) => {
                  const Icon = service.icon;

                  return (
                    <Link
                      to={`/services/${service.slug}`}
                      className="bwt-services-page-card"
                      key={service.slug}
                    >
                      <div className="bwt-services-page-icon">
                        <Icon />
                      </div>

                      <h2>{service.title}</h2>
                      <p>{service.description}</p>

                      <span className="bwt-services-page-card-link">
                        Explore Service <ArrowRight />
                      </span>
                    </Link>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </main>
    </>
  );
};

export default ServicesPage;
