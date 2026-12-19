
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";

export default function ProtectedAdminRoute({
  children,
  requiredPermissions = [],
}) {
  const {
    isLoading,
    isAuthenticated,
    getAccessTokenSilently,
  } = useAuth0();

  const [checking, setChecking] = useState(true);
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    let active = true;

    async function checkPermissions() {
      if (isLoading) return;

      if (!isAuthenticated) {
        if (active) setChecking(false);
        return;
      }

      try {
        const token = await getAccessTokenSilently({
          authorizationParams: {
            audience: import.meta.env.VITE_AUTH0_AUDIENCE,
          },
        });

        const payloadPart = token.split(".")[1];

        if (!payloadPart) {
          throw new Error("Invalid access token.");
        }

        const base64 = payloadPart
          .replace(/-/g, "+")
          .replace(/_/g, "/");

        const payload = JSON.parse(
          atob(base64.padEnd(Math.ceil(base64.length / 4) * 4, "="))
        );

        const permissions = Array.isArray(payload.permissions)
          ? payload.permissions
          : [];

        const hasAllPermissions = requiredPermissions.every(
          (permission) => permissions.includes(permission)
        );

        if (active) {
          setAuthorized(hasAllPermissions);
        }
      } catch (error) {
        console.error("Admin permission check failed:", error);

        if (active) {
          setAuthorized(false);
        }
      } finally {
        if (active) {
          setChecking(false);
        }
      }
    }

    checkPermissions();

    return () => {
      active = false;
    };
  }, [
    isLoading,
    isAuthenticated,
    getAccessTokenSilently,
    requiredPermissions,
  ]);

  if (isLoading || checking) {
    return (
      <main
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          gap: "14px",
          background: "#030b18",
          color: "#ffffff",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <p>Verifying administrator permissions...</p>
      </main>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  if (!authorized) {
    return (
      <main
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          padding: "25px",
          background: "#030b18",
          color: "#ffffff",
          textAlign: "center",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <h1>Access Denied</h1>
        <p>
          Your account does not have permission to access this page.
        </p>
        <a href="/" style={{ color: "#38bdf8" }}>
          Return to website
        </a>
      </main>
    );
  }

  return children;
}
