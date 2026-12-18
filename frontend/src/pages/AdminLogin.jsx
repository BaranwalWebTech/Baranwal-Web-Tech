
import React from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { Navigate } from "react-router-dom";

export default function AdminLogin() {
  const {
    loginWithRedirect,
    isLoading,
    isAuthenticated,
  } = useAuth0();

  if (isLoading) {
    return (
      <div style={styles.loadingPage}>
        <div style={styles.spinner}></div>
        <p>Loading secure portal...</p>
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  const handleLogin = async () => {
    try {
      await loginWithRedirect({
        appState: {
          returnTo: "/admin",
        },
        authorizationParams: {
          screen_hint: "login",
        },
      });
    } catch (error) {
      console.error("Admin login error:", error);
    }
  };
  return (
    <main style={styles.page}>
      <div style={styles.glowOne}></div>
      <div style={styles.glowTwo}></div>

      <section style={styles.container}>
        <header style={styles.header}>
          <div style={styles.logo}>
            <svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          </div>

          <p style={styles.brand}>
            BARANWAL WEB & TECH
          </p>

          <h1 style={styles.heading}>
            Admin Portal
          </h1>

          <p style={styles.description}>
            Manage your business, customer enquiries and website
            from one secure place.
          </p>
        </header>

        <div style={styles.card}>
          <h2 style={styles.cardHeading}>
            Welcome Back
          </h2>

          <p style={styles.subtitle}>
            Sign in to continue to your dashboard.
          </p>

          <button
            type="button"
            onClick={handleLogin}
            style={styles.loginButton}
          >
            <span>🔒</span>
            Continue with Secure Login
            <span>→</span>
          </button>

          <div style={styles.divider}>
            <span></span>
            SECURE ACCESS
            <span></span>
          </div>

          <div style={styles.protected}>
            <span style={styles.status}></span>
            Protected administrator sign-in
          </div>

          <p style={styles.note}>
            Only authorized administrators can access this portal.
            Your authentication is securely handled by Auth0.
          </p>
        </div>

        <footer style={styles.footer}>
          © {new Date().getFullYear()} Baranwal Web & Tech.
          All rights reserved.
        </footer>

        <a href="/" style={styles.backLink}>
          ← Back to Website
        </a>
      </section>
    </main>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    overflow: "hidden",
    padding: "40px 20px",
    background: "#030b18",
    color: "#ffffff",
    fontFamily: "Arial, sans-serif",
    boxSizing: "border-box",
  },

  glowOne: {
    position: "absolute",
    width: "350px",
    height: "350px",
    top: "-150px",
    left: "-100px",
    borderRadius: "50%",
    background: "rgba(0, 110, 255, 0.2)",
    filter: "blur(110px)",
    pointerEvents: "none",
  },

  glowTwo: {
    position: "absolute",
    width: "350px",
    height: "350px",
    bottom: "-150px",
    right: "-100px",
    borderRadius: "50%",
    background: "rgba(0, 200, 255, 0.15)",
    filter: "blur(110px)",
    pointerEvents: "none",
  },

  container: {
    width: "100%",
    maxWidth: "440px",
    position: "relative",
    zIndex: 1,
  },

  header: {
    textAlign: "center",
    marginBottom: "32px",
  },

  logo: {
    width: "68px",
    height: "68px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 22px",
    border: "1px solid rgba(59, 165, 255, 0.4)",
    borderRadius: "20px",
    background: "rgba(37, 99, 235, 0.13)",
    color: "#38bdf8",
  },

  brand: {
    color: "#38bdf8",
    fontSize: "13px",
    fontWeight: "bold",
    letterSpacing: "3px",
  },

  heading: {
    marginTop: "12px",
    fontSize: "38px",
    fontWeight: "800",
    letterSpacing: "-1px",
  },

  description: {
    maxWidth: "360px",
    margin: "12px auto 0",
    color: "#94a3b8",
    fontSize: "14px",
    lineHeight: "1.7",
  },

  card: {
    padding: "36px",
    border: "1px solid #233b57",
    borderRadius: "22px",
    background: "rgba(15, 30, 51, 0.95)",
    boxShadow: "0 25px 70px rgba(0, 0, 0, 0.4)",
  },

  cardHeading: {
    fontSize: "25px",
    marginBottom: "10px",
  },

  subtitle: {
    color: "#94a3b8",
    fontSize: "14px",
    marginBottom: "30px",
  },

  loginButton: {
    width: "100%",
    minHeight: "54px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "12px",
    padding: "14px 12px",
    border: "none",
    borderRadius: "11px",
    background: "linear-gradient(110deg, #2563eb, #0891b2)",
    color: "#ffffff",
    fontSize: "14px",
    fontWeight: "bold",
    cursor: "pointer",
    boxSizing: "border-box",
  },

  divider: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    margin: "28px 0",
    color: "#64748b",
    fontSize: "10px",
    letterSpacing: "2px",
  },

  protected: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "9px",
    color: "#cbd5e1",
    fontSize: "13px",
  },

  status: {
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    background: "#34d399",
  },

  note: {
    marginTop: "22px",
    color: "#64748b",
    fontSize: "12px",
    lineHeight: "1.7",
    textAlign: "center",
  },

  footer: {
    marginTop: "28px",
    color: "#64748b",
    fontSize: "12px",
    textAlign: "center",
  },

  backLink: {
    display: "block",
    width: "fit-content",
    margin: "17px auto 0",
    color: "#38bdf8",
    fontSize: "13px",
    textDecoration: "none",
  },

  loadingPage: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "18px",
    background: "#030b18",
    color: "#ffffff",
    fontFamily: "Arial, sans-serif",
  },

  spinner: {
    width: "45px",
    height: "45px",
    border: "4px solid #1e3a5f",
    borderTopColor: "#38bdf8",
    borderRadius: "50%",
    animation: "adminSpin 0.8s linear infinite",
  },
};
