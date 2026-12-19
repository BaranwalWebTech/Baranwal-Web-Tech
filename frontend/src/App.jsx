
import { lazy, Suspense, useEffect } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import ProtectedAdminRoute from "./components/ProtectedAdminRoute";

// Lazy-loaded website components
const Hero = lazy(() => import("./components/sections/Hero"));
const Services = lazy(() => import("./components/sections/Services"));

const ServicesPage = lazy(() => import("./pages/ServicesPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const WorkPage = lazy(() => import("./pages/WorkPage"));
const ProcessPage = lazy(() => import("./pages/ProcessPage"));
const FAQPage = lazy(() => import("./pages/FAQPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));

// Lazy-loaded admin components
const AdminLogin = lazy(() => import("./pages/AdminLogin"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const CustomerManagement = lazy(
  () => import("./pages/CustomerManagement")
);

// Loading fallback
const PageLoader = () => {
  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        minHeight: "50vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#030c1d",
        color: "#ffffff",
        fontSize: "16px",
      }}
    >
      Loading page...
    </div>
  );
};

// 404 Page
const NotFoundPage = () => {
  return (
    <main className="bwt-inner-page">
      <div className="bwt-inner-content">
        <span className="bwt-inner-label">
          BARANWAL WEB & TECH
        </span>

        <h1>404 — Page Not Found</h1>

        <p>
          Sorry, the page you requested could not be found.
          Please return to our homepage or explore our services.
        </p>
      </div>
    </main>
  );
};

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.history.scrollRestoration = "manual";

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });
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
          padding: 0;
          font-family: Arial, sans-serif;
          background: #030c1d;
        }

        button,
        a {
          font-family: inherit;
        }

        #root {
          min-height: 100vh;
        }

        .bwt-inner-page {
          min-height: calc(100vh - 100px);
          padding: 65px 25px 80px;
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
          margin: 0 auto;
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

        @media (max-width: 850px) {
          .bwt-inner-page {
            min-height: calc(100vh - 76px);
            padding: 45px 22px 60px;
          }
        }

        @media (max-width: 600px) {
          .bwt-inner-page {
            min-height: calc(100vh - 76px);
            padding: 35px 20px 50px;
          }

          .bwt-inner-content h1 {
            font-size: 36px;
          }

          .bwt-inner-content p {
            font-size: 15px;
          }
        }
      `}</style>

      <Header />

      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <Services />
              </>
            }
          />

          <Route path="/about" element={<AboutPage />} />

          <Route path="/services" element={<ServicesPage />} />

          <Route
            path="/services/:slug"
            element={<ServicesPage />}
          />

          <Route path="/work" element={<WorkPage />} />

          <Route path="/process" element={<ProcessPage />} />

          <Route path="/faq" element={<FAQPage />} />

          <Route path="/contact" element={<ContactPage />} />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>

        <Footer />
      </Suspense>
    </>
  );
};

// Main application
function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Public website */}
          <Route path="/*" element={<WebsiteLayout />} />

          {/* Admin login */}
          <Route
            path="/admin/login"
            element={<AdminLogin />}
          />

          {/* Protected admin dashboard */}
          <Route
            path="/admin"
            element={
              <ProtectedAdminRoute
                requiredPermissions={["read:contacts"]}
              >
                <AdminDashboard />
              </ProtectedAdminRoute>
            }
          />

          {/* Protected customer management */}
          <Route
            path="/admin/customers"
            element={
              <ProtectedAdminRoute
                requiredPermissions={[
                  "read:customers",
                  "create:customers",
                  "update:customers",
                  "delete:customers",
                ]}
              >
                <CustomerManagement />
              </ProtectedAdminRoute>
            }
          />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
