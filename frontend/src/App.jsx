
import React, { useLayoutEffect } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Header from "./components/layout/Header";
import Hero from "./components/sections/Hero";
import Services from "./components/sections/Services";
import ServicesPage from "./pages/ServicesPage";
import AboutPage from "./pages/AboutPage";

// Temporary pages for sections that we will build next
const pageDetails = {
  about: {
    title: "About Baranwal Web & Tech",
    description:
      "Learn more about our agency and our approach to digital solutions.",
  },
  work: {
    title: "Our Work",
    description: "Explore our projects and digital work.",
  },
  process: {
    title: "Our Process",
    description:
      "Discover how we plan, design and develop digital solutions.",
  },
  faq: {
    title: "Frequently Asked Questions",
    description:
      "Find answers to common questions about our services.",
  },
  contact: {
    title: "Let's Talk About Your Project",
    description:
      "Get in touch with Baranwal Web & Tech.",
  },
};

// Temporary inner page component
const InnerPage = ({ title, description }) => {
  return (
    <main className="bwt-inner-page">
      <div className="bwt-inner-content">
        <span className="bwt-inner-label">
          BARANWAL WEB & TECH
        </span>

        <h1>{title}</h1>

        <p>{description}</p>
      </div>
    </main>
  );
};

// Reset scroll position whenever the route changes
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    window.history.scrollRestoration = "manual";

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });

    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname]);

  return null;
};

// Main website layout
const WebsiteLayout = () => {
  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          margin: 0;
          font-family: Arial, sans-serif;
          background: #030c1d;
        }

        button,
        a {
          font-family: inherit;
        }

        .bwt-inner-page {
          min-height: 100vh;
          padding: 190px 25px 80px;
          display: flex;
          align-items: flex-start;
          justify-content: center;
          background:
            radial-gradient(
              ellipse at top right,
              rgba(0, 125, 255, 0.13),
              transparent 45%
            ),
            #030c1d;
          color: #ffffff;
        }

        .bwt-inner-content {
          width: 100%;
          max-width: 1200px;
          margin: auto;
        }

        .bwt-inner-label {
          display: inline-block;
          color: #00aeff;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 2px;
          margin-bottom: 18px;
        }

        .bwt-inner-content h1 {
          max-width: 850px;
          font-size: clamp(38px, 5vw, 64px);
          line-height: 1.1;
          margin: 0 0 22px;
        }

        .bwt-inner-content p {
          max-width: 650px;
          color: #b9c7d9;
          font-size: 18px;
          line-height: 1.8;
          margin: 0;
        }

        @media (max-width: 600px) {
          .bwt-inner-page {
            padding: 160px 20px 60px;
          }

          .bwt-inner-content p {
            font-size: 15px;
          }
        }
      `}</style>

      <Header />

      <Routes>
        {/* HOME PAGE */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Services />
            </>
          }
        />

        {/* ABOUT PAGE */}
        <Route path="/about" element={<AboutPage />} />

        {/* SERVICES LANDING PAGE */}
        <Route
          path="/services"
          element={<ServicesPage />}
        />

        {/* INDIVIDUAL SERVICE PAGES */}
        <Route
          path="/services/:slug"
          element={<ServicesPage />}
        />

        {/* WORK PAGE */}
        <Route
          path="/work"
          element={
            <InnerPage
              title={pageDetails.work.title}
              description={pageDetails.work.description}
            />
          }
        />

        {/* PROCESS PAGE */}
        <Route
          path="/process"
          element={
            <InnerPage
              title={pageDetails.process.title}
              description={pageDetails.process.description}
            />
          }
        />

        {/* FAQ PAGE */}
        <Route
          path="/faq"
          element={
            <InnerPage
              title={pageDetails.faq.title}
              description={pageDetails.faq.description}
            />
          }
        />

        {/* CONTACT PAGE */}
        <Route
          path="/contact"
          element={
            <InnerPage
              title={pageDetails.contact.title}
              description={pageDetails.contact.description}
            />
          }
        />

        {/* 404 PAGE */}
        <Route
          path="*"
          element={
            <InnerPage
              title="404 — Page Not Found"
              description="The page you requested could not be found."
            />
          }
        />
      </Routes>
    </>
  );
};

// Application entry
function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <WebsiteLayout />
    </BrowserRouter>
  );
}

export default App;
