
import React, { useEffect, useState, useCallback, useMemo } from "react";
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
  const [search, setSearch] = useState("");
  const [deletingId, setDeletingId] = useState(null);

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
        throw new Error(
          data.message || "Unable to load enquiries."
        );
      }

      setContacts(data.contacts || []);
    } catch (err) {
      console.error("Dashboard error:", err);

      setError(
        err.message || "Unable to load enquiries. Please try again."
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
      "Are you sure you want to delete this enquiry? This action cannot be undone."
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);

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
        throw new Error(
          data.message || "Unable to delete enquiry."
        );
      }

      setContacts((previous) =>
        previous.filter((contact) => contact._id !== id)
      );
    } catch (err) {
      alert(err.message || "Unable to delete enquiry.");
    } finally {
      setDeletingId(null);
    }
  };

  const filteredContacts = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return contacts;

    return contacts.filter((contact) =>
      [
        contact.name,
        contact.email,
        contact.phone,
        contact.subject,
        contact.message,
      ]
        .filter(Boolean)
        .some((value) =>
          String(value).toLowerCase().includes(query)
        )
    );
  }, [contacts, search]);

  const todayCount = contacts.filter((contact) => {
    if (!contact.createdAt) return false;

    return (
      new Date(contact.createdAt).toDateString() ===
      new Date().toDateString()
    );
  }).length;

  if (isLoading) {
    return (
      <div style={styles.loadingPage}>
        <div style={styles.spinner}></div>
        <p>Loading admin dashboard...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <main style={styles.page}>
      <div style={styles.glowOne}></div>
      <div style={styles.glowTwo}></div>

      <div style={styles.container}>
        {/* HEADER */}

        <header style={styles.header}>
          <div>
            <p style={styles.brand}>
              BARANWAL WEB & TECH
            </p>

            <h1 style={styles.heading}>
              Admin Dashboard
            </h1>

            <p style={styles.welcome}>
              Welcome back,{" "}
              <strong>
                {user?.name || user?.email || "Administrator"}
              </strong>
            </p>
          </div>

          <div style={styles.headerActions}>
            <span style={styles.adminBadge}>
              <span style={styles.onlineDot}></span>
              Admin Access
            </span>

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
              Logout ↗
            </button>
          </div>
        </header>

        {/* PAGE INTRO */}

        <section style={styles.intro}>
          <div>
            <h2 style={styles.introHeading}>
              Overview
            </h2>

            <p style={styles.muted}>
              Manage your customer enquiries and business contacts.
            </p>
          </div>

          <button
            style={{
              ...styles.refresh,
              opacity: loadingContacts ? 0.6 : 1,
            }}
            onClick={fetchContacts}
            disabled={loadingContacts}
          >
            {loadingContacts ? "Loading..." : "↻ Refresh Data"}
          </button>
        </section>

        {/* STATISTICS */}

        <section style={styles.statsGrid}>
          <div style={styles.statCard}>
            <div style={styles.statIcon}>✉</div>
            <p style={styles.statLabel}>Total Enquiries</p>
            <h2 style={styles.statNumber}>
              {contacts.length}
            </h2>
            <p style={styles.statDescription}>
              All customer enquiries
            </p>
          </div>

          <div style={styles.statCard}>
            <div style={styles.statIcon}>◷</div>
            <p style={styles.statLabel}>Today's Enquiries</p>
            <h2 style={styles.statNumber}>
              {todayCount}
            </h2>
            <p style={styles.statDescription}>
              Received today
            </p>
          </div>

          <div style={styles.statCard}>
            <div style={styles.statIcon}>⌕</div>
            <p style={styles.statLabel}>Search Results</p>
            <h2 style={styles.statNumber}>
              {filteredContacts.length}
            </h2>
            <p style={styles.statDescription}>
              Matching enquiries
            </p>
          </div>
        </section>

        {/* ENQUIRIES */}

        <section style={styles.panel}>
          <div style={styles.panelHeader}>
            <div>
              <h2 style={styles.panelTitle}>
                Customer Enquiries
              </h2>

              <p style={styles.muted}>
                View and manage messages submitted through your website.
              </p>
            </div>

            <span style={styles.countBadge}>
              {contacts.length} Records
            </span>
          </div>

          {/* SEARCH */}

          <div style={styles.searchWrapper}>
            <span style={styles.searchIcon}>⌕</span>

            <input
              type="text"
              placeholder="Search name, email, phone, subject or message..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={styles.searchInput}
            />

            {search && (
              <button
                onClick={() => setSearch("")}
                style={styles.clearSearch}
              >
                Clear
              </button>
            )}
          </div>

          {/* LOADING */}

          {loadingContacts && (
            <div style={styles.stateBox}>
              <div style={styles.spinner}></div>
              <p style={styles.muted}>
                Loading customer enquiries...
              </p>
            </div>
          )}

          {/* ERROR */}

          {!loadingContacts && error && (
            <div style={styles.error}>
              <strong>Unable to load enquiries</strong>
              <p>{error}</p>
              <p style={styles.errorHint}>
                Check your backend server, Auth0 access token and
                read:contacts permission.
              </p>

              <button
                style={styles.retryButton}
                onClick={fetchContacts}
              >
                Try Again
              </button>
            </div>
          )}

          {/* EMPTY */}

          {!loadingContacts &&
            !error &&
            contacts.length === 0 && (
              <div style={styles.stateBox}>
                <div style={styles.emptyIcon}>✉</div>
                <h3 style={styles.emptyHeading}>
                  No enquiries yet
                </h3>
                <p style={styles.muted}>
                  Customer messages submitted through your website
                  will appear here.
                </p>
              </div>
            )}

          {/* NO SEARCH RESULTS */}

          {!loadingContacts &&
            !error &&
            contacts.length > 0 &&
            filteredContacts.length === 0 && (
              <div style={styles.stateBox}>
                <h3 style={styles.emptyHeading}>
                  No matching enquiries
                </h3>
                <p style={styles.muted}>
                  Try searching with another name, email or keyword.
                </p>
              </div>
            )}

          {/* TABLE */}

          {!loadingContacts &&
            !error &&
            filteredContacts.length > 0 && (
              <div style={styles.tableWrapper}>
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th style={styles.th}>Customer</th>
                      <th style={styles.th}>Contact Details</th>
                      <th style={styles.th}>Subject</th>
                      <th style={styles.th}>Message</th>
                      <th style={styles.th}>Date</th>
                      <th style={styles.th}>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredContacts.map((contact) => (
                      <tr key={contact._id}>
                        <td style={styles.td}>
                          <strong style={styles.customerName}>
                            {contact.name}
                          </strong>
                        </td>

                        <td style={styles.td}>
                          <a
                            href={`mailto:${contact.email}`}
                            style={styles.contactLink}
                          >
                            {contact.email}
                          </a>

                          {contact.phone && (
                            <a
                              href={`tel:${contact.phone}`}
                              style={styles.contactPhone}
                            >
                              {contact.phone}
                            </a>
                          )}
                        </td>

                        <td style={styles.td}>
                          {contact.subject || "-"}
                        </td>

                        <td style={styles.messageCell}>
                          {contact.message}
                        </td>

                        <td style={styles.td}>
                          {contact.createdAt
                            ? new Date(
                                contact.createdAt
                              ).toLocaleDateString("en-IN")
                            : "-"}
                        </td>

                        <td style={styles.td}>
                          <div style={styles.actionGroup}>
                            {contact.phone && (
                              <a
                                href={`https://wa.me/${String(
                                  contact.phone
                                ).replace(/\D/g, "")}`}
                                target="_blank"
                                rel="noreferrer"
                                style={styles.whatsapp}
                                title="Contact on WhatsApp"
                              >
                                WhatsApp
                              </a>
                            )}

                            <button
                              style={{
                                ...styles.delete,
                                opacity:
                                  deletingId === contact._id
                                    ? 0.5
                                    : 1,
                              }}
                              disabled={deletingId === contact._id}
                              onClick={() =>
                                deleteContact(contact._id)
                              }
                            >
                              {deletingId === contact._id
                                ? "Deleting..."
                                : "Delete"}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

          {/* TABLE FOOTER */}

          {!loadingContacts &&
            !error &&
            contacts.length > 0 && (
              <div style={styles.tableFooter}>
                Showing {filteredContacts.length} of{" "}
                {contacts.length} enquiries
              </div>
            )}
        </section>

        <footer style={styles.footer}>
          © {new Date().getFullYear()} Baranwal Web & Tech.
          Admin Portal.
        </footer>
      </div>
    </main>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    width: "100%",
    position: "relative",
    overflow: "hidden",
    padding: "45px 22px",
    boxSizing: "border-box",
    background: "#030b18",
    color: "#ffffff",
    fontFamily: "Arial, sans-serif",
  },

  glowOne: {
    position: "absolute",
    width: "400px",
    height: "400px",
    top: "-180px",
    left: "-150px",
    borderRadius: "50%",
    background: "rgba(0, 110, 255, 0.13)",
    filter: "blur(120px)",
    pointerEvents: "none",
  },

  glowTwo: {
    position: "absolute",
    width: "400px",
    height: "400px",
    bottom: "-180px",
    right: "-150px",
    borderRadius: "50%",
    background: "rgba(0, 200, 255, 0.10)",
    filter: "blur(120px)",
    pointerEvents: "none",
  },

  container: {
    position: "relative",
    zIndex: 1,
    maxWidth: "1450px",
    margin: "0 auto",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "20px",
    marginBottom: "40px",
  },

  brand: {
    color: "#38bdf8",
    fontSize: "12px",
    fontWeight: "bold",
    letterSpacing: "3px",
  },

  heading: {
    fontSize: "36px",
    fontWeight: "800",
    letterSpacing: "-1px",
    margin: "12px 0",
  },

  welcome: {
    color: "#94a3b8",
    fontSize: "14px",
  },

  headerActions: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    flexWrap: "wrap",
  },

  adminBadge: {
    display: "flex",
    alignItems: "center",
    gap: "9px",
    padding: "10px 15px",
    border: "1px solid #24415b",
    borderRadius: "30px",
    background: "#0c1c30",
    color: "#cbd5e1",
    fontSize: "12px",
  },

  onlineDot: {
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    background: "#34d399",
  },

  logout: {
    padding: "12px 23px",
    border: "none",
    borderRadius: "9px",
    background: "#dc3545",
    color: "#ffffff",
    fontWeight: "bold",
    cursor: "pointer",
  },

  intro: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "20px",
    marginBottom: "25px",
  },

  introHeading: {
    fontSize: "23px",
    marginBottom: "8px",
  },

  muted: {
    color: "#94a3b8",
    fontSize: "13px",
    lineHeight: 1.7,
  },

  refresh: {
    padding: "12px 19px",
    border: "1px solid #2563eb",
    borderRadius: "9px",
    background: "#1d4ed8",
    color: "#ffffff",
    fontWeight: "bold",
    cursor: "pointer",
  },

  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
    gap: "20px",
    marginBottom: "30px",
  },

  statCard: {
    padding: "24px",
    border: "1px solid #233b57",
    borderRadius: "16px",
    background: "rgba(15, 30, 51, 0.95)",
    boxShadow: "0 12px 35px rgba(0,0,0,0.15)",
  },

  statIcon: {
    width: "43px",
    height: "43px",
    display: "grid",
    placeItems: "center",
    borderRadius: "12px",
    background: "rgba(37, 99, 235, 0.17)",
    color: "#38bdf8",
    fontSize: "25px",
    marginBottom: "18px",
  },

  statLabel: {
    color: "#94a3b8",
    fontSize: "13px",
    marginBottom: "10px",
  },

  statNumber: {
    color: "#38bdf8",
    fontSize: "36px",
    fontWeight: "800",
    marginBottom: "7px",
  },

  statDescription: {
    color: "#64748b",
    fontSize: "12px",
  },

  panel: {
    padding: "28px",
    border: "1px solid #233b57",
    borderRadius: "17px",
    background: "rgba(15, 30, 51, 0.95)",
    boxShadow: "0 20px 55px rgba(0,0,0,0.2)",
  },

  panelHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "15px",
    marginBottom: "25px",
  },

  panelTitle: {
    fontSize: "22px",
    marginBottom: "8px",
  },

  countBadge: {
    padding: "9px 14px",
    border: "1px solid #24415b",
    borderRadius: "30px",
    background: "#0b1b32",
    color: "#38bdf8",
    fontSize: "12px",
    fontWeight: "bold",
  },

  searchWrapper: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "0 15px",
    marginBottom: "25px",
    border: "1px solid #29425e",
    borderRadius: "10px",
    background: "#08172a",
  },

  searchIcon: {
    color: "#38bdf8",
    fontSize: "24px",
  },

  searchInput: {
    width: "100%",
    minWidth: 0,
    padding: "15px 0",
    outline: "none",
    border: "none",
    background: "transparent",
    color: "#ffffff",
    fontSize: "13px",
  },

  clearSearch: {
    border: "none",
    background: "transparent",
    color: "#38bdf8",
    cursor: "pointer",
  },

  tableWrapper: {
    width: "100%",
    overflowX: "auto",
    borderRadius: "10px",
  },

  table: {
    width: "100%",
    minWidth: "1050px",
    borderCollapse: "collapse",
    textAlign: "left",
  },

  th: {
    padding: "16px 14px",
    background: "#132943",
    color: "#38bdf8",
    fontSize: "12px",
    fontWeight: "bold",
    borderBottom: "1px solid #29425e",
    whiteSpace: "nowrap",
  },

  td: {
    padding: "17px 14px",
    color: "#cbd5e1",
    fontSize: "13px",
    borderBottom: "1px solid #203650",
    verticalAlign: "top",
    overflowWrap: "anywhere",
  },

  customerName: {
    color: "#ffffff",
    fontSize: "14px",
  },

  contactLink: {
    display: "block",
    color: "#38bdf8",
    textDecoration: "none",
    marginBottom: "8px",
  },

  contactPhone: {
    display: "block",
    color: "#94a3b8",
    textDecoration: "none",
  },

  messageCell: {
    padding: "17px 14px",
    color: "#cbd5e1",
    fontSize: "13px",
    borderBottom: "1px solid #203650",
    verticalAlign: "top",
    maxWidth: "260px",
    lineHeight: 1.6,
    overflowWrap: "anywhere",
  },

  actionGroup: {
    display: "flex",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "8px",
  },

  whatsapp: {
    padding: "8px 10px",
    borderRadius: "6px",
    background: "#087c55",
    color: "#ffffff",
    fontSize: "11px",
    fontWeight: "bold",
    textDecoration: "none",
    whiteSpace: "nowrap",
  },

  delete: {
    padding: "8px 12px",
    border: "none",
    borderRadius: "6px",
    background: "#dc3545",
    color: "#ffffff",
    fontSize: "11px",
    fontWeight: "bold",
    cursor: "pointer",
  },

  tableFooter: {
    paddingTop: "20px",
    color: "#64748b",
    fontSize: "12px",
  },

  stateBox: {
    minHeight: "180px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "12px",
    textAlign: "center",
  },

  emptyIcon: {
    fontSize: "38px",
    color: "#38bdf8",
  },

  emptyHeading: {
    fontSize: "18px",
    color: "#ffffff",
  },

  error: {
    padding: "20px",
    border: "1px solid #713344",
    borderRadius: "10px",
    background: "#351b28",
    color: "#ff9a9a",
    fontSize: "14px",
    lineHeight: 1.7,
  },

  errorHint: {
    color: "#e7a3a3",
    fontSize: "12px",
    marginTop: "8px",
  },

  retryButton: {
    marginTop: "15px",
    padding: "10px 17px",
    border: "none",
    borderRadius: "7px",
    background: "#2563eb",
    color: "#ffffff",
    cursor: "pointer",
  },

  footer: {
    padding: "30px 10px 5px",
    textAlign: "center",
    color: "#64748b",
    fontSize: "12px",
  },

  loadingPage: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: "18px",
    background: "#030b18",
    color: "#ffffff",
    fontFamily: "Arial, sans-serif",
  },

  spinner: {
    width: "42px",
    height: "42px",
    border: "4px solid #1e3a5f",
    borderTopColor: "#38bdf8",
    borderRadius: "50%",
    animation: "adminDashboardSpin 0.8s linear infinite",
  },
};
