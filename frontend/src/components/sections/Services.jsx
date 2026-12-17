
import React from "react";
import { Link } from "react-router-dom";
import {
  Globe,
  ShoppingCart,
  Code,
  ChartNoAxesColumnIncreasing,
  RefreshCw,
  Search,
} from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: <Globe />,
      title: <>Website<br />Development</>,
      path: "/services/website-development",
    },
    {
      icon: <ShoppingCart />,
      title: <>E-commerce<br />Solutions</>,
      path: "/services/ecommerce",
    },
    {
      icon: <Code />,
      title: <>Custom Web<br />Applications</>,
      path: "/services/custom-web-applications",
    },
    {
      icon: <ChartNoAxesColumnIncreasing />,
      title: <>Admin Dashboards<br />& Analytics</>,
      path: "/services/admin-dashboards",
    },
    {
      icon: <RefreshCw />,
      title: <>Website Redesign<br />& Maintenance</>,
      path: "/services/website-redesign",
    },
    {
      icon: <Search />,
      title: <>SEO Services</>,
      path: "/services/seo",
    },
  ];

  return (
    <>
      <style>{`
        .bwt-services-section {
          position: relative;
          z-index: 5;
          margin-top: -45px;
          padding: 0 30px 55px;
          background: transparent;
        }

        .bwt-services-container {
          max-width: 1360px;
          margin: auto;
          padding: 22px 25px 20px;
          background: #050f20;
          border: 1px solid #263b55;
          border-radius: 25px;
          box-shadow: 0 15px 40px rgba(0,0,0,0.12);
        }

        .bwt-services-heading {
          text-align: center;
          margin-bottom: 10px;
        }

        .bwt-services-heading span {
          color: #009eff;
          font-size: 15px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .bwt-services-heading h2 {
          color: #ffffff;
          font-size: 24px;
          font-weight: 800;
          margin-top: 7px;
        }

        .bwt-services-grid {
          display: grid;
          grid-template-columns: repeat(6, minmax(0, 1fr));
          gap: 12px;
          margin-top: 8px;
        }

        .bwt-service-card {
          min-height: 94px;
          padding: 13px 17px;
          background: #071426;
          border: 1px solid #263b55;
          border-radius: 15px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          text-decoration: none;
          transition: all 0.25s ease;
        }

        .bwt-service-card:hover {
          border-color: #079eff;
          background: #0b1c34;
          transform: translateY(-4px);
        }

        .bwt-service-icon {
          color: #00aeff;
          width: 29px;
          height: 29px;
        }

        .bwt-service-icon svg {
          width: 29px;
          height: 29px;
          stroke-width: 1.8;
        }

        .bwt-service-bottom {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 5px;
        }

        .bwt-service-title {
          color: #f1f5f9;
          font-size: 13px;
          font-weight: 600;
          line-height: 1.3;
        }

        .bwt-service-arrow {
          color: #60a5fa;
          font-size: 23px;
          line-height: 1;
          flex-shrink: 0;
        }

        @media (max-width: 1100px) {
          .bwt-services-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (max-width: 650px) {
          .bwt-services-section {
            margin-top: -25px;
            padding: 0 15px 40px;
          }

          .bwt-services-container {
            padding: 22px 14px;
            border-radius: 18px;
          }

          .bwt-services-heading h2 {
            font-size: 19px;
          }

          .bwt-services-heading span {
            font-size: 12px;
          }

          .bwt-services-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 9px;
          }

          .bwt-service-card {
            min-height: 105px;
            padding: 12px;
          }

          .bwt-service-title {
            font-size: 12px;
          }
        }
      `}</style>

      <section className="bwt-services-section" id="services">
        <div className="bwt-services-container">

          <div className="bwt-services-heading">
            <span>OUR SERVICES</span>
            <h2>Complete Digital Solutions for Your Business</h2>
          </div>

          <div className="bwt-services-grid">
            {services.map((service) => (
              <Link
                to={service.path}
                className="bwt-service-card"
                key={service.path}
              >
                <div className="bwt-service-icon">
                  {service.icon}
                </div>

                <div className="bwt-service-bottom">
                  <div className="bwt-service-title">
                    {service.title}
                  </div>

                  <span className="bwt-service-arrow">→</span>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </section>
    </>
  );
};

export default Services;
