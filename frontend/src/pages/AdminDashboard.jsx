
import React, { useEffect, useState, useCallback } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { Navigate } from "react-router-dom";

const API_URL =
  import.meta.env.VITE_API_URL ||
  "https://psychic-zebra-p7qj9g66x6vq29w7w-5000.app.github.dev";

export default function AdminDashboard() {
  const {
    isLoading,
    isAuthenticated,
    user,
    getAccessTokenSilently,
    logout,
  } = useAuth0();

  const [contacts, setContacts] = useState([]);
  const [loadingContacts, setLoadingContacts] = useState(true);
  const [error, setError] = useState("");

  const fetchContacts = useCallback(async () => {
    try {
      setLoadingContacts(true);
      setError("");

      const token = await getAccessTokenSilently({
        authorizationParams: {
          audience: import.meta.env.VITE_AUTH0_AUDIENCE,
        },
      });

      const response = await fetch(
        `${API_URL}/api/admin/contacts`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load enquiries.");
      }

      setContacts(data.contacts || []);
    } catch (err) {
      console.error("Dashboard error:", err);
      setError(
        err.message ||
          "Unable to load enquiries. Please try again."
      );
    } finally {
      setLoadingContacts(false);
    }
  }, [getAccessTokenSilently]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchContacts();
    }
  }, [isAuthenticated, fetchContacts]);

  const deleteContact = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this enquiry?"
    );

    if (!confirmed) return;

    try {
      const token = await getAccessTokenSilently({
        authorizationParams: {
          audience: import.meta.env.VITE_AUTH0_AUDIENCE,
        },
      });

      const response = await fetch(
        `${API_URL}/api/admin/contacts/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete enquiry.");
      }

      setContacts((previous) =>
        previous.filter((contact) => contact._id !== id)
      );
    } catch (err) {
      alert(err.message || "Unable to delete enquiry.");
    }
  };

  if (isLoading) {
    return <p style={{ padding: 30 }}>Loading...</p>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <main style={styles.page}>
      <div style={styles.container}>
        <header style={styles.header}>
          <div>
            <p style={styles.label}>BARANWAL WEB & TECH</p>
            <h1 style={styles.heading}>Admin Dashboard</h1>
            <p style={styles.muted}>
              Welcome, {user?.name || user?.email}
            </p>
          </div>

          <button
            style={styles.logout}
            onClick={() =>
              logout({
                logoutParams: {
                  returnTo: window.location.origin,
                },
              })
            }
          >
            Logout
          </button>
        </header>

        <section style={styles.summary}>
          <div>
            <p style={styles.muted}>Total enquiries</p>
            <h2 style={styles.count}>{contacts.length}</h2>
          </div>

          <button
            style={styles.refresh}
            onClick={fetchContacts}
            disabled={loadingContacts}
          >
            {loadingContacts ? "Loading..." : "Refresh"}
          </button>
        </section>

        <section style={styles.panel}>
          <h2 style={styles.sectionTitle}>Customer Enquiries</h2>

          {loadingContacts && (
            <p style={styles.muted}>Loading enquiries...</p>
          )}

          {error && (
            <div style={styles.error}>
              {error}
              <p>
                Check that your Auth0 access token contains
                the read:contacts permission.
              </p>
            </div>
          )}

          {!loadingContacts && !error && contacts.length === 0 && (
            <p style={styles.muted}>
              No customer enquiries found.
            </p>
          )}

          {!loadingContacts && contacts.length > 0 && (
            <div style={styles.tableWrapper}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Name</th>
                    <th style={styles.th}>Email</th>
                    <th style={styles.th}>Phone</th>
                    <th style={styles.th}>Subject</th>
                    <th style={styles.th}>Message</th>
                    <th style={styles.th}>Date</th>
                    <th style={styles.th}>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {contacts.map((contact) => (
                    <tr key={contact._id}>
                      <td style={styles.td}>{contact.name}</td>
                      <td style={styles.td}>{contact.email}</td>
                      <td style={styles.td}>
                        {contact.phone || "-"}
                      </td>
                      <td style={styles.td}>
                        {contact.subject || "-"}
                      </td>
                      <td style={styles.td}>
                        {contact.message}
                      </td>
                      <td style={styles.td}>
                        {contact.createdAt
                          ? new Date(
                              contact.createdAt
                            ).toLocaleDateString()
                          : "-"}
                      </td>
                      <td style={styles.td}>
                        <button
                          style={styles.delete}
                          onClick={() =>
                            deleteContact(contact._id)
                          }
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#030c1d",
    color: "#ffffff",
    padding: "45px 20px",
  },
  container: {
    maxWidth: "1400px",
    margin: "0 auto",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "20px",
    marginBottom: "35px",
  },
  label: {
    color: "#00aeff",
    letterSpacing: "2px",
    fontSize: "12px",
    fontWeight: "bold",
  },
  heading: {
    fontSize: "36px",
    margin: "10px 0",
  },
  muted: {
    color: "#aabbd0",
    lineHeight: 1.6,
  },
  logout: {
    background: "#e63946",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    padding: "12px 22px",
    cursor: "pointer",
  },
  summary: {
    background: "#0b1b32",
    border: "1px solid #183450",
    borderRadius: "12px",
    padding: "25px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "30px",
  },
  count: {
    color: "#00aeff",
    fontSize: "38px",
    margin: "5px 0",
  },
  refresh: {
    background: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    padding: "12px 20px",
    cursor: "pointer",
  },
  panel: {
    background: "#0b1b32",
    border: "1px solid #183450",
    borderRadius: "12px",
    padding: "25px",
  },
  sectionTitle: {
    marginTop: 0,
    marginBottom: "25px",
  },
  tableWrapper: {
    overflowX: "auto",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    minWidth: "900px",
  },
  th: {
    textAlign: "left",
    padding: "14px",
    background: "#132943",
    color: "#00aeff",
    borderBottom: "1px solid #28415d",
  },
  td: {
    padding: "14px",
    borderBottom: "1px solid #203650",
    color: "#dce8f5",
    verticalAlign: "top",
    overflowWrap: "anywhere",
  },
  delete: {
    background: "#e63946",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    padding: "8px 12px",
    cursor: "pointer",
  },
  error: {
    color: "#ff8585",
    background: "#351b28",
    padding: "15px",
    borderRadius: "8px",
  },
};
